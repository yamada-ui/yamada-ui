"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonsHoldingHands as OriginalPersonsHoldingHandsIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonsHoldingHandsIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonsHoldingHandsIcon = component(Icon)({
  as: OriginalPersonsHoldingHandsIcon,
}) as Component<"svg", IconProps>
