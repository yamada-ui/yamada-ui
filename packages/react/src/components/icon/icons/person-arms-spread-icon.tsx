"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonArmsSpread as OriginalPersonArmsSpreadIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonArmsSpreadIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonArmsSpreadIcon = component(Icon)({
  as: OriginalPersonArmsSpreadIcon,
}) as Component<"svg", IconProps>
