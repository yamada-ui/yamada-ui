"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { RectangleLandscapePlay as OriginalRectangleLandscapePlayIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `RectangleLandscapePlayIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const RectangleLandscapePlayIcon = component(Icon)({
  as: OriginalRectangleLandscapePlayIcon,
}) as Component<"svg", IconProps>
