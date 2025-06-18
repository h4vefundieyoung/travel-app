import { useState } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { AppLayout } from '~/modules/layout';
import { AppStateRehydrator } from '~/modules/state-rehydrator';
import { AppLoader } from '~/common/components';
import { store } from '~/modules/store';
import './styles/index.css';

function App () {
  const [rehydrated, setRehydrated] = useState  (false);

  const onRehydrated = () => setRehydrated(true);
    
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppStateRehydrator onRehydrationDone={onRehydrated} />
        {rehydrated ? <AppLayout /> : <AppLoader />}
        <ToastContainer className="notification" />
      </BrowserRouter>
    </Provider>
  )
}

export { App }