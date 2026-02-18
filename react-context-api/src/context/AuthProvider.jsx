import { createContext, useContext, useEffect, useState } from "react";

//create a context
export const AuthContext = createContext();

// provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState();

  //Load user from localStorage on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  //login function
  const login = (userData) => {
    setUser(userData);

    //store in local storage
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);

    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user,login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


//hook

export const useAuth = () => {
    return useContext(AuthContext)
}