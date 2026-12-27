"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { UserQuestionMark as OriginalUserQuestionMarkIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `UserQuestionMarkIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const UserQuestionMarkIcon = component(Icon)({
  as: OriginalUserQuestionMarkIcon,
}) as Component<"svg", IconProps>
