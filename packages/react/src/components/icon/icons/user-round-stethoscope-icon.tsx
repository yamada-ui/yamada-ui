"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { UserRoundStethoscope as OriginalUserRoundStethoscopeIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `UserRoundStethoscopeIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const UserRoundStethoscopeIcon = component(Icon)({
  as: OriginalUserRoundStethoscopeIcon,
}) as Component<"svg", IconProps>
