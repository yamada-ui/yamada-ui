"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsToAxisDashedVertical as OriginalArrowsToAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsToAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsToAxisDashedVerticalIcon = component(Icon)({
  as: OriginalArrowsToAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
