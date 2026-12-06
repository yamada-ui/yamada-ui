"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowMinus as OriginalAppWindowMinusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowMinusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowMinusIcon = component(Icon)({
  as: OriginalAppWindowMinusIcon,
}) as Component<"svg", IconProps>
