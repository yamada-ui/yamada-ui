"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignTopCenter as OriginalSquareTextAlignTopCenterIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignTopCenterIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignTopCenterIcon = component(Icon)({
  as: OriginalSquareTextAlignTopCenterIcon,
}) as Component<"svg", IconProps>
