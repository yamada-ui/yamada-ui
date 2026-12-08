"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { GraphPath as OriginalGraphPathIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `GraphPathIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const GraphPathIcon = component(Icon)({
  as: OriginalGraphPathIcon,
}) as Component<"svg", IconProps>
