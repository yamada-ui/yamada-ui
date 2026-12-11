"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CircleList as OriginalCircleListIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CircleListIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CircleListIcon = component(Icon)({
  as: OriginalCircleListIcon,
}) as Component<"svg", IconProps>
