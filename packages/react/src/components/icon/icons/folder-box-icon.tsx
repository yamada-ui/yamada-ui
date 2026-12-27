"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { FolderBox as OriginalFolderBoxIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `FolderBoxIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const FolderBoxIcon = component(Icon)({
  as: OriginalFolderBoxIcon,
}) as Component<"svg", IconProps>
