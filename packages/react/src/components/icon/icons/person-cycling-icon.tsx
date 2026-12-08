"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonCycling as OriginalPersonCyclingIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonCyclingIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonCyclingIcon = component(Icon)({
  as: OriginalPersonCyclingIcon,
}) as Component<"svg", IconProps>
