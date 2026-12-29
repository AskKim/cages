/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Cages & Facility Pen Board Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/cages`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/cages',
  version: '0.1.0-alpha.1',
  moduleId: 'cages',
  kind: 'panel',
  title: 'Cages & Facility Pen Board Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/alerts",
  "@domain/models",
  "@utils/useAccessibleDialog",
  "@utils/useAsyncSubmitLock",
  "DialogShell",
  "HubCardHeader",
  "animalEditor/animalEditorClasses"
]),
  sourceFileCount: 16,
  sourceFiles: Object.freeze([
  "src/components/FacilityPenBoard.tsx",
  "src/components/FacilityPenBoardPluginProps.ts",
  "src/components/facility/FacilityPenAssignment.tsx",
  "src/components/facility/FacilityPenCard.tsx",
  "src/components/facility/FacilityPenEditDraft.tsx",
  "src/components/animalEditor/AnimalEditorCageField.tsx",
  "src/components/animalEditor/AnimalEditorCageFieldPluginProps.ts",
  "src/components/speciesDashboard/CageOccupantChips.tsx",
  "src/components/speciesDashboard/CageOccupantChipsPluginProps.ts",
  "src/components/speciesDashboard/CagesNewCageForm.tsx",
  "src/components/speciesDashboard/CagesNewCageFormPluginProps.ts",
  "src/components/speciesDashboard/SpeciesCagesHeader.tsx",
  "src/components/speciesDashboard/SpeciesCagesHeaderPluginProps.ts",
  "src/components/speciesDashboard/SpeciesCagesList.tsx",
  "src/components/speciesDashboard/SpeciesCagesListPluginProps.ts",
  "src/domain/facilityBoard.ts"
]),
});
