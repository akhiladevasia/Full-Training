import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // The Provider broadcasts the store to every component inside <App />
  <Provider store={store}>
    <App />
  </Provider>
);