// gallery-wall.js — a scroll-driven 3D gallery of Crowd's real-estate work.
//
// The wall is a single long plane; each case study hangs on it as a lit frame.
// Scrolling tracks the camera sideways along the wall, hovering lifts a frame
// off it, and clicking flies the camera in and opens the case study.
//
// Implemented from the Claude Design source kept at design/Gallery Wall.dc.html.

import { CASE_STUDIES } from './case-studies.js';
import {
  mulberry32,
  makeArtworkTexture,
  makePhotoTexture,
  makeWallTexture,
  makeGlowTexture,
  makeShadowTexture,
} from './textures.js';

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const GSAP_URL = 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm';

const WALL_HEIGHT = 4.5;
const WALL_LEFT_EDGE = -4; // world x of the wall plane's left edge
const CAM_Y = 1.7;
const CAM_Z = 4.2;
const SCROLL_DAMP = 0.075;

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

class GalleryWall {
  constructor(root) {
    this.root = root;
    this.stage = root.querySelector('[data-gw="stage"]');
    this.labelHost = root.querySelector('[data-gw="labels"]');
    this.tickHost = root.querySelector('[data-gw="ticks"]');
    this.cursor = root.querySelector('[data-gw="cursor"]');
    this.intro = root.querySelector('[data-gw="intro"]');
    this.introHint = root.querySelector('[data-gw="intro-hint"]');
    this.contact = root.querySelector('[data-gw="contact"]');
    this.overlayHost = root.querySelector('[data-gw="overlay"]');

    this.items = CASE_STUDIES.map((cs) => ({
      ...cs,
      tagline: cs.tags.join(' · '),
      hasResults: cs.results.length > 0,
    }));

    this.labelEls = [];
    this.tickEls = [];
    this.artworkMeshes = [];
    this.glowSprites = [];

    this.scrollTarget = 0;
    this.scrollCurrent = 0;
    this.maxScroll = 1;
    this.hoverIndex = -1;
    this.activeIndex = null;
    this.enteredIntro = false;
    this.zoomed = false;
    this.camOverride = false;
    this.contextLost = false;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.coarsePointer = window.matchMedia('(hover: none)').matches;
  }

  async start() {
    this.buildLabels();
    this.buildTicks();
    if (this.coarsePointer) {
      this.root.classList.add('is-touch');
      this.introHint.textContent = 'Swipe to Enter';
    }
    try {
      await this.init();
    } catch (err) {
      console.error('Gallery Wall failed to start:', err);
      this.showFallback();
    }
  }

  showFallback() {
    this.intro.replaceChildren(
      el(
        'p',
        'gw-fallback',
        'This experience needs WebGL. Please reload the page or try a different browser.'
      )
    );
  }

  // ---------------------------------------------------------------- DOM parts

  buildLabels() {
    this.items.forEach((item) => {
      const label = el('div', 'gw-label');
      label.append(
        el('div', 'gw-label-client', item.client),
        el('div', 'gw-label-eyebrow', item.eyebrow),
        el('div', 'gw-label-stat', `${item.heroStat.value} — ${item.heroStat.label}`)
      );
      this.labelHost.append(label);
      this.labelEls.push(label);
    });
  }

  buildTicks() {
    this.items.forEach(() => {
      const tick = el('div', 'gw-tick');
      this.tickHost.append(tick);
      this.tickEls.push(tick);
    });
  }

  // ------------------------------------------------------------------- scene

  async init() {
    this.alive = true;
    const THREE = await import(/* @vite-ignore */ THREE_URL);
    if (!this.alive) return;
    this.THREE = THREE;

    // gsap only drives easing flourishes — the wall stays usable without it.
    try {
      this.gsap = (await import(/* @vite-ignore */ GSAP_URL)).gsap;
    } catch {
      this.gsap = null;
    }

    const width = this.stage.clientWidth;
    const height = this.stage.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x100f0e);
    scene.fog = new THREE.Fog(0x100f0e, 6, 16);
    this.scene = scene;

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    this.updateCameraDistance();
    this.camera.position.set(0, CAM_Y, this.camZ);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    this.stage.append(renderer.domElement);
    this.renderer = renderer;

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
    });

    scene.add(new THREE.AmbientLight(0x998877, 0.85));
    scene.add(new THREE.HemisphereLight(0x3a3630, 0x0a0908, 0.4));

    this.layout();
    this.buildWall();
    this.buildArtworks();

    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2(-10, -10);
    this.stageRect = this.stage.getBoundingClientRect();

    this.bindEvents();

    // Let the intro sit for a beat before it becomes fade-able, so it never
    // flickers away during first paint.
    setTimeout(() => this.intro.classList.add('is-ready'), 50);

    this.boundTick = this.tick.bind(this);
    this.raf = requestAnimationFrame(this.boundTick);
  }

  /**
   * Portrait and square viewports see far less of the wall at the design's
   * distance, so ease the camera back — capped at 1.25x, the point where the
   * wall's top edge would start creeping into frame.
   */
  updateCameraDistance() {
    this.camZ = CAM_Z * Math.min(1.25, Math.max(1, 1.55 / this.camera.aspect));
  }

  /** Hand-varied spacing and hang height, deterministic across reloads. */
  layout() {
    const rnd = mulberry32(42);
    let x = 0;
    this.positions = this.items.map((_, i) => {
      x += i === 0 ? 0 : 3.4 + rnd() * 1.8;
      return { x, y: 1.75 + (rnd() - 0.5) * 0.5 };
    });
    this.maxScroll = this.positions[this.positions.length - 1].x + 3;
  }

  buildWall() {
    const THREE = this.THREE;
    const wallLen = this.maxScroll + 8;
    const tex = new THREE.CanvasTexture(
      makeWallTexture(wallLen, WALL_HEIGHT, this.positions, WALL_LEFT_EDGE)
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wallLen, WALL_HEIGHT, 1, 1), mat);
    mesh.position.set(WALL_LEFT_EDGE + wallLen / 2, 1.9, 0);
    this.scene.add(mesh);
  }

  buildArtworks() {
    const THREE = this.THREE;
    const glowTex = new THREE.CanvasTexture(makeGlowTexture());
    const shadowTex = new THREE.CanvasTexture(makeShadowTexture());
    const fixtureGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.14, 10);
    const fixtureMat = new THREE.MeshStandardMaterial({
      color: 0x2a2825,
      roughness: 0.4,
      metalness: 0.6,
    });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x0d0c0b, roughness: 0.9 });

    this.items.forEach((item, i) => {
      const pos = this.positions[i];
      const isPortrait = item.size === 'portrait';
      const w = isPortrait ? 1.8 : 2.6;
      const h = isPortrait ? 2.4 : 1.95;

      const shadow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: shadowTex,
          color: 0x000000,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
        })
      );
      shadow.scale.set(w * 1.7, h * 1.7, 1);
      shadow.position.set(pos.x, pos.y - 0.1, -0.02);
      this.scene.add(shadow);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xe8c99a,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      glow.scale.set(w * 2.6, h * 2.6, 1);
      glow.position.set(pos.x, pos.y + h * 0.25, 0.05);
      this.scene.add(glow);
      this.glowSprites.push(glow);

      const fixture = new THREE.Mesh(fixtureGeo, fixtureMat);
      fixture.rotation.z = Math.PI / 2;
      fixture.position.set(pos.x, 4.05, 0.3);
      this.scene.add(fixture);

      const spot = new THREE.SpotLight(0xffcf9e, 9, 9, Math.PI / 6.5, 0.55, 1.4);
      spot.position.set(pos.x, 4.0, 0.5);
      const target = new THREE.Object3D();
      target.position.set(pos.x, pos.y, 0.1);
      this.scene.add(target);
      spot.target = target;
      this.scene.add(spot);

      // Every frame hangs immediately with its painted stand-in; a project
      // photograph swaps in over the top once it decodes.
      const texW = 512;
      const texH = isPortrait ? 682 : 384;
      const tex = new THREE.CanvasTexture(makeArtworkTexture(item.client, texW, texH, i));
      tex.colorSpace = THREE.SRGBColorSpace;
      const frontMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
      // Photographs get a denser texture than the painted stand-ins — a zoomed
      // frame fills most of the viewport — but stay modest on phones.
      const photoScale = this.coarsePointer ? 1.25 : 2;
      if (item.image) {
        const size = [Math.round(texW * photoScale), Math.round(texH * photoScale)];
        this.loadPhoto(item.image, frontMat, size, item.focus);
      }
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        frontMat,
        sideMat,
      ]);
      mesh.position.set(pos.x, pos.y, 0.1);
      mesh.userData = { index: i, baseZ: 0.1, w, h };
      this.scene.add(mesh);
      this.artworkMeshes.push(mesh);
    });
  }

  /**
   * Swap a frame's painted stand-in for the real project photograph. A missing
   * or broken file is not an error — the wall simply keeps the painted one.
   */
  loadPhoto(src, material, [texW, texH], focus) {
    const img = new Image();
    img.decoding = 'async';
    img.addEventListener('load', () => {
      if (!this.alive) return;
      const tex = new this.THREE.CanvasTexture(makePhotoTexture(img, texW, texH, focus));
      tex.colorSpace = this.THREE.SRGBColorSpace;
      material.map.dispose();
      material.map = tex;
      material.needsUpdate = true;
    });
    img.addEventListener('error', () => console.warn(`Gallery Wall: no artwork at ${src}`));
    img.src = src;
  }

  // -------------------------------------------------------------- interaction

  bindEvents() {
    const canvas = this.renderer.domElement;

    this.onPointerMove = (e) => {
      this.setPointer(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        this.cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        this.updateHover();
      }
      if (this.drag) {
        const dx = e.clientX - this.drag.x;
        if (Math.abs(dx) > 2) this.drag.moved = true;
        this.scrollBy(this.drag.scroll - dx * 0.011 - this.scrollTarget);
      }
    };
    window.addEventListener('pointermove', this.onPointerMove);

    this.onPointerDown = (e) => {
      if (this.zoomed) return;
      this.drag = { x: e.clientX, y: e.clientY, scroll: this.scrollTarget, moved: false };
    };
    canvas.addEventListener('pointerdown', this.onPointerDown);

    this.onPointerUp = (e) => {
      const dragged = this.drag && this.drag.moved;
      this.drag = null;
      if (this.zoomed || dragged) return;
      // Touch has no hover pass, so resolve the tap target on release.
      if (e.pointerType !== 'mouse') {
        this.setPointer(e.clientX, e.clientY);
        this.hoverIndex = this.pickIndex();
      }
      if (this.hoverIndex >= 0) this.zoomToArtwork(this.hoverIndex);
    };
    window.addEventListener('pointerup', this.onPointerUp);
    this.onPointerCancel = () => {
      this.drag = null;
    };
    window.addEventListener('pointercancel', this.onPointerCancel);

    this.onWheel = (e) => {
      if (this.zoomed) return;
      e.preventDefault();
      this.scrollBy(e.deltaY * 0.01);
    };
    window.addEventListener('wheel', this.onWheel, { passive: false });

    this.onKeydown = (e) => {
      if (e.key === 'Escape' && this.zoomed) return this.closeDetail();
      if (this.zoomed) return;
      const step = e.shiftKey ? 6 : 2.4;
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          this.scrollBy(step);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          this.scrollBy(-step);
          break;
        case 'Home':
          this.scrollBy(-this.maxScroll);
          break;
        case 'End':
          this.scrollBy(this.maxScroll);
          break;
        case 'Enter':
          if (this.hoverIndex >= 0) this.zoomToArtwork(this.hoverIndex);
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', this.onKeydown);

    this.onResize = () => {
      const w = this.stage.clientWidth;
      const h = this.stage.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.updateCameraDistance();
      this.renderer.setSize(w, h);
      this.stageRect = this.stage.getBoundingClientRect();
    };
    window.addEventListener('resize', this.onResize);
  }

  setPointer(clientX, clientY) {
    const rect = this.stageRect;
    this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  scrollBy(delta) {
    this.scrollTarget = Math.max(0, Math.min(this.maxScroll, this.scrollTarget + delta));
    if (!this.enteredIntro && this.scrollTarget > 0.05) {
      this.enteredIntro = true;
      this.intro.classList.add('is-gone');
    }
  }

  pickIndex() {
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.artworkMeshes);
    return hits.length ? hits[0].object.userData.index : -1;
  }

  updateHover() {
    if (this.zoomed || !this.raycaster) return;
    const next = this.pickIndex();
    if (next === this.hoverIndex) return;
    if (this.hoverIndex >= 0) this.setArtworkHover(this.hoverIndex, false);
    if (next >= 0) this.setArtworkHover(next, true);
    this.hoverIndex = next;
    this.cursor.classList.toggle('is-visible', next >= 0);
  }

  setArtworkHover(i, hovered) {
    const mesh = this.artworkMeshes[i];
    const glow = this.glowSprites[i];
    if (!mesh) return;
    const z = mesh.userData.baseZ + (hovered ? 0.12 : 0);
    const glowOpacity = hovered ? 0.85 : 0.5;
    if (this.gsap) {
      this.gsap.to(mesh.position, { z, duration: 0.6, ease: 'power2.out' });
      this.gsap.to(glow.material, { opacity: glowOpacity, duration: 0.5 });
    } else {
      mesh.position.z = z;
      glow.material.opacity = glowOpacity;
    }
  }

  // ------------------------------------------------------------------- detail

  zoomToArtwork(i) {
    const mesh = this.artworkMeshes[i];
    if (!mesh || this.zoomed) return;
    this.zoomed = true;
    this.root.classList.add('is-zoomed');
    this.cursor.classList.remove('is-visible');
    this.intro.classList.add('is-gone');
    this.returnScrollX = this.scrollCurrent;
    if (this.hoverIndex >= 0) this.setArtworkHover(this.hoverIndex, false);
    this.hoverIndex = -1;

    const targetX = mesh.position.x;
    const targetY = mesh.position.y - 0.05;
    const targetZ = mesh.userData.w * 0.72 + 0.3;
    const dur = this.reducedMotion ? 0 : 2.2;

    if (!this.gsap || dur === 0) {
      this.camOverride = true;
      this.camera.position.set(targetX, targetY, targetZ);
      this.camera.lookAt(targetX, targetY, 0);
      this.openDetail(i);
      return;
    }

    this.camOverride = true;
    const cam = {
      x: this.camera.position.x,
      y: this.camera.position.y,
      z: this.camera.position.z,
    };
    this.gsap.to(cam, {
      x: targetX,
      y: targetY,
      z: targetZ,
      duration: dur,
      ease: 'power3.inOut',
      onUpdate: () => {
        this.camera.position.set(cam.x, cam.y, cam.z);
        this.camera.lookAt(targetX, targetY, 0);
      },
      onComplete: () => this.openDetail(i),
    });
    // Dim every other frame so the wall recedes behind the case study.
    this.glowSprites.forEach((g, gi) => {
      this.gsap.to(g.material, { opacity: gi === i ? 0.9 : 0.05, duration: dur * 0.8 });
    });
  }

  openDetail(i) {
    this.activeIndex = i;
    this.lastFocus = document.activeElement;
    const overlay = this.renderDetail(this.items[i]);
    this.overlayHost.replaceChildren(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    overlay.querySelector('.gw-back').focus({ preventScroll: true });
  }

  renderDetail(item) {
    const overlay = el('div', 'gw-detail');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', `${item.client} case study`);

    const back = el('button', 'gw-back', '← Back to Wall');
    back.type = 'button';
    back.addEventListener('click', () => this.closeDetail());

    const body = el('div', 'gw-detail-body');
    body.append(
      el('div', 'gw-detail-eyebrow', item.eyebrow),
      el('h2', 'gw-detail-title', item.client),
      el('div', 'gw-detail-tagline', item.tagline)
    );

    if (item.hasResults) {
      const results = el('div', 'gw-results');
      item.results.forEach((r) => {
        const cell = el('div', 'gw-result');
        cell.append(el('div', 'gw-result-value', r.value), el('div', 'gw-result-label', r.label));
        results.append(cell);
      });
      body.append(results);
    }

    const columns = el('div', 'gw-columns');
    [
      ['The Challenge', item.challenge],
      ['The Solution', item.solution],
    ].forEach(([heading, lines]) => {
      const col = el('div', 'gw-column');
      col.append(el('div', 'gw-column-head', heading));
      lines.forEach((line) => col.append(el('p', 'gw-column-line', `— ${line}`)));
      columns.append(col);
    });
    body.append(columns);

    const tags = el('div', 'gw-tags');
    item.tags.forEach((tag) => tags.append(el('span', 'gw-tag', tag)));
    body.append(tags);

    const cta = el('a', 'gw-cta', 'Discuss a Project');
    cta.href = `mailto:tom@thisiscrowd.com?subject=${encodeURIComponent(item.client)}`;
    body.append(cta);

    overlay.append(el('div', 'gw-detail-spacer'), body, back);
    return overlay;
  }

  closeDetail() {
    if (!this.zoomed) return;
    const overlay = this.overlayHost.firstElementChild;
    if (overlay) overlay.classList.remove('is-open');

    const finish = () => {
      this.overlayHost.replaceChildren();
      this.activeIndex = null;
      this.zoomed = false;
      this.camOverride = false;
      this.root.classList.remove('is-zoomed');
      this.scrollTarget = this.returnScrollX;
      this.scrollCurrent = this.returnScrollX;
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus({ preventScroll: true });
    };

    const dur = this.reducedMotion ? 0 : 1.6;
    if (!this.gsap || dur === 0) return finish();

    const cam = {
      x: this.camera.position.x,
      y: this.camera.position.y,
      z: this.camera.position.z,
    };
    this.gsap.to(cam, {
      x: this.returnScrollX,
      y: CAM_Y,
      z: this.camZ,
      duration: dur,
      ease: 'power3.inOut',
      delay: 0.25,
      onUpdate: () => {
        this.camera.position.set(cam.x, cam.y, cam.z);
        this.camera.lookAt(cam.x, CAM_Y - 0.05, 0);
      },
      onComplete: finish,
    });
    this.glowSprites.forEach((g) => {
      this.gsap.to(g.material, { opacity: 0.5, duration: dur * 0.8, delay: 0.25 });
    });
  }

  // --------------------------------------------------------------- frame loop

  tick(now = performance.now()) {
    if (!this.alive) return;
    this.raf = requestAnimationFrame(this.boundTick);
    if (this.contextLost) return;

    // Frame-rate independent easing: SCROLL_DAMP is the per-60Hz-frame rate, so
    // the wall glides identically on a 60Hz and a 144Hz display.
    const dt = Math.min(now - (this.lastFrame ?? now - 16.7), 100);
    this.lastFrame = now;
    const damp = this.reducedMotion ? 1 : 1 - Math.pow(1 - SCROLL_DAMP, dt / (1000 / 60));
    this.scrollCurrent += (this.scrollTarget - this.scrollCurrent) * damp;

    if (!this.zoomed && !this.camOverride) {
      this.camera.position.set(this.scrollCurrent, CAM_Y, this.camZ);
      this.camera.lookAt(this.scrollCurrent, CAM_Y - 0.05, 0);
    }

    this.updateHover();
    this.updateLabels();
    this.updateTicks();
    this.updateContact();

    this.renderer.render(this.scene, this.camera);
  }

  /** Project each frame's right edge into screen space and park its label there. */
  updateLabels() {
    const rect = this.stageRect;
    this.items.forEach((_, i) => {
      const mesh = this.artworkMeshes[i];
      const label = this.labelEls[i];
      if (!mesh || !label) return;
      if (this.zoomed) {
        label.style.opacity = '0';
        return;
      }
      const p = mesh.position.clone();
      p.x += mesh.userData.w / 2 + 0.18;
      p.y -= mesh.userData.h * 0.28;
      p.project(this.camera);
      const sx = (p.x * 0.5 + 0.5) * rect.width;
      const sy = (-p.y * 0.5 + 0.5) * rect.height;
      if (p.z >= 1 || sx < -50 || sx > rect.width + 50) {
        label.style.opacity = '0';
        return;
      }
      const dist = Math.abs(mesh.position.x - this.camera.position.x);
      label.style.transform = `translate(${sx}px, ${sy}px)`;
      label.style.opacity = i === this.hoverIndex ? '1' : dist < 3.2 ? '0.5' : '0';
    });
  }

  updateTicks() {
    let nearest = 0;
    let best = Infinity;
    this.positions.forEach((p, i) => {
      const d = Math.abs(p.x - this.scrollCurrent);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    this.tickEls.forEach((tick, i) => tick.classList.toggle('is-active', i === nearest));
  }

  updateContact() {
    const t = Math.max(0, Math.min(1, (this.scrollCurrent - (this.maxScroll - 2.5)) / 2));
    const visible = this.zoomed ? 0 : t;
    this.contact.style.opacity = String(visible);
    this.contact.style.transform = `translateX(${30 * (1 - visible)}px)`;
    this.contact.style.pointerEvents = visible > 0.5 ? 'auto' : 'none';
  }

  destroy() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerCancel);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('keydown', this.onKeydown);
    window.removeEventListener('resize', this.onResize);
    if (this.renderer) this.renderer.dispose();
  }
}

const wall = new GalleryWall(document.querySelector('[data-gw="root"]'));
wall.start();
window.addEventListener('pagehide', () => wall.destroy());
