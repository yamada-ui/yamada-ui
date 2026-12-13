"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { NavigationVertical as OriginalNavigationVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `NavigationVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const NavigationVerticalIcon = component(Icon)({
  as: OriginalNavigationVerticalIcon,
}) as Component<"svg", IconProps>
