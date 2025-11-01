import ActionType from '../constants/constants';

const INITIAL_STATE = {
  //USER AUTH
  isLoading: false,
  userData: {
    id: '',
    email: '',
    name: '',
  },
    isVisible:false,
  modalHead:"",modalMsg:"",
};

const userLoginReducer = (state = INITIAL_STATE, action:any) => {
  switch (action.type) {
    case ActionType.USER_LOGIN_REQUEST:
      return {
        ...state,
        isLoading: true,
      };
    case ActionType.USER_LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        userData: action.userData,
      };
    case ActionType.USER_LOGIN_FAIL:
      return {
        ...state,
        isLoading: false,
      };
    default:
      return state;
  }
};

const modalReducer = (state = INITIAL_STATE, action:any) => {
  switch (action.type) {
    case ActionType.SHOW_MODAL:
      console.log("SHOW_MODAL",action.heading,"action.heading",action.msg);
      return {
        ...state,
        isVisible: true,
        modalHead:action.heading,
        modalMsg:action.msg,
      };
    case ActionType.HIDE_MODAL:
      console.log("HIDE_MODAL");
      return {
        ...state,
        isVisible: false,
        modalHead:"",
        modalMsg:"",
      };
    default:
      return state;
  }
};
export {
  userLoginReducer,
  modalReducer
};
