"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { HammerBallPeen as OriginalHammerBallPeenIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HammerBallPeenIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HammerBallPeenIcon = component(Icon)({
  as: OriginalHammerBallPeenIcon,
}) as Component<"svg", IconProps>
