import { Provider } from "react-redux";
import store from "./store/store";
import AppRoutes from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  );
}
