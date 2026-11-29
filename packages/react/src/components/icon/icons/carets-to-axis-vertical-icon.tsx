"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CaretsToAxisVertical as OriginalCaretsToAxisVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CaretsToAxisVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CaretsToAxisVerticalIcon = component(Icon)({
  as: OriginalCaretsToAxisVerticalIcon,
}) as Component<"svg", IconProps>
