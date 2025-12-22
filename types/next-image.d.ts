declare module "next/image" {
  import * as React from "react"

  type StaticImageData = {
    src: string
    height?: number
    width?: number
    blurDataURL?: string
  }

  export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string | StaticImageData
    alt?: string
    width?: number | string
    height?: number | string
    fill?: boolean
    priority?: boolean
    quality?: number
    sizes?: string
    placeholder?: "blur" | "empty"
    blurDataURL?: string
  }

  const Image: React.ComponentType<ImageProps>
  export default Image
}
