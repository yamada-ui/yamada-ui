"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsToAxisDashedHorizontal as OriginalArrowsToAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsToAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsToAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalArrowsToAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
