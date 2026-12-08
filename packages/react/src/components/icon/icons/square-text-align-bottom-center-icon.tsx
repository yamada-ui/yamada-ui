"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignBottomCenter as OriginalSquareTextAlignBottomCenterIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignBottomCenterIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignBottomCenterIcon = component(Icon)({
  as: OriginalSquareTextAlignBottomCenterIcon,
}) as Component<"svg", IconProps>
