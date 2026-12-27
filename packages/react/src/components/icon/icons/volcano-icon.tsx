"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Volcano as OriginalVolcanoIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `VolcanoIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const VolcanoIcon = component(Icon)({
  as: OriginalVolcanoIcon,
}) as Component<"svg", IconProps>
