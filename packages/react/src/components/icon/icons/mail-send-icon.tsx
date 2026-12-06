"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { MailSend as OriginalMailSendIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `MailSendIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const MailSendIcon = component(Icon)({
  as: OriginalMailSendIcon,
}) as Component<"svg", IconProps>
