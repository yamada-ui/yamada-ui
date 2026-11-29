"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareAxisDashedVertical as OriginalSquareAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareAxisDashedVerticalIcon = component(Icon)({
  as: OriginalSquareAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
