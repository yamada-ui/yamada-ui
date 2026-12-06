"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignMiddleRight as OriginalSquareTextAlignMiddleRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignMiddleRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignMiddleRightIcon = component(Icon)({
  as: OriginalSquareTextAlignMiddleRightIcon,
}) as Component<"svg", IconProps>
