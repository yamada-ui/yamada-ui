"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsFromAxisVertical as OriginalArrowsFromAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsFromAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsFromAxisVerticalIcon = component(Icon)({
  as: OriginalArrowsFromAxisVerticalIcon,
}) as Component<"svg", IconProps>
