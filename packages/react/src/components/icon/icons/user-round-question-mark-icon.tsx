"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { UserRoundQuestionMark as OriginalUserRoundQuestionMarkIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `UserRoundQuestionMarkIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const UserRoundQuestionMarkIcon = component(Icon)({
  as: OriginalUserRoundQuestionMarkIcon,
}) as Component<"svg", IconProps>
