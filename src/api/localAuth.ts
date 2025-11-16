import users from "../data/users.json";

export function localLogin(username: string, password: string) {
  return new Promise((resolve, reject) => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    setTimeout(() => {
      if (user) resolve(user);
      else reject("Username atau password salah");
    }, 600); // delay biar realistis
  });
}
