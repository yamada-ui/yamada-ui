"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { HouseCrackGround as OriginalHouseCrackGroundIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `HouseCrackGroundIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const HouseCrackGroundIcon = component(Icon)({
  as: OriginalHouseCrackGroundIcon,
}) as Component<"svg", IconProps>
