import { useEffect, useState } from 'react';
import { getUser } from './services/githubApi'
import type { GithubUser } from './types/GithubUser';

function App() {

  const [user, setUser] = useState<GithubUser | null>(null);

  async function init() {
    const user = await getUser("octocat");
    
    setUser(user)
    console.log(user);
  }

  useEffect(() => {
    console.log('pagina carregou');
    init();
  }, [])

  if(!user) {
    return <h1>carregando...</h1>
  }

  return (
    <div>
      <img src={user.avatar_url} alt="" />
       <h1>{user.login}</h1>
        <p>Followers: {user.followers}</p>
        <p>Following: {user.following}</p>
        <p>Public_repos: {user.public_repos}</p>
    </div>
  )
}

export default App
