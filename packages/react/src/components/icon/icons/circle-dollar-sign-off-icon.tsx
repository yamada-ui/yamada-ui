"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CircleDollarSignOff as OriginalCircleDollarSignOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CircleDollarSignOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CircleDollarSignOffIcon = component(Icon)({
  as: OriginalCircleDollarSignOffIcon,
}) as Component<"svg", IconProps>
