import React, { useCallback, useRef, useState } from 'react';
import { ConfirmModal, ConfirmModalVariant } from '../components/ConfirmModal';

interface DialogOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmModalVariant;
}

interface DialogState extends DialogOptions {
  open: boolean;
  showCancel: boolean;
}

const closedState: DialogState = { open: false, title: '', showCancel: true };

// Promise-based replacement for window.confirm()/window.alert() that renders
// the shared ConfirmModal. confirmDialog resolves true/false like confirm();
// notifyDialog resolves once acknowledged, like alert(). Render `dialog`
// once anywhere in the consuming component's JSX tree.
export function useConfirmDialog() {
  const [state, setState] = useState<DialogState>(closedState);
  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const close = useCallback((result: boolean) => {
    setState(closedState);
    resolverRef.current?.(result);
    resolverRef.current = null;
  }, []);

  const confirmDialog = useCallback((options: DialogOptions) => {
    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
      setState({
        confirmLabel: 'Sil',
        cancelLabel: 'Ləğv Et',
        variant: 'danger',
        ...options,
        open: true,
        showCancel: true,
      });
    });
  }, []);

  const notifyDialog = useCallback((options: DialogOptions) => {
    return new Promise<void>((resolve) => {
      resolverRef.current = () => resolve();
      setState({
        confirmLabel: 'Bağla',
        variant: 'default',
        ...options,
        open: true,
        showCancel: false,
      });
    });
  }, []);

  const dialog = (
    <ConfirmModal
      open={state.open}
      title={state.title}
      description={state.description}
      confirmLabel={state.confirmLabel}
      cancelLabel={state.showCancel ? state.cancelLabel : undefined}
      variant={state.variant}
      onConfirm={() => close(true)}
      onCancel={() => close(false)}
    />
  );

  return { confirmDialog, notifyDialog, dialog };
}
