import { useState, type FC } from 'react';
import { Dialog } from '@cfx-kit/ui-components';

const App: FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button type="button">Open dialog</button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay />
          <Dialog.Content>
            <Dialog.Title>示例对话框</Dialog.Title>
            <Dialog.Description>Dialog now follows the Radix compound component API.</Dialog.Description>
            <button type="button" onClick={() => setOpen(false)}>
              Controlled close
            </button>
            <Dialog.Close asChild>
              <button type="button">Close</button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

export default App;
