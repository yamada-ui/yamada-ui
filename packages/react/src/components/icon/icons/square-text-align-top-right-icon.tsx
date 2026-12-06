"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignTopRight as OriginalSquareTextAlignTopRightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignTopRightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignTopRightIcon = component(Icon)({
  as: OriginalSquareTextAlignTopRightIcon,
}) as Component<"svg", IconProps>
