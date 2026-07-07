import { useCallback, useRef, useState } from 'react'
import { loadImageFiles, type LoadedImage } from './image'
import { notify } from './toast'

export function useImageBatch() {
  const [images, setImages] = useState<LoadedImage[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const urlsRef = useRef<Set<string>>(new Set())

  const addFiles = useCallback(async (files: File[]) => {
    const loaded = await loadImageFiles(files)
    if (!loaded.length) {
      notify.error('Could not load any of those files as images.')
      return
    }
    loaded.forEach((l) => urlsRef.current.add(l.url))
    setImages((prev) => [...prev, ...loaded])
    setActiveId((prev) => prev ?? loaded[0].id)
  }, [])

  const removeImage = useCallback((id: string) => {
    setImages((prev) => {
      const next = prev.filter((i) => i.id !== id)
      setActiveId((cur) => (cur === id ? (next[0]?.id ?? null) : cur))
      return next
    })
  }, [])

  const clear = useCallback(() => {
    urlsRef.current.forEach((u) => URL.revokeObjectURL(u))
    urlsRef.current.clear()
    setImages([])
    setActiveId(null)
  }, [])

  const active = images.find((i) => i.id === activeId) ?? null

  return { images, active, activeId, setActiveId, addFiles, removeImage, clear }
}
