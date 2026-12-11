"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Balcony as OriginalBalconyIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BalconyIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BalconyIcon = component(Icon)({
  as: OriginalBalconyIcon,
}) as Component<"svg", IconProps>
