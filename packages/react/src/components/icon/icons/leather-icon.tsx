"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Leather as OriginalLeatherIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LeatherIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LeatherIcon = component(Icon)({
  as: OriginalLeatherIcon,
}) as Component<"svg", IconProps>
