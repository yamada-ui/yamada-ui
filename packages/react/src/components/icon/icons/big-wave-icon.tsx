"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { BigWave as OriginalBigWaveIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `BigWaveIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const BigWaveIcon = component(Icon)({
  as: OriginalBigWaveIcon,
}) as Component<"svg", IconProps>
