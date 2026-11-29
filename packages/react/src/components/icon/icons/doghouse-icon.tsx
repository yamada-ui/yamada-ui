"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Doghouse as OriginalDoghouseIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `DoghouseIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const DoghouseIcon = component(Icon)({
  as: OriginalDoghouseIcon,
}) as Component<"svg", IconProps>
