"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { SearchSparkles as OriginalSearchSparklesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `SearchSparklesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const SearchSparklesIcon = component(Icon)({
  as: OriginalSearchSparklesIcon,
}) as Component<"svg", IconProps>
