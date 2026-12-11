"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Football as OriginalFootballIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FootballIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FootballIcon = component(Icon)({
  as: OriginalFootballIcon,
}) as Component<"svg", IconProps>
