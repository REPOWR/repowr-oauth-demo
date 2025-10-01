import React from 'react';
import { BrowserRouter, Route, Routes } from "react-router";
import { Header, Home, Repowr } from './components';
import { UserProvider } from './context';

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <div className="App">
          <Header />
          <main
            style={{
              paddingTop: '64px',
              width: '100%',
              height: '100vh',
              backgroundColor: '#f5f5f5',
            }}
          >
            <Routes>
              <Route index element={<Home />} />
              <Route path="repowr/authorize" element={<Repowr.Authorize />} />
              <Route path="repowr/callback" element={<Repowr.Callback />} />
            </Routes>
          </main>
        </div>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
