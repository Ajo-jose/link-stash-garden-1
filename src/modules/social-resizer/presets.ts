export interface SocialPreset {
  id: string
  platform: string
  label: string
  width: number
  height: number
}

export const SOCIAL_PRESETS: SocialPreset[] = [
  { id: 'ig-feed', platform: 'Instagram', label: 'Feed (1:1)', width: 1080, height: 1080 },
  { id: 'ig-portrait', platform: 'Instagram', label: 'Feed Portrait (4:5)', width: 1080, height: 1350 },
  { id: 'ig-story', platform: 'Instagram', label: 'Story / Reel', width: 1080, height: 1920 },
  { id: 'fb-post', platform: 'Facebook', label: 'Post', width: 1200, height: 630 },
  { id: 'linkedin-post', platform: 'LinkedIn', label: 'Post', width: 1200, height: 627 },
  { id: 'pinterest-pin', platform: 'Pinterest', label: 'Pin', width: 1000, height: 1500 },
  { id: 'tiktok', platform: 'TikTok', label: 'Video Cover', width: 1080, height: 1920 },
  { id: 'youtube-thumb', platform: 'YouTube', label: 'Thumbnail', width: 1280, height: 720 },
  { id: 'x-post', platform: 'X', label: 'Post', width: 1600, height: 900 },
]
