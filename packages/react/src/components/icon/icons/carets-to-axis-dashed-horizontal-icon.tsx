"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsToAxisDashedHorizontal as OriginalCaretsToAxisDashedHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsToAxisDashedHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsToAxisDashedHorizontalIcon = component(Icon)({
  as: OriginalCaretsToAxisDashedHorizontalIcon,
}) as Component<"svg", IconProps>
