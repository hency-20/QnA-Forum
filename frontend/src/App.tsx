  import Router from './Router';
   import { Providers } from './redux/Provider';
   import { ToastContainer } from "react-toastify";
  function App() {
    return (
      <>
      
        <Providers>
          <ToastContainer />
        <Router />
      </Providers>
      </>
    );
  }

  export default App;
