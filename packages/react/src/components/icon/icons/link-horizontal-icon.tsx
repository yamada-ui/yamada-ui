"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { LinkHorizontal as OriginalLinkHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LinkHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LinkHorizontalIcon = component(Icon)({
  as: OriginalLinkHorizontalIcon,
}) as Component<"svg", IconProps>
