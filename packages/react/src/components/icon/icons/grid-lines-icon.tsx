"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GridLines as OriginalGridLinesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GridLinesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GridLinesIcon = component(Icon)({
  as: OriginalGridLinesIcon,
}) as Component<"svg", IconProps>
