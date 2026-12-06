"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BracesSigma as OriginalBracesSigmaIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BracesSigmaIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BracesSigmaIcon = component(Icon)({
  as: OriginalBracesSigmaIcon,
}) as Component<"svg", IconProps>
