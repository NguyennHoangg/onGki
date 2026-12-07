import { Drink } from '../components/DrinkCard';

// Đề bài: Mảng DRINKS tối thiểu 9 bản ghi (số lẻ để kiểm tra Câu 5d), có isAvailable: false
export const DRINKS: Drink[] = [
  {
    id: '1',
    name: 'Cà phê sữa đá',
    category: 'Cà phê',
    price: 25000,
    rating: 9.2,
    image: 'https://picsum.photos/seed/cafe1/300/300',
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Bạc xỉu',
    category: 'Cà phê',
    price: 29000,
    rating: 8.8,
    image: 'https://picsum.photos/seed/cafe2/300/300',
    isAvailable: true,
  },
  {
    id: '3',
    name: 'Trà đào cam sả',
    category: 'Trà trái cây',
    price: 35000,
    rating: 9.0,
    image: 'https://picsum.photos/seed/cafe3/300/300',
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Matcha đá xay',
    category: 'Đá xay',
    price: 45000,
    rating: 8.5,
    image: 'https://picsum.photos/seed/cafe4/300/300',
    isAvailable: false,
  },
  {
    id: '5',
    name: 'Trà sữa trân châu',
    category: 'Trà sữa',
    price: 38000,
    rating: 8.7,
    image: 'https://picsum.photos/seed/cafe5/300/300',
    isAvailable: true,
  },
  {
    id: '6',
    name: 'Cà phê đen đá',
    category: 'Cà phê',
    price: 22000,
    rating: 8.4,
    image: 'https://picsum.photos/seed/cafe6/300/300',
    isAvailable: true,
  },
  {
    id: '7',
    name: 'Nước ép cam',
    category: 'Nước ép',
    price: 32000,
    rating: 8.1,
    image: 'https://picsum.photos/seed/cafe7/300/300',
    isAvailable: false,
  },
  {
    id: '8',
    name: 'Sinh tố bơ',
    category: 'Sinh tố',
    price: 42000,
    rating: 8.9,
    image: 'https://picsum.photos/seed/cafe8/300/300',
    isAvailable: true,
  },
  {
    id: '9',
    name: 'Socola nóng',
    category: 'Đặc biệt',
    price: 36000,
    rating: 8.6,
    image: 'https://picsum.photos/seed/cafe9/300/300',
    isAvailable: true,
  },
];

// Câu 2: Hàm loadDrinks() trả về Promise chứa mảng DRINKS sau 800ms
export const loadDrinks = (): Promise<Drink[]> =>
  new Promise((resolve) => {
    setTimeout(() => resolve([...DRINKS]), 800);
  });
