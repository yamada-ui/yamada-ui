"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareAxisDashedHorizontal as OriginalSquareAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalSquareAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
