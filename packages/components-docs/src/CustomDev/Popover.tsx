import { type FC } from 'react';
import { Popover } from '@cfx-kit/ui-components';

const App: FC = () => {
  return (
    <>
      <Popover.Root>
        <Popover.Trigger asChild>
          <button type="button">Trigger</button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content>
            <Popover.Arrow />
            <div>Popover</div>
            <Popover.Close asChild>
              <button type="button">Close</button>
            </Popover.Close>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
};

export default App;
