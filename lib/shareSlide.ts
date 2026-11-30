import { toBlob } from 'html-to-image'
import type { StoryItemControls } from '@/components/story/slides/IntroSlide'

interface ShareSlideOptions {
  element: HTMLElement | null
  filename: string
  title: string
  url?: string
  controls: Pick<StoryItemControls, 'pause' | 'resume'>
}

/**
 * Captures a 9:16 story slide at 1080x1920 and shares it via Web Share API or PNG download.
 */
export async function shareSlide({
  element,
  filename,
  title,
  url,
  controls,
}: ShareSlideOptions): Promise<void> {
  if (!element) return
  controls.pause()

  try {
    const blob = await toBlob(element, {
      width: 360,
      height: 640,
      canvasWidth: 1080,
      canvasHeight: 1920,
      pixelRatio: 3,
      filter: (node) => {
        if (
          node instanceof HTMLElement &&
          node.dataset.shareIgnore === 'true'
        ) {
          return false
        }
        return true
      },
    })

    if (!blob) return

    const file = new File([blob], filename, { type: 'image/png' })
    const shareUrl = url ?? window.location.href

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          files: [file],
          title,
          url: shareUrl,
        })
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        throw err
      }
      return
    }

    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = filename
    link.click()
    URL.revokeObjectURL(objectUrl)
  } finally {
    controls.resume()
  }
}
