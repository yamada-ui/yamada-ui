"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { NavigationVerticalOff as OriginalNavigationVerticalOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `NavigationVerticalOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const NavigationVerticalOffIcon = component(Icon)({
  as: OriginalNavigationVerticalOffIcon,
}) as Component<"svg", IconProps>
