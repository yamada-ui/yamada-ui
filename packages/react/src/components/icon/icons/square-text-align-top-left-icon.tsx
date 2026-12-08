"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignTopLeft as OriginalSquareTextAlignTopLeftIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignTopLeftIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignTopLeftIcon = component(Icon)({
  as: OriginalSquareTextAlignTopLeftIcon,
}) as Component<"svg", IconProps>
