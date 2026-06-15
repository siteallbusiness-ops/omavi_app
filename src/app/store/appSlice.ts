import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@app/constants';
import { StorageService } from '@services/storage';

interface AppState {
  isOnboardingComplete: boolean;
}

const initialState: AppState = {
  isOnboardingComplete:
    StorageService.getBoolean(STORAGE_KEYS.ONBOARDING_COMPLETE) ?? false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    completeOnboarding: state => {
      state.isOnboardingComplete = true;
      StorageService.setBoolean(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
    },
    setOnboardingComplete: (state, action: PayloadAction<boolean>) => {
      state.isOnboardingComplete = action.payload;
    },
  },
});

export const { completeOnboarding, setOnboardingComplete } = appSlice.actions;
export const appReducer = appSlice.reducer;
export const selectIsOnboardingComplete = (state: { app: AppState }) =>
  state.app.isOnboardingComplete;
