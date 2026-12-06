"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { CircleBounce as OriginalCircleBounceIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `CircleBounceIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const CircleBounceIcon = component(Icon)({
  as: OriginalCircleBounceIcon,
}) as Component<"svg", IconProps>
