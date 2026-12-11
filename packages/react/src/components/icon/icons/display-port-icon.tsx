"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { DisplayPort as OriginalDisplayPortIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `DisplayPortIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const DisplayPortIcon = component(Icon)({
  as: OriginalDisplayPortIcon,
}) as Component<"svg", IconProps>
