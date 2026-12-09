import { StrictMode } from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux';
import { store } from './store';
import 'antd/dist/antd.css'
import App from './App'

ReactDOM.render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
  document.getElementById('root')
)
