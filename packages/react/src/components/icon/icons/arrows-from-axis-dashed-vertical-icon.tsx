"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsFromAxisDashedVertical as OriginalArrowsFromAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsFromAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsFromAxisDashedVerticalIcon = component(Icon)({
  as: OriginalArrowsFromAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
