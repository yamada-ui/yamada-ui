"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsFromAxisDashedHorizontal as OriginalCaretsFromAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsFromAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsFromAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalCaretsFromAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
