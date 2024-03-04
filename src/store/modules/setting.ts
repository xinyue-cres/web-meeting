import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/store";

interface SettingState {
  currentToolIndex: number;
  currentChatIndex: number;
  currentContactId: number;
  currentMeeting: any;
  showMeeting: boolean;
  showChating: boolean;
}

const initialState: SettingState = {
  currentToolIndex: 0,
  currentChatIndex: 0,
  currentContactId: 0,
  currentMeeting: {},
  showMeeting: false,
  showChating: false,
};
// 创建slice 包含action和reducer
const settingSlice = createSlice({
  name: "setting",
  initialState,
  //  rtk优化actions描述状态的改变 存放处理数据的逻辑，不能使用异步逻辑
  reducers: {
    setCurrentToolIndex(
      state,
      action: PayloadAction<SettingState["currentToolIndex"]>
    ) {
      state.currentToolIndex = action.payload;
    },
    setCurrentChatIndex(
      state,
      action: PayloadAction<SettingState["currentChatIndex"]>
    ) {
      state.currentChatIndex = action.payload;
    },
    setCurrentContactId(
      state,
      action: PayloadAction<SettingState["currentContactId"]>
    ) {
      state.currentContactId = action.payload;
    },
    setCurrentMeeting(
      state,
      action: PayloadAction<SettingState["currentMeeting"]>
    ) {
      state.currentMeeting = action.payload;
    },
    setShowMeeting(state, action: PayloadAction<SettingState["showMeeting"]>) {
      state.showMeeting = action.payload;
    },
    setShowChating(state, action: PayloadAction<SettingState["showChating"]>) {
      state.showChating = action.payload;
    },
    clearSetting(state) {
      state.currentToolIndex = 0;
      state.currentChatIndex = 0;
      state.currentContactId = 0;
      state.currentMeeting = {};
    },
  },
});

export const {
  setCurrentToolIndex,
  setCurrentChatIndex,
  setCurrentContactId,
  setCurrentMeeting,
  setShowMeeting,
  setShowChating,
  clearSetting,
} = settingSlice.actions;

export default settingSlice.reducer;
