import { Route,Routes,BrowserRouter as Router } from 'react-router-dom';
import './App.css';
import CategoryInterface  from './admin/category/categoryinterface';
import BranchInterface from './admin/BRANCH/Branch'
import Displayall from './admin/displayall';
import Displayallbranch from './admin/BRANCH/Displayallbranch';
function App() {
  return (
    <div style={{fontFamily:'Quicksand'}}> 
<Router>
  <Routes>
    <Route element={<CategoryInterface/>} path="/categoryinterface"/>
    <Route element={<BranchInterface/>} path="/Branchinterface"/>
    <Route element={<Displayall/>} path="/Displayallcategory"/>
    <Route element={<Displayallbranch/>} path="/Displayallbranch"/>

  </Routes>
</Router>
    </div>
  );
}

export default App;
