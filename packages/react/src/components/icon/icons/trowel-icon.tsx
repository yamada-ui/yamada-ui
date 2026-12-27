"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Trowel as OriginalTrowelIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TrowelIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TrowelIcon = component(Icon)({
  as: OriginalTrowelIcon,
}) as Component<"svg", IconProps>
