"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { RectangleHorizontalPlus as OriginalRectangleHorizontalPlusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `RectangleHorizontalPlusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const RectangleHorizontalPlusIcon = component(Icon)({
  as: OriginalRectangleHorizontalPlusIcon,
}) as Component<"svg", IconProps>
