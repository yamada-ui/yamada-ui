"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Person as OriginalPersonIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonIcon = component(Icon)({
  as: OriginalPersonIcon,
}) as Component<"svg", IconProps>
