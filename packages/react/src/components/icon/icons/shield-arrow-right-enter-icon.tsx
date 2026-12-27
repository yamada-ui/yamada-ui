"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { ShieldArrowRightEnter as OriginalShieldArrowRightEnterIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ShieldArrowRightEnterIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ShieldArrowRightEnterIcon = component(Icon)({
  as: OriginalShieldArrowRightEnterIcon,
}) as Component<"svg", IconProps>
