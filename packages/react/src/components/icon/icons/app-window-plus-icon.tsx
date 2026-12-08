"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowPlus as OriginalAppWindowPlusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowPlusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowPlusIcon = component(Icon)({
  as: OriginalAppWindowPlusIcon,
}) as Component<"svg", IconProps>
