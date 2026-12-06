"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignBottomLeft as OriginalSquareTextAlignBottomLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignBottomLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignBottomLeftIcon = component(Icon)({
  as: OriginalSquareTextAlignBottomLeftIcon,
}) as Component<"svg", IconProps>
