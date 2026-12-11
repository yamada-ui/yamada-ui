"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquarePlusCorner as OriginalSquarePlusCornerIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquarePlusCornerIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquarePlusCornerIcon = component(Icon)({
  as: OriginalSquarePlusCornerIcon,
}) as Component<"svg", IconProps>
