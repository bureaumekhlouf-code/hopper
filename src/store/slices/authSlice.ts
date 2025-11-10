import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = { loading: false, isAuthenticated: false, token: null };

export const checkAuth = createAsyncThunk('auth/check', async () => {
  const token = await AsyncStorage.getItem('token');
  return token;
});

export const login = createAsyncThunk('auth/login', async (payload: {email:string,password:string}) => {
  if (payload.email && payload.password) {
    await AsyncStorage.setItem('token','demo-token');
    return 'demo-token';
  }
  throw new Error('Invalid');
});

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(checkAuth.pending, (s)=> { s.loading = true; });
    builder.addCase(checkAuth.fulfilled, (s, a)=> { s.loading = false; s.token = a.payload; s.isAuthenticated = !!a.payload; });
    builder.addCase(checkAuth.rejected, (s)=> { s.loading = false; });
    builder.addCase(login.pending, (s)=> { s.loading = true; });
    builder.addCase(login.fulfilled, (s, a)=> { s.loading = false; s.token = a.payload; s.isAuthenticated = true; });
    builder.addCase(login.rejected, (s)=> { s.loading = false; });
  }
});

export default slice.reducer;
