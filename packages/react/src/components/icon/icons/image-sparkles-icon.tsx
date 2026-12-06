"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ImageSparkles as OriginalImageSparklesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ImageSparklesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ImageSparklesIcon = component(Icon)({
  as: OriginalImageSparklesIcon,
}) as Component<"svg", IconProps>
