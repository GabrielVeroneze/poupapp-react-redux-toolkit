import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from '@/redux/store'
import GlobalStyle from '@/styles/Global.js'
import AppRoutes from '@/routes'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <GlobalStyle />
        <Provider store={store}>
            <PersistGate persistor={persistor}>
                <AppRoutes />
            </PersistGate>
        </Provider>
    </StrictMode>,
)
