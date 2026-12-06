"use client"

import type { Component } from "../../../core"
import type { IconProps } from "../icon"
import { TrainHighSpeed as OriginalTrainHighSpeedIcon } from "lucide-react"
import { component, Icon } from "../icon"

/**
 * `TrainHighSpeedIcon` is [Lucide](https://lucide.dev) SVG icon component.
 *
 * @see https://yamada-ui.com/docs/components/icon
 */
export const TrainHighSpeedIcon = component(Icon)({
  as: OriginalTrainHighSpeedIcon,
}) as Component<"svg", IconProps>
