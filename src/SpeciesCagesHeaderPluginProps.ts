/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: The inputs the Cages & Pens card header takes from the species hub.
 * PART 2 — FOR AI / DEVELOPERS: Standalone prop contract for the `cages` plugin package. Only
 * types cross the boundary, so no host module is loaded at runtime.
 */

import type { ReactNode } from 'react';
import type { SpeciesProfile } from '@askkim/pedigree-host/domain/models';

export interface SpeciesCagesHeaderProps {
  speciesProfile: SpeciesProfile;
  cageCount: number;
  index: number;
  overCapacityCount: number;
  shouldShowOverCapacityAlert: boolean;
  maintenanceDueOrOverdue: number;
  lowFeedPens: number;
  totalOccupants: number;
  viewMode: 'board' | 'list';
  onChangeViewMode: (mode: 'board' | 'list') => void;
  onExpandBoard: () => void;
  onPrintQrCards: () => void;
  showNewCageForm: boolean;
  onToggleNewCageForm: () => void;
  reorderControls: ReactNode;
  feedEnabled: boolean;
  qrCodesEnabled: boolean;
  /** Optional host card header wrapper (for example `HubCardHeader`). */
  renderHeader?: (args: { actions: ReactNode; children: ReactNode }) => ReactNode;
  /** Optional host class for the `#<index>` badge. */
  metaClassName?: string;
}
