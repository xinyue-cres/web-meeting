import { configureStore } from "@reduxjs/toolkit";
import userReducer from "@/store/modules/user";
import messageReducer from "@/store/modules/message";
import settingReducer from "@/store/modules/setting";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

const store = configureStore({
  // 可以接收两种方式创建的reducer
  reducer: {
    // slice
    user: userReducer,
    message: messageReducer,
    setting: settingReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
