"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonSwimming as OriginalPersonSwimmingIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonSwimmingIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonSwimmingIcon = component(Icon)({
  as: OriginalPersonSwimmingIcon,
}) as Component<"svg", IconProps>
