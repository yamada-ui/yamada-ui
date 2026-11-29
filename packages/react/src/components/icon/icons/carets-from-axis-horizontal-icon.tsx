"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsFromAxisHorizontal as OriginalCaretsFromAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsFromAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsFromAxisHorizontalIcon = component(Icon)({
  as: OriginalCaretsFromAxisHorizontalIcon,
}) as Component<"svg", IconProps>
