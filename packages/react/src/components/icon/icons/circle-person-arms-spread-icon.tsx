"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CirclePersonArmsSpread as OriginalCirclePersonArmsSpreadIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CirclePersonArmsSpreadIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CirclePersonArmsSpreadIcon = component(Icon)({
  as: OriginalCirclePersonArmsSpreadIcon,
}) as Component<"svg", IconProps>
