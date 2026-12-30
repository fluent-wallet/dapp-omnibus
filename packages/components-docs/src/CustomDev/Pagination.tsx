import { type FC } from 'react';
import { Pagination } from '@cfx-kit/ui-components';

const App: FC = () => {
  return (
    <>
      <Pagination count={500} pageSize={10} defaultPage={1} onPageChange={(page) => console.log(page)} />
    </>
  );
};

export default App;
