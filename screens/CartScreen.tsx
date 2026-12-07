import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { formatPrice } from '../components/DrinkCard';
import { removeFromCart, selectCartItems, selectCartTotal } from '../store';

// Câu 10c & 10d: Màn hình Giỏ hàng
export default function CartScreen() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: '#f8fafc',
        maxWidth: 600,
        width: '100%',
        alignSelf: 'center',
      }}
    >
      <FlatList
        style={{ flex: 1 }}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#fff',
              padding: 12,
              borderRadius: 8,
              marginBottom: 8,
              borderWidth: 1,
              borderColor: '#e2e8f0',
            }}
          >
            <View>
              <Text style={{ fontSize: 15, fontWeight: 'bold' }}>{item.name}</Text>
              <Text style={{ fontSize: 14, color: '#0369a1' }}>
                {formatPrice(item.price)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => dispatch(removeFromCart(item.id))}
              style={{
                backgroundColor: '#fee2e2',
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 6,
              }}
            >
              <Text style={{ color: '#dc2626', fontWeight: '600' }}>Xóa</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 24, color: '#64748b' }}>
            Giỏ hàng trống.
          </Text>
        }
      />

      {/* Câu 10d: Tổng tiền dạng "Tổng: 87.000đ" */}
      <View
        style={{
          borderTopWidth: 1,
          borderColor: '#cbd5e1',
          paddingTop: 12,
          alignItems: 'flex-end',
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#0f172a' }}>
          Tổng: {formatPrice(total)}
        </Text>
      </View>
    </View>
  );
}

