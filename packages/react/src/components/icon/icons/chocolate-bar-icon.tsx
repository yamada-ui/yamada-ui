"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ChocolateBar as OriginalChocolateBarIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ChocolateBarIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ChocolateBarIcon = component(Icon)({
  as: OriginalChocolateBarIcon,
}) as Component<"svg", IconProps>
