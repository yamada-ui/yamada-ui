"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { WarehouseWaves as OriginalWarehouseWavesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `WarehouseWavesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const WarehouseWavesIcon = component(Icon)({
  as: OriginalWarehouseWavesIcon,
}) as Component<"svg", IconProps>
