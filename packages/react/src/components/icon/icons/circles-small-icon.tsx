"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CirclesSmall as OriginalCirclesSmallIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CirclesSmallIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CirclesSmallIcon = component(Icon)({
  as: OriginalCirclesSmallIcon,
}) as Component<"svg", IconProps>
