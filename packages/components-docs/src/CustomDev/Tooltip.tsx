import { type FC } from 'react';
import { Tooltip } from '@cfx-kit/ui-components';

const App: FC = () => {
  return (
    <>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button type="button">Trigger</button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content>
            Tooltip
            <Tooltip.Arrow />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </>
  );
};

export default App;
