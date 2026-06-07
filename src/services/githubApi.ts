export async function getUser(username: string) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    const user = await response.json();

    return user;
  } catch (error){
    console.error(error);
  }
}