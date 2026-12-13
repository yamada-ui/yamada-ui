"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BugX as OriginalBugXIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BugXIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BugXIcon = component(Icon)({ as: OriginalBugXIcon }) as Component<
  "svg",
  IconProps
>
