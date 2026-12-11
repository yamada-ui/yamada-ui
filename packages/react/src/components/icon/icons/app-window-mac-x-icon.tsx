"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowMacX as OriginalAppWindowMacXIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowMacXIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowMacXIcon = component(Icon)({
  as: OriginalAppWindowMacXIcon,
}) as Component<"svg", IconProps>
