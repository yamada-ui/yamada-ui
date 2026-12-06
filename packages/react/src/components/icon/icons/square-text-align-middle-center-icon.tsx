"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SquareTextAlignMiddleCenter as OriginalSquareTextAlignMiddleCenterIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SquareTextAlignMiddleCenterIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SquareTextAlignMiddleCenterIcon = component(Icon)({
  as: OriginalSquareTextAlignMiddleCenterIcon,
}) as Component<"svg", IconProps>
