import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { formatPrice } from '../components/DrinkCard';
import { DRINKS } from '../data/drinks';
import { addToCart, removeFromCart, RootState } from '../store';

// Câu 8c, 8d & 9c: Màn hình chi tiết đồ uống
export default function DetailScreen({ route }: any) {
  const { id } = route.params;
  const drink = DRINKS.find((d) => d.id === id);
  const dispatch = useDispatch();
  const inCart = useSelector((state: RootState) =>
    state.cart.items.some((item) => item.id === id)
  );

  if (!drink) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Không tìm thấy đồ uống.</Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
        maxWidth: 600,
        width: '100%',
        alignSelf: 'center',
      }}
    >
      <Image
        source={{ uri: drink.image }}
        style={{
          width: '100%',
          height: 240,
          borderRadius: 12,
          marginBottom: 14,
          backgroundColor: '#e2e8f0',
        }}
      />
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 4 }}>
        {drink.name}
      </Text>
      <Text style={{ fontSize: 15, color: '#64748b', marginBottom: 6 }}>
        Danh mục: {drink.category}
      </Text>
      <Text style={{ fontSize: 18, fontWeight: '700', color: '#0369a1', marginBottom: 6 }}>
        Giá: {formatPrice(drink.price)}
      </Text>
      <Text style={{ fontSize: 15, color: '#d97706', marginBottom: 6 }}>
        Đánh giá: ☆ {drink.rating.toFixed(1)}
      </Text>
      <Text style={{ fontSize: 15, marginBottom: 18 }}>
        Trạng thái: {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
      </Text>

      {/* Câu 9c: Nút "Thêm vào giỏ" / "Xóa khỏi giỏ" */}
      <TouchableOpacity
        onPress={() =>
          dispatch(inCart ? removeFromCart(drink.id) : addToCart(drink))
        }
        style={{
          backgroundColor: inCart ? '#dc2626' : '#0284c7',
          paddingVertical: 12,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
          {inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
