import { all } from "redux-saga/effects";

import categorySaga from "./categorySaga";
import authSaga from "./authSaga";

export default function* rootSaga() {
  yield all([authSaga()]);
}
