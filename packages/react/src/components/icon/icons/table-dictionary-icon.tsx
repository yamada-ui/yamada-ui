"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { TableDictionary as OriginalTableDictionaryIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TableDictionaryIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TableDictionaryIcon = component(Icon)({
  as: OriginalTableDictionaryIcon,
}) as Component<"svg", IconProps>
