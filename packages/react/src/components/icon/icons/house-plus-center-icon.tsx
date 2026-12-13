"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { HousePlusCenter as OriginalHousePlusCenterIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HousePlusCenterIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HousePlusCenterIcon = component(Icon)({
  as: OriginalHousePlusCenterIcon,
}) as Component<"svg", IconProps>
