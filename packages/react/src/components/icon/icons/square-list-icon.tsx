"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareList as OriginalSquareListIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareListIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareListIcon = component(Icon)({
  as: OriginalSquareListIcon,
}) as Component<"svg", IconProps>
