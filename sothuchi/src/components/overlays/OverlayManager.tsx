import React from 'react';
import { useLedger } from '../../context/LedgerContext';
import { CaptureSheet } from './CaptureSheet';
import { VoiceOverlay } from './VoiceOverlay';
import { EditorOverlay } from './EditorOverlay';
import { DetailOverlay } from './DetailOverlay';
import { ProjectOverlay } from './ProjectOverlay';
import { BudgetSheet } from './BudgetSheet';
import { PhotosOverlay } from './PhotosOverlay';
import { ImageViewerModal } from './ImageViewerModal';
import { SettingsOverlay } from './SettingsOverlay';
import { TestsOverlay } from './TestsOverlay';
import { ConfirmDeleteSheet } from './ConfirmDeleteSheet';

export const OverlayManager: React.FC = () => {
  const { overlays } = useLedger();

  if (!overlays.length) return null;

  const active = overlays[overlays.length - 1];

  switch (active.k) {
    case 'capture':
      return <CaptureSheet />;
    case 'voice':
      return <VoiceOverlay />;
    case 'editor':
      return <EditorOverlay />;
    case 'detail':
      return <DetailOverlay id={active.id} />;
    case 'project':
      return <ProjectOverlay id={active.id} />;
    case 'budget':
      return <BudgetSheet id={active.id} />;
    case 'photos':
      return <PhotosOverlay />;
    case 'image':
      return <ImageViewerModal id={active.id} />;
    case 'settings':
      return <SettingsOverlay />;
    case 'tests':
      return <TestsOverlay />;
    case 'confirmDel':
      return <ConfirmDeleteSheet id={active.id} />;
    default:
      return null;
  }
};
