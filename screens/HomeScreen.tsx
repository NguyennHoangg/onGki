import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import DrinkCard, { Drink } from '../components/DrinkCard';
import { DRINKS, loadDrinks } from '../data/drinks';
import { selectCartCount } from '../store';

// Màn hình chính (Câu 1 -> Câu 7, Câu 8b, Câu 10b)
export default function HomeScreen({ navigation }: any) {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedName, setSelectedName] = useState(''); // Câu 3c & 8b
  const [isTile, setIsTile] = useState(false); // Câu 5a: tắt = 1 cột, bật = 2 cột
  const [keyword, setKeyword] = useState(''); // Câu 7a: từ khóa tìm kiếm

  // Câu 10a & 10b: Đọc số món trong giỏ bằng useSelector
  const cartCount = useSelector(selectCartCount);

  // Câu 2a: Lấy danh sách đồ uống qua loadDrinks() trong useEffect
  useEffect(() => {
    loadDrinks().then((data) => {
      setDrinks(data);
      setLoading(false);
    });
  }, []);

  // Câu 6a, 6b, 6c: Làm mới danh sách, giữ nguyên chế độ 1 cột / 2 cột (isTile)
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadDrinks().then((data) => {
      setDrinks(data);
      setRefreshing(false);
    });
  }, []);

  // Câu 3c & 8b: Lưu "Đã chọn: <tên đồ uống>" và điều hướng sang Detail kèm id
  const handleSelect = useCallback(
    (id: string) => {
      const found = drinks.find((d) => d.id === id) || DRINKS.find((d) => d.id === id);
      if (found) setSelectedName(found.name);
      navigation.navigate('Detail', { id });
    },
    [drinks, navigation]
  );

  // Câu 7b: Lọc theo tên không phân biệt chữ hoa/thường ngay khi nhập
  const filteredDrinks = drinks.filter((d) =>
    d.name.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  // Câu 5b: Số cột theo Switch Dạng lưới
  const numColumns = isTile ? 2 : 1;

  return (
    // Câu 1b: SafeAreaView và View để bố trí layout
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <View
        style={{
          flex: 1,
          padding: 12,
          maxWidth: 600,
          width: '100%',
          alignSelf: 'center',
        }}
      >
        {/* Câu 1c & 10b: Tiêu đề "Cafe Menu" + nút "Giỏ hàng (N)" */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0f172a' }}>
            Cafe Menu
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={{
              backgroundColor: '#0284c7',
              paddingHorizontal: 12,
              paddingVertical: 7,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>
              Giỏ hàng ({cartCount})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Câu 7a & 7d: TextInput tìm kiếm + nút "Xóa" */}
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
          <TextInput
            placeholder="Tìm đồ uống..."
            value={keyword}
            onChangeText={setKeyword}
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: '#cbd5e1',
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 6,
            }}
          />
          <TouchableOpacity
            onPress={() => setKeyword('')}
            style={{
              backgroundColor: '#e2e8f0',
              justifyContent: 'center',
              paddingHorizontal: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontWeight: '600', color: '#334155' }}>Xóa</Text>
          </TouchableOpacity>
        </View>

        {/* Câu 5a & 6c: Switch "Dạng lưới" (1/2 cột) và nút "Làm mới" cho web */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={{ fontSize: 14, color: '#334155' }}>Dạng lưới</Text>
            <Switch value={isTile} onValueChange={setIsTile} />
          </View>
          <TouchableOpacity
            onPress={handleRefresh}
            style={{
              backgroundColor: '#0f766e',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Làm mới</Text>
          </TouchableOpacity>
        </View>

        {/* Câu 3c & 8b: Dòng "Đã chọn: <tên đồ uống>" giữ nguyên khi quay lại Home */}
        {selectedName !== '' && (
          <Text
            style={{
              marginBottom: 8,
              color: '#0369a1',
              fontWeight: '600',
              backgroundColor: '#e0f2fe',
              padding: 8,
              borderRadius: 6,
            }}
          >
            Đã chọn: {selectedName}
          </Text>
        )}

        {/* Câu 2c: Hiển thị ActivityIndicator khi đang tải dữ liệu */}
        {loading ? (
          <ActivityIndicator size="large" color="#0284c7" style={{ marginTop: 40 }} />
        ) : (
          // Câu 2a, 3, 5b, 5c, 5d, 6a, 7c: FlatList với key theo số cột và columnWrapperStyle
          <FlatList
            style={{ flex: 1 }}
            key={String(numColumns)}
            data={filteredDrinks}
            numColumns={numColumns}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={
              numColumns > 1 ? { justifyContent: 'space-between' } : undefined
            }
            renderItem={({ item }) => (
              <DrinkCard
                drink={item}
                layout={isTile ? 'tile' : 'row'}
                onSelect={handleSelect}
              />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
            ListEmptyComponent={
              <Text style={{ textAlign: 'center', marginTop: 24, color: '#64748b' }}>
                Không tìm thấy đồ uống.
              </Text>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
