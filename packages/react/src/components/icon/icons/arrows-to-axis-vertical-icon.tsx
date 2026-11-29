"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ArrowsToAxisVertical as OriginalArrowsToAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ArrowsToAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ArrowsToAxisVerticalIcon = component(Icon)({
  as: OriginalArrowsToAxisVerticalIcon,
}) as Component<"svg", IconProps>
