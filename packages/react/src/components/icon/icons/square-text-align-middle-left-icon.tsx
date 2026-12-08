"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignMiddleLeft as OriginalSquareTextAlignMiddleLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignMiddleLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignMiddleLeftIcon = component(Icon)({
  as: OriginalSquareTextAlignMiddleLeftIcon,
}) as Component<"svg", IconProps>
