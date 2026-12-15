import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store, persistor } from '@/app/store.js';
import { PersistGate } from 'redux-persist/integration/react';
import '@/index.css';
import 'react-datepicker/dist/react-datepicker.css';
import App from '@/app/App';

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>,
);
