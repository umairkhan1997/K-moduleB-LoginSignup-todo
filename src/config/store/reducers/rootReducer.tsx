import { combineReducers } from "redux";
import {
  userLoginReducer,
  modalReducer
} from "./AuthReducer";


const rootReducer = combineReducers({
  userLoginReducer,
  modalReducer
});

export default rootReducer;