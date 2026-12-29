"use client";

import React from "react";
import { CrystalLatticeCanvas } from "@/components/crystal-lattice-canvas";
import {
  CrystalLatticeModel,
  type StageModelType,
} from "@/components/crystal-lattice-model";

export interface CrystalLatticeViewportProps {
  latticeType: StageModelType;
  accentHex: string;
}

export default function CrystalLatticeViewport({
  latticeType,
  accentHex,
}: CrystalLatticeViewportProps) {
  return (
    <CrystalLatticeCanvas latticeType={latticeType}>
      <CrystalLatticeModel
        latticeType={latticeType}
        accentHex={accentHex}
      />
    </CrystalLatticeCanvas>
  );
}
