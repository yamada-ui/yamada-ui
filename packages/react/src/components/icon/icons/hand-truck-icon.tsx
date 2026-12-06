"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { HandTruck as OriginalHandTruckIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HandTruckIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HandTruckIcon = component(Icon)({
  as: OriginalHandTruckIcon,
}) as Component<"svg", IconProps>
