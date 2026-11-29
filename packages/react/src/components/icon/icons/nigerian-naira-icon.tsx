"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { NigerianNaira as OriginalNigerianNairaIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `NigerianNairaIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const NigerianNairaIcon = component(Icon)({
  as: OriginalNigerianNairaIcon,
}) as Component<"svg", IconProps>
