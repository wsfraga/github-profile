import { useEffect } from 'react';
import { getUser } from './services/githubApi'

  async function init() {
    const user = await getUser("octocat");
    console.log(user);
  }
function App() {
  useEffect(() => {
    console.log('pagina carregou');
    init();
  }, [])
  
  return (
    <h1>GitHub Explorer</h1>
  )
}

export default App
