"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BotX as OriginalBotXIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BotXIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BotXIcon = component(Icon)({ as: OriginalBotXIcon }) as Component<
  "svg",
  IconProps
>
