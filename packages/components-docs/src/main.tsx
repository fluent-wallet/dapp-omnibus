import React from 'react';
import ReactDOM from 'react-dom/client';
import { RecoilRoot } from 'recoil';
import RecoilNexus from 'recoil-nexus';
import App from './CustomDev';
import { Toast, Tooltip } from '@cfx-kit/ui-components';
import './index.css';
import '@cfx-kit/ui-components/index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Tooltip.Provider>
      <Toast.Provider>
        <RecoilRoot>
          <RecoilNexus />
          <App />
        </RecoilRoot>
        <Toast.Viewport />
      </Toast.Provider>
    </Tooltip.Provider>
  </React.StrictMode>,
);
