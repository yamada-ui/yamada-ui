"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignBottomRight as OriginalSquareTextAlignBottomRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignBottomRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignBottomRightIcon = component(Icon)({
  as: OriginalSquareTextAlignBottomRightIcon,
}) as Component<"svg", IconProps>
