"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Shuttlecock as OriginalShuttlecockIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ShuttlecockIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ShuttlecockIcon = component(Icon)({
  as: OriginalShuttlecockIcon,
}) as Component<"svg", IconProps>
