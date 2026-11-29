"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareAxisVertical as OriginalSquareAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareAxisVerticalIcon = component(Icon)({
  as: OriginalSquareAxisVerticalIcon,
}) as Component<"svg", IconProps>
