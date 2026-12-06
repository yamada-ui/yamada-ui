"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { FileTextSparkles as OriginalFileTextSparklesIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FileTextSparklesIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FileTextSparklesIcon = component(Icon)({
  as: OriginalFileTextSparklesIcon,
}) as Component<"svg", IconProps>
