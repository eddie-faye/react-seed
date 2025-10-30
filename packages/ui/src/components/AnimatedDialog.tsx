import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {Dialog, DialogContent, DialogTitle, IconButton} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {AnimatePresence, motion} from 'framer-motion';

export type AnimatedDialogProps = {
  open: boolean;
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  disableBackdropClickClose?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  fullScreen?: boolean;
};

// Framer Motion variants for dialog content
const contentVariants = {
  hidden: {opacity: 0, y: 16, scale: 0.98},
  visible: {opacity: 1, y: 0, scale: 1},
  exit: {opacity: 0, y: 12, scale: 0.98}
};

export function AnimatedDialog(props: AnimatedDialogProps) {
  const {open, title, children, onClose, disableBackdropClickClose, maxWidth = 'md', fullScreen} = props;
  const pushedRef = useRef(false);
  const closingRef = useRef(false);

  const handleRequestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (pushedRef.current) {
      // Trigger browser back to consume the pushed history entry
      try {
        window.history.back();
      } catch {}
      pushedRef.current = false;
    }
    onClose?.();
    // allow future opens
    setTimeout(() => {
      closingRef.current = false;
    }, 0);
  }, [onClose]);

  // Push a history state when dialog opens so Android/iOS back button closes it.
  useEffect(() => {
    if (!open) return;

    // Avoid stacking multiple states for repeated renders
    if (!pushedRef.current) {
      try {
        window.history.pushState({modal: true}, '');
        pushedRef.current = true;
      } catch {}
    }

    const onPopState = () => {
      if (closingRef.current) return;
      // User pressed back: close the dialog
      onClose?.();
      pushedRef.current = false;
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [open, onClose]);

  // MUI Dialog's onClose (backdrop/escape)
  const onMuiClose = useCallback(
    (_event: unknown, reason?: 'backdropClick' | 'escapeKeyDown') => {
      if (disableBackdropClickClose && reason === 'backdropClick') return;
      handleRequestClose();
    },
    [disableBackdropClickClose, handleRequestClose]
  );

  const PaperComponent = useMemo(
    () =>
      // Wrap the paper in a motion.div to animate mount/unmount
      ({children: paperChildren}: {children: React.ReactNode}) => (
        <AnimatePresence>
          {open ? (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={contentVariants}
              transition={{type: 'spring', stiffness: 380, damping: 28, mass: 0.6}}
            >
              {paperChildren}
            </motion.div>
          ) : null}
        </AnimatePresence>
      ),
    [open]
  );

  return (
    <Dialog open={open} onClose={onMuiClose} maxWidth={maxWidth} fullWidth PaperComponent={PaperComponent as any} fullScreen={fullScreen}>
      {(title || onClose) && (
        <DialogTitle sx={{display: 'flex', alignItems: 'center', pr: 6}}>
          <span style={{flex: 1}}>{title}</span>
          {onClose && (
            <IconButton aria-label="close" onClick={handleRequestClose} sx={{position: 'absolute', right: 8, top: 8}}>
              <CloseIcon />
            </IconButton>
          )}
        </DialogTitle>
      )}
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}

export default AnimatedDialog;
