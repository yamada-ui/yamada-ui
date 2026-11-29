"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsFromAxisDashedVertical as OriginalCaretsFromAxisDashedVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsFromAxisDashedVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsFromAxisDashedVerticalIcon = component(Icon)({
  as: OriginalCaretsFromAxisDashedVerticalIcon,
}) as Component<"svg", IconProps>
