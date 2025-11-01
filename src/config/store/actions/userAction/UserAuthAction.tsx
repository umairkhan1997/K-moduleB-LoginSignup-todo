import ActionType from "../../constants/constants";
import { baseUrl } from "../../../../utils/utils";
import axios from "axios";
import { Dispatch } from "redux";

// Define the shape of user data
interface UserData {
  id: string;
  email: string;
  name: string;
}

// Define modal action payloads
interface ModalAction {
  type: string;
  heading?: string;
  msg?: string;
  payload?: string;
}

// Define login success action
interface LoginSuccessAction {
  type: string;
  userData: UserData;
}

// Main login action
const UserLoginAction = (email: string, password: string) => {
  return async (dispatch: Dispatch<ModalAction | LoginSuccessAction>) => {
    try {
      dispatch({ type: ActionType.USER_LOGIN_REQUEST });

      if (email.trim().length !== 0 || password.trim().length !== 0) {
        axios
          .post(`${baseUrl}login`, {
            email: email.trim().toLowerCase(),
            password,
          })
          .then(async (success) => {
            const { _id, email, name } = success?.data?.data;
            const userData: UserData = {
              id: _id,
              email: email.toLowerCase(),
              name,
            };

            await localStorage.setItem("userData", JSON.stringify(userData));
            await localStorage.setItem("userId", JSON.stringify(userData.id));

            dispatch({
              type: ActionType.SHOW_MODAL,
              heading: "Success",
              msg: "Successfully Login!",
            });

            setTimeout(() => dispatch({ type: ActionType.HIDE_MODAL }), 3000);

            dispatch({
              type: ActionType.USER_LOGIN_SUCCESS,
              userData,
            });
          })
          .catch((err) => {
            dispatch({
              type: ActionType.SHOW_MODAL,
              heading: "Error",
              msg: err?.response?.data?.msg || "Login failed",
            });

            setTimeout(() => dispatch({ type: ActionType.HIDE_MODAL }), 3000);

            dispatch({ type: ActionType.USER_LOGIN_FAIL });
          });
      } else {
        dispatch({
          type: ActionType.SHOW_MODAL,
          heading: "Error",
          msg: "Invalid Credentials",
        });

        setTimeout(() => dispatch({ type: ActionType.HIDE_MODAL }), 3000);

        dispatch({
          type: ActionType.USER_LOGIN_CRED_INVALID,
          payload: "Invalid Credentials",
        });
      }
    } catch (errs) {
      dispatch({
        type: ActionType.SHOW_MODAL,
        heading: "Error",
        msg: "Invalid Credentials",
      });

      setTimeout(() => dispatch({ type: ActionType.HIDE_MODAL }), 3000);

      dispatch({ type: ActionType.USER_LOGIN_FAIL });
    }
  };
};

// Modal actions
const showModal = (heading: string, msg: string) => {
  return (dispatch: Dispatch<ModalAction>) => {
    dispatch({ type: ActionType.SHOW_MODAL, heading, msg });
  };
};

const hideModal = () => {
  return (dispatch: Dispatch<ModalAction>) => {
    dispatch({ type: ActionType.HIDE_MODAL });
  };
};

export { showModal, hideModal, UserLoginAction };
