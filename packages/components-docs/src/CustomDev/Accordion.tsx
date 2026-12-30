import { type FC } from 'react';
import { Accordion } from '@cfx-kit/ui-components';

const data = [
  { title: 'Watercraft', content: 'Sample accordion content' },
  { title: 'Automobiles', content: 'Sample accordion content' },
  { title: 'Aircrafts', content: 'Sample accordion content' },
];

const App: FC = () => {
  return (
    <>
      <Accordion.Root type="single" collapsible>
        {data.map((item) => (
          <Accordion.Item key={item.title} value={item.title}>
            <Accordion.Header>
              <Accordion.Trigger>{item.title}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>{item.content}</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </>
  );
};

export default App;
