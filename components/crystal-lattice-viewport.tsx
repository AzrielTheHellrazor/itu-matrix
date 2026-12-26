"use client";

import React from "react";
import { CrystalLatticeCanvas } from "@/components/crystal-lattice-canvas";
import {
  CrystalLatticeModel,
  type StageModelType,
} from "@/components/crystal-lattice-model";

export interface CrystalLatticeViewportProps {
  latticeType: StageModelType;
  resetNonce: number;
  isPaused: boolean;
  accentHex: string;
}

export default function CrystalLatticeViewport({
  latticeType,
  resetNonce,
  isPaused,
  accentHex,
}: CrystalLatticeViewportProps) {
  return (
    <CrystalLatticeCanvas latticeType={latticeType} onResetNonce={resetNonce}>
      <CrystalLatticeModel
        latticeType={latticeType}
        isPaused={isPaused}
        accentHex={accentHex}
      />
    </CrystalLatticeCanvas>
  );
}
