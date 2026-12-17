// npm installs
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

// project imports
import * as Comp from './components/__index';   


/**
 * Root Application Component
 * Configures client-side routing, global layout structure, and toast notifications.
 */
function App() {
  return (
    <>
      {/* Enable client-side routing across the application */}
      <Router>
        <div className="container">
          <Comp.Navbar/>
          <br />

          {/* Route definitions mapping URL paths to page components */}
            <Routes>
                <Route path='/'         element={ <Comp.ExercisesList/>  }/>
                <Route path='/edit/:id' element={ <Comp.EditExercise/>   }/>
                <Route path='/create'   element={ <Comp.CreateExercise/> }/>
                <Route path='/user'     element={ <Comp.CreateUser/>     }/>
            </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
