"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { UserRoundClock as OriginalUserRoundClockIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `UserRoundClockIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const UserRoundClockIcon = component(Icon)({
  as: OriginalUserRoundClockIcon,
}) as Component<"svg", IconProps>
