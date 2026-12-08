"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { LinkBroken as OriginalLinkBrokenIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `LinkBrokenIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const LinkBrokenIcon = component(Icon)({
  as: OriginalLinkBrokenIcon,
}) as Component<"svg", IconProps>
