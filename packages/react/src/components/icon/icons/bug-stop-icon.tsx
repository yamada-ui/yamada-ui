"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BugStop as OriginalBugStopIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BugStopIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BugStopIcon = component(Icon)({
  as: OriginalBugStopIcon,
}) as Component<"svg", IconProps>
