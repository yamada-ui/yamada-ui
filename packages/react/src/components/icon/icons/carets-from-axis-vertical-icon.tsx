"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsFromAxisVertical as OriginalCaretsFromAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsFromAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsFromAxisVerticalIcon = component(Icon)({
  as: OriginalCaretsFromAxisVerticalIcon,
}) as Component<"svg", IconProps>
