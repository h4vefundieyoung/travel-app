import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { AppLayout } from './layout';
import { store } from './store';
import './styles/index.css';


function App () {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppLayout />
        <ToastContainer className="notification" />
      </BrowserRouter>
    </Provider>
  )
}

export { App }