"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BotPlus as OriginalBotPlusIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BotPlusIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BotPlusIcon = component(Icon)({
  as: OriginalBotPlusIcon,
}) as Component<"svg", IconProps>
