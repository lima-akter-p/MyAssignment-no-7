import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import { ToastContainer } from "react-toastify";
import Footer from "./components/Footer/Footer";

const dataPromise = fetch("./tickets.json").then((res) => res.json());

function App() {
  const [allTickets, setAllTickets] = useState([]);
  const [inProgress,setInProgress] = useState([])
  const [resolved,setResolved] = useState([])

  return (
    <>
      <ToastContainer/>
      <Header />
      <Banner inProgress={inProgress} resolved={resolved} />
      <Suspense
        fallback={
          <div className="mt-20 flex items-center justify-center">
            Loading <span className="loading loading-spinner loading-xl"></span>
          </div>
        }
      >
        <Main
          allTickets={allTickets}
          setAllTickets={setAllTickets}
          dataPromise={dataPromise}
          inProgress={inProgress} 
          setInProgress={setInProgress}
          resolved={resolved}
          setResolved={setResolved}
        />
      </Suspense>
      <Footer/>
    </>
  );
}

export default App;
