// RTK中slice用于组织Redux相关代码
// 包含reducer和action creators对象
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/store";
import { getUserContactListService, userLoginService } from "@/api/user";

interface UserState {
  privateKey: Record<string, any>;
  publicKey: Record<string, any>;
  username: string;
  id: string;
  token: string;
  role: number;
  avatar: string;
}

const initialState: UserState = {
  id: localStorage.getItem("username") ?? "",
  username: localStorage.getItem("username") ?? "",
  token: localStorage.getItem("token") ?? "",
  role: parseInt(localStorage.getItem("role") || "0") ?? 0,
  avatar: localStorage.getItem("avatar") ?? "",
  privateKey: {},
  publicKey: {},
};

export const userLoginAction = createAsyncThunk(
  "userLogin",
  async (payload: any, extraInfo) => {
    const { username, password } = payload;
    try {
      const res = await userLoginService(username, password);
      return res;
    } catch (err) {
      return Promise.reject(err);
    }
  }
);

export const getUserContactListAction = createAsyncThunk(
  "getUserContactList",
  async (payload: any, extraInfo) => {
    try {
      const res = await getUserContactListService();
      return res;
    } catch (err) {
      return Promise.reject(err);
    }
  }
);
// 创建slice 包含action和reducer
const userSlice = createSlice({
  name: "user",
  initialState,
  //  rtk优化actions描述状态的改变 存放处理数据的逻辑，不能使用异步逻辑
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    createUser: (state, action: PayloadAction<UserState>) =>
      (state = {
        ...action.payload,
        id: action.payload.publicKey.n,
      }),
    sendEncryptedMessageChangeUsername: (
      state,
      action: PayloadAction<{ newUsername: string }>
    ) => {
      state = {
        ...state,
        username: action.payload.newUsername,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(userLoginAction.fulfilled, (state, { payload }) => {
      state.id = payload._id;
      state.username = payload.username;
      state.token = payload.token;
      state.role = payload.role;
      state.avatar = payload.avatarUrl;
      localStorage.setItem("userId", state.id);
      localStorage.setItem("token", state.token);
      localStorage.setItem("username", state.username);
      localStorage.setItem("role", state.role + "");
      localStorage.setItem("avatar", state.avatar);
    });
  },
});

export const { createUser, sendEncryptedMessageChangeUsername } =
  userSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectToken = (state: RootState) => state.user.token;

export default userSlice.reducer;
