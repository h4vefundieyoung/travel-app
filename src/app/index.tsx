import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { AppLayout } from '~/modules/layout';
import { AppStateRehydrator } from '~/modules/state-rehydrator';
import { store } from '~/modules/store';
import './styles/index.css';



function App () {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppLayout />
        <AppStateRehydrator />
        <ToastContainer className="notification" />
      </BrowserRouter>
    </Provider>
  )
}

export { App }