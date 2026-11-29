"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareAxisHorizontal as OriginalSquareAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareAxisHorizontalIcon = component(Icon)({
  as: OriginalSquareAxisHorizontalIcon,
}) as Component<"svg", IconProps>
