"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Basketball as OriginalBasketballIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BasketballIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BasketballIcon = component(Icon)({
  as: OriginalBasketballIcon,
}) as Component<"svg", IconProps>
