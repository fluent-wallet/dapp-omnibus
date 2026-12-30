import { useState, type FC } from 'react';
import { Toast } from '@cfx-kit/ui-components';

const App: FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen(true)}>
        Add toast
      </button>
      <Toast.Root open={open} onOpenChange={setOpen}>
        <Toast.Title>Data submitted!</Toast.Title>
        <Toast.Description>The Radix toast API is now declarative.</Toast.Description>
        <Toast.Close aria-label="Close">Close</Toast.Close>
      </Toast.Root>
    </div>
  );
};

export default App;
