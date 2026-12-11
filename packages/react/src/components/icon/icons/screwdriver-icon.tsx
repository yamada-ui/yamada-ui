"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { Screwdriver as OriginalScrewdriverIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `ScrewdriverIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const ScrewdriverIcon = component(Icon)({
  as: OriginalScrewdriverIcon,
}) as Component<"svg", IconProps>
