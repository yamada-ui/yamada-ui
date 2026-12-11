"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonRunning as OriginalPersonRunningIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonRunningIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonRunningIcon = component(Icon)({
  as: OriginalPersonRunningIcon,
}) as Component<"svg", IconProps>
