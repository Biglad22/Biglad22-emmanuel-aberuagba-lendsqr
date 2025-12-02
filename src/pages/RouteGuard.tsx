import type { PropsWithChildren } from "react";
import { useSelector } from "react-redux";
import { Navigate} from "react-router-dom";
import type { RootState } from "../store/store";


type Props = PropsWithChildren;
// A reusable protected route component
const ProtectedRoute = ({ children }: Props) => {
  const {accessToken} = useSelector((state : RootState)=>state.userSession);

  if (!accessToken) {
    return <Navigate to="/auth/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
