"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { AppWindowX as OriginalAppWindowXIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `AppWindowXIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const AppWindowXIcon = component(Icon)({
  as: OriginalAppWindowXIcon,
}) as Component<"svg", IconProps>
