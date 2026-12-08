"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { LinkOff as OriginalLinkOffIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LinkOffIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LinkOffIcon = component(Icon)({
  as: OriginalLinkOffIcon,
}) as Component<"svg", IconProps>
