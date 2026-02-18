import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import User from "./User";
function App() {

  const queryClinet =  new QueryClient();

  return (
    <>
    <QueryClientProvider client={queryClinet}>
      <User />
      
    </QueryClientProvider>
    </>
  )
}

export default App
