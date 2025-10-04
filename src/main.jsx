import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

import { BrowserRouter } from 'react-router-dom'

// import { UserProvider } from './context/DataContext.jsx'
import { AuthProvider } from './context/AuthContext-simple.jsx'
// import { EchoProvider } from './context/EchoNetContext.jsx'
// import { DataProvider } from './context/DataContext.jsx'
import { ConverterProvider } from './context/ConverterContext-simple.jsx'
// import { CidProvider } from './context/CidContext'
// import { DeviceProvider } from './context/DeviceContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ConverterProvider>
            {/* <DataProvider> */}
              {/* <EchoProvider> */}
                {/* <CidProvider> */}
                  {/* <DeviceProvider> */}
                    <App />
                  {/* </DeviceProvider> */}
                {/* </CidProvider> */}
              {/* </EchoProvider> */}
            {/* </DataProvider> */}
          </ConverterProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
