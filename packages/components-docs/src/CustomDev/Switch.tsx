import { type FC } from 'react';
import { Switch } from '@cfx-kit/ui-components';

const App: FC = () => {
  return (
    <>
      <label>
        <Switch.Root defaultChecked aria-label="Enable feature">
          <Switch.Thumb />
        </Switch.Root>
        <span>Enable feature</span>
      </label>
    </>
  );
};

export default App;
