"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PaintGun as OriginalPaintGunIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PaintGunIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PaintGunIcon = component(Icon)({
  as: OriginalPaintGunIcon,
}) as Component<"svg", IconProps>
