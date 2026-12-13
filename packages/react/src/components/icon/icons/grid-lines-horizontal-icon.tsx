"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GridLinesHorizontal as OriginalGridLinesHorizontalIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GridLinesHorizontalIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GridLinesHorizontalIcon = component(Icon)({
  as: OriginalGridLinesHorizontalIcon,
}) as Component<"svg", IconProps>
