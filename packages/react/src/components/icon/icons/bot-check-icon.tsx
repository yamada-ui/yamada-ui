"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BotCheck as OriginalBotCheckIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BotCheckIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BotCheckIcon = component(Icon)({
  as: OriginalBotCheckIcon,
}) as Component<"svg", IconProps>
