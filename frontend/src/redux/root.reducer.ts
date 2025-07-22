import { combineReducers } from "redux";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/es/storage";

const persistConfig = {
  key: "demo",
  storage,
  whitelist: ["user"],
};

const rootReducer = combineReducers({});

export default persistReducer(persistConfig, rootReducer);
