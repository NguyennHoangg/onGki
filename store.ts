import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Drink } from './components/DrinkCard';

// Câu 9a: Tạo slice cart với state items: Drink[] và 2 reducer addToCart, removeFromCart
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [] as Drink[],
  },
  reducers: {
    addToCart: (state, action: PayloadAction<Drink>) => {
      // Không thêm trùng món đã có trong giỏ
      if (!state.items.some((item) => item.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

// Câu 9a: Tạo store bằng configureStore
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

// Câu 10a: Các selector đọc số món, tổng tiền và danh sách món trong giỏ
export const selectCartCount = (state: RootState) => state.cart.items.length;
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price, 0);
export const selectCartItems = (state: RootState) => state.cart.items;
