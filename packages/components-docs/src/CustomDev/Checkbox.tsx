import { type FC } from 'react';
import { Checkbox } from '@cfx-kit/ui-components';

const App: FC = () => {
  return (
    <>
      <label>
        <Checkbox.Root defaultChecked aria-label="Enable notifications">
          <Checkbox.Indicator />
        </Checkbox.Root>
        <span>Enable notifications</span>
      </label>
    </>
  );
};

export default App;
