"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { RectangleVerticalArrowDown as OriginalRectangleVerticalArrowDownIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `RectangleVerticalArrowDownIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const RectangleVerticalArrowDownIcon = component(Icon)({
  as: OriginalRectangleVerticalArrowDownIcon,
}) as Component<"svg", IconProps>
