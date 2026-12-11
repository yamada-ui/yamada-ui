"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowMacMinus as OriginalAppWindowMacMinusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowMacMinusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowMacMinusIcon = component(Icon)({
  as: OriginalAppWindowMacMinusIcon,
}) as Component<"svg", IconProps>
