import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './Route.jsx'
import 'react-toastify/dist/ReactToastify.css';
import ThemeContextHolder from './content/ThemeContext.jsx'
import { store } from './redux/store.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeContextHolder >
        <RouterProvider router={router}>
          <App />
        </RouterProvider>
      </ThemeContextHolder>
    </Provider>
  </StrictMode>,
)
