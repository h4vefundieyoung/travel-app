import { BrowserRouter } from 'react-router-dom';

import './styles/index.css';

import { AppLayout } from './layout';


function App () {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export { App }