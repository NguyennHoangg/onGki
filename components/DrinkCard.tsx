import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Câu 3a: Khai báo kiểu Drink và DrinkCardProps
export interface Drink {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  isAvailable: boolean;
}

export interface DrinkCardProps {
  drink: Drink;
  layout?: 'row' | 'tile';
  onSelect: (id: string) => void;
}

// Hàm định dạng tiền VNĐ (vd: 25.000đ) dùng chung cho Câu 3b và Câu 10d
export const formatPrice = (price: number) =>
  `${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`;

// Câu 3 & Câu 4: 1 component duy nhất, thay đổi bố cục theo prop layout ('row' | 'tile')
const DrinkCard = ({ drink, layout = 'row', onSelect }: DrinkCardProps) => {
  const isTile = layout === 'tile';

  return (
    // Câu 3c & Câu 4c: Bọc TouchableOpacity, kết hợp StyleSheet.create theo mảng
    <TouchableOpacity
      onPress={() => onSelect(drink.id)}
      style={[styles.card, isTile && styles.cardTile]}
    >
      {/* Câu 3b, 4a, 4b: Ảnh 72x72 (row) hoặc full ngang aspectRatio 1 (tile) */}
      <Image
        source={{ uri: drink.image }}
        style={[styles.image, isTile ? styles.imageTile : styles.imageRow]}
      />

      {/* Câu 2b, 3b, 4a, 4b: Tên (1 dòng ở tile), ẩn danh mục khi tile, giá, trạng thái */}
      <View style={[styles.info, isTile ? styles.infoTile : styles.infoRow]}>
        <Text style={styles.name} numberOfLines={isTile ? 1 : undefined}>
          {drink.name}
        </Text>
        {!isTile && <Text style={styles.category}>{drink.category}</Text>}
        <Text style={styles.price}>{formatPrice(drink.price)}</Text>
        <Text style={styles.status}>
          {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
        </Text>
      </View>

      {/* Câu 3b & Câu 4b: Điểm đánh giá "☆ 8.5", đè góc ảnh (position: 'absolute') khi tile */}
      <Text style={[styles.rating, isTile && styles.ratingTile]}>
        ☆ {drink.rating.toFixed(1)}
      </Text>
    </TouchableOpacity>
  );
};

// Câu 4c: Định nghĩa style bằng StyleSheet.create
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // Câu 4a: bố cục ngang cho layout="row"
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    position: 'relative',
  },
  cardTile: {
    flexDirection: 'column', // Câu 4b: bố cục dọc cho layout="tile"
    alignItems: 'stretch',
    padding: 0,
    overflow: 'hidden',
    width: '48.5%', // Câu 5d: 2 cột đều nhau, item lẻ cuối không bị kéo giãn
  },
  image: {
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  imageRow: {
    width: 72, // Câu 4a: ảnh 72x72 bên trái
    height: 72,
  },
  imageTile: {
    width: '100%', // Câu 4b: ảnh chiếm hết bề ngang thẻ
    aspectRatio: 1,
    borderRadius: 0,
  },
  info: {
    gap: 2,
  },
  infoRow: {
    flex: 1,
    marginLeft: 10,
  },
  infoTile: {
    padding: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  category: {
    fontSize: 13,
    color: '#64748b',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0369a1',
  },
  status: {
    fontSize: 12,
    color: '#334155',
  },
  rating: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#d97706',
  },
  ratingTile: {
    position: 'absolute', // Câu 4b: nhãn ☆ đè lên góc ảnh
    top: 6,
    right: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    color: '#fff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 12,
  },
});

// Câu 3d: Export qua React.memo để tránh render lại không cần thiết
export default React.memo(DrinkCard);
