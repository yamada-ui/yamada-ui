"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { EggCrack as OriginalEggCrackIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `EggCrackIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const EggCrackIcon = component(Icon)({
  as: OriginalEggCrackIcon,
}) as Component<"svg", IconProps>
