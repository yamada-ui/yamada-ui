"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GridLinesVertical as OriginalGridLinesVerticalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GridLinesVerticalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GridLinesVerticalIcon = component(Icon)({
  as: OriginalGridLinesVerticalIcon,
}) as Component<"svg", IconProps>
