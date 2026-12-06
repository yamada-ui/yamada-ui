"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsToAxisHorizontal as OriginalCaretsToAxisHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsToAxisHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsToAxisHorizontalIcon = component(Icon)({
  as: OriginalCaretsToAxisHorizontalIcon,
}) as Component<"svg", IconProps>
