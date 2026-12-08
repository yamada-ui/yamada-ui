"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { LinkHorizontalOff as OriginalLinkHorizontalOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LinkHorizontalOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LinkHorizontalOffIcon = component(Icon)({
  as: OriginalLinkHorizontalOffIcon,
}) as Component<"svg", IconProps>
