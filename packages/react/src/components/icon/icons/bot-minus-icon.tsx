"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BotMinus as OriginalBotMinusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BotMinusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BotMinusIcon = component(Icon)({
  as: OriginalBotMinusIcon,
}) as Component<"svg", IconProps>
