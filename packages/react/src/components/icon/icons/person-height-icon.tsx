"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonHeight as OriginalPersonHeightIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonHeightIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonHeightIcon = component(Icon)({
  as: OriginalPersonHeightIcon,
}) as Component<"svg", IconProps>
