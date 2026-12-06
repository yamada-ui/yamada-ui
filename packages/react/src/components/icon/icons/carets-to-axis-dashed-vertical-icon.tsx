"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsToAxisDashedVertical as OriginalCaretsToAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsToAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsToAxisDashedVerticalIcon = component(Icon)({
  as: OriginalCaretsToAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
