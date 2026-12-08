"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowMacPlus as OriginalAppWindowMacPlusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowMacPlusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowMacPlusIcon = component(Icon)({
  as: OriginalAppWindowMacPlusIcon,
}) as Component<"svg", IconProps>
