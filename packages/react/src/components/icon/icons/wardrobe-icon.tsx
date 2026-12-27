"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Wardrobe as OriginalWardrobeIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `WardrobeIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const WardrobeIcon = component(Icon)({
  as: OriginalWardrobeIcon,
}) as Component<"svg", IconProps>
