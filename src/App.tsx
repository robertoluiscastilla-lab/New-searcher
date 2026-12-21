import {useState} from 'react'
import {HomePage} from './components/HomePage'
import type {PageState} from './types';

function App() {

    const [pageState, _setPageState] = useState<PageState>("home")

  return (
   <div className="layout-container ">
      {pageState=="home" && <HomePage/>}
    </div>
  );
}

export default App;
