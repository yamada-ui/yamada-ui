"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Rows2PlusTop as OriginalRows2PlusTopIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `Rows2PlusTopIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const Rows2PlusTopIcon = component(Icon)({
  as: OriginalRows2PlusTopIcon,
}) as Component<"svg", IconProps>
