"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { RectangleHorizontalPlay as OriginalRectangleHorizontalPlayIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `RectangleHorizontalPlayIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const RectangleHorizontalPlayIcon = component(Icon)({
  as: OriginalRectangleHorizontalPlayIcon,
}) as Component<"svg", IconProps>
