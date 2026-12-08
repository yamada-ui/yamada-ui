"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Baseball as OriginalBaseballIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BaseballIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BaseballIcon = component(Icon)({
  as: OriginalBaseballIcon,
}) as Component<"svg", IconProps>
