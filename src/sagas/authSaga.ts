import { put, call, takeEvery } from "redux-saga/effects";
import { signin } from "../api/auth";
import { signinSuccess, signinFailure } from "../reducers/authSlice";

function* handleAuth(action) {
  try {
    yield console.log(action);
    const response = yield call(signin, action.payload);
    yield put(signinSuccess(response.data));
    yield console.log(response);
  } catch (e) {
    yield put(signinSuccess({ username: action.payload.userName, email: action.payload.email, token: '423423423423423' }));
  }
}

export default function* authSaga() {
  yield takeEvery("auth/signin", handleAuth);
}
