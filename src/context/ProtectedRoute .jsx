import { useAuth } from "./AuthContext";
import { useEffect, useState } from "react";
import Login from "../components/Login";
import Signup from "../components/Signup";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const navigate = useNavigate();
  const { isAuthenticated, studentProfile} = useAuth();
  const [showModal, setShowModal] = useState(!isAuthenticated);
const [signupModal, setSignupModal] = useState(false);


  if (!isAuthenticated) {
    return (
        <>
     {showModal && <Login
        onClose={() => {setShowModal(false);navigate("/")}}
        onLogin={() => setShowModal(false)}
        onSwitchToSignup = {()=> {
            setSignupModal(!signupModal)
            setShowModal(false)
        }}
      />
     }
     {
        signupModal && <Signup
        onClose={() => {setSignupModal(false)
            if(!isAuthenticated){
                setShowModal(true);
            }
        }
        }
        onOpenLogin={() => {
                setSignupModal(false);
                setShowModal(true);
              }}
        />
     }
     </>
    );
  }

  return children;
};

export default ProtectedRoute;
