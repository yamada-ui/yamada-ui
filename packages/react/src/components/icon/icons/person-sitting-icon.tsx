"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { PersonSitting as OriginalPersonSittingIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `PersonSittingIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const PersonSittingIcon = component(Icon)({
  as: OriginalPersonSittingIcon,
}) as Component<"svg", IconProps>
