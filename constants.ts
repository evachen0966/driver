import { Order, OrderType, OrderStatus, WalletStats, HistoryOrder } from './types';

// Helper to create routes easily
const createRoute = (time: string, loc: string, area: string) => ({ time, location: loc, area });

// --- 20 MOCK ORDERS ---
export const MOCK_ORDERS: Order[] = [
  // 1. Combo High Value
  {
    id: 'ord-001',
    type: OrderType.COMBO,
    status: OrderStatus.AVAILABLE,
    netPrice: 1800,
    grossPrice: 2100,
    subsidy: 100,
    tags: ['來回組合', '省空車'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: ['舉牌接機'],
    routes: [
      createRoute('09:00', '大安區信義路四段', '台北'),
      createRoute('10:00', '桃園機場第二航廈', '桃機'),
      createRoute('11:30', '桃園機場第二航廈', '桃機'),
      createRoute('12:30', '中山區南京東路', '台北')
    ]
  },
  // 2. Urgent
  {
    id: 'ord-002',
    type: OrderType.URGENT,
    status: OrderStatus.AVAILABLE,
    netPrice: 850,
    grossPrice: 1200,
    bonus: 50,
    tags: ['銀行派車', '急單'],
    timeLeft: '2小時',
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('14:00', '桃園機場第一航廈', '桃機'),
      createRoute('15:10', '板橋車站', '新北')
    ]
  },
  // 3. Standard
  {
    id: 'ord-003',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1100,
    grossPrice: 1400,
    tags: ['預約單'],
    passengerCount: 4,
    luggageCount: 3,
    requirements: ['兒童座椅'],
    routes: [
      createRoute('明天 06:00', '內湖科學園區', '台北'),
      createRoute('明天 07:15', '桃園機場第一航廈', '桃機')
    ]
  },
  // 4. Standard
  {
    id: 'ord-004',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 900,
    grossPrice: 1100,
    tags: ['預約單'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('明天 08:30', '中正區重慶南路', '台北'),
      createRoute('明天 09:30', '桃園機場第二航廈', '桃機')
    ]
  },
  // 5. Urgent
  {
    id: 'ord-005',
    type: OrderType.URGENT,
    status: OrderStatus.AVAILABLE,
    netPrice: 1500,
    grossPrice: 1800,
    bonus: 200,
    tags: ['急單', 'VIP'],
    timeLeft: '45分鐘',
    passengerCount: 1,
    luggageCount: 1,
    requirements: ['高級車款'],
    routes: [
      createRoute('16:00', '信義區 W Hotel', '台北'),
      createRoute('17:00', '桃園機場寰宇商務中心', '桃機')
    ]
  },
  // 6. Combo
  {
    id: 'ord-006',
    type: OrderType.COMBO,
    status: OrderStatus.AVAILABLE,
    netPrice: 2200,
    grossPrice: 2600,
    tags: ['來回組合'],
    passengerCount: 3,
    luggageCount: 4,
    requirements: ['休旅車'],
    routes: [
      createRoute('10:00', '新莊副都心', '新北'),
      createRoute('11:00', '桃園機場第一航廈', '桃機'),
      createRoute('13:00', '桃園機場第一航廈', '桃機'),
      createRoute('14:00', '三重區重新路', '新北')
    ]
  },
  // 7. Standard
  {
    id: 'ord-007',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1000,
    grossPrice: 1300,
    tags: ['送機'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('後天 05:00', '松山區民生東路', '台北'),
      createRoute('後天 06:00', '桃園機場第二航廈', '桃機')
    ]
  },
  // 8. Standard (From Airport)
  {
    id: 'ord-008',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1200,
    grossPrice: 1500,
    tags: ['接機'],
    passengerCount: 4,
    luggageCount: 4,
    requirements: ['舉牌'],
    routes: [
      createRoute('20:00', '桃園機場第二航廈', '桃機'),
      createRoute('21:15', '南港展覽館', '台北')
    ]
  },
  // 9. Urgent
  {
    id: 'ord-009',
    type: OrderType.URGENT,
    status: OrderStatus.AVAILABLE,
    netPrice: 950,
    grossPrice: 1200,
    tags: ['急單'],
    timeLeft: '3小時',
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('18:00', '林口長庚', '新北'),
      createRoute('18:40', '桃園機場第一航廈', '桃機')
    ]
  },
  // 10. Standard
  {
    id: 'ord-010',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 800,
    grossPrice: 1000,
    tags: ['送機'],
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('明天 12:00', '蘆洲區三民路', '新北'),
      createRoute('明天 13:00', '桃園機場第二航廈', '桃機')
    ]
  },
  // 11. Combo
  {
    id: 'ord-011',
    type: OrderType.COMBO,
    status: OrderStatus.AVAILABLE,
    netPrice: 1900,
    grossPrice: 2200,
    tags: ['來回組合'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('07:00', '永和區中正路', '新北'),
      createRoute('08:00', '桃園機場第一航廈', '桃機'),
      createRoute('10:00', '桃園機場第一航廈', '桃機'),
      createRoute('11:00', '中和區景平路', '新北')
    ]
  },
  // 12. Standard
  {
    id: 'ord-012',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1050,
    grossPrice: 1350,
    tags: ['預約'],
    passengerCount: 3,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('明天 15:30', '大直美麗華', '台北'),
      createRoute('明天 16:30', '桃園機場第二航廈', '桃機')
    ]
  },
  // 13. Standard
  {
    id: 'ord-013',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1150,
    grossPrice: 1450,
    tags: ['接機'],
    passengerCount: 2,
    luggageCount: 3,
    requirements: ['寵物友善'],
    routes: [
      createRoute('22:00', '桃園機場第一航廈', '桃機'),
      createRoute('23:00', '天母棒球場', '台北')
    ]
  },
  // 14. Urgent
  {
    id: 'ord-014',
    type: OrderType.URGENT,
    status: OrderStatus.AVAILABLE,
    netPrice: 1300,
    grossPrice: 1600,
    tags: ['夜間加成'],
    timeLeft: '1小時',
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('01:00', '信義區夜店', '台北'),
      createRoute('01:50', '桃園機場第二航廈', '桃機')
    ]
  },
  // 15. Standard
  {
    id: 'ord-015',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 850,
    grossPrice: 1100,
    tags: ['送機'],
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('明天 10:00', '土城區公所', '新北'),
      createRoute('明天 11:00', '桃園機場第一航廈', '桃機')
    ]
  },
  // 16. Combo
  {
    id: 'ord-016',
    type: OrderType.COMBO,
    status: OrderStatus.AVAILABLE,
    netPrice: 2000,
    grossPrice: 2400,
    tags: ['來回組合'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('13:00', '汐止科學園區', '新北'),
      createRoute('14:00', '桃園機場第二航廈', '桃機'),
      createRoute('16:00', '桃園機場第二航廈', '桃機'),
      createRoute('17:00', '南港軟體園區', '台北')
    ]
  },
  // 17. Standard
  {
    id: 'ord-017',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 950,
    grossPrice: 1250,
    tags: ['送機'],
    passengerCount: 2,
    luggageCount: 2,
    requirements: [],
    routes: [
      createRoute('後天 09:00', '淡水捷運站', '新北'),
      createRoute('後天 10:15', '桃園機場第一航廈', '桃機')
    ]
  },
  // 18. Urgent
  {
    id: 'ord-018',
    type: OrderType.URGENT,
    status: OrderStatus.AVAILABLE,
    netPrice: 1100,
    grossPrice: 1400,
    tags: ['急單'],
    timeLeft: '40分鐘',
    passengerCount: 1,
    luggageCount: 1,
    requirements: [],
    routes: [
      createRoute('11:00', '新店區公所', '新北'),
      createRoute('11:50', '桃園機場第二航廈', '桃機')
    ]
  },
  // 19. Standard
  {
    id: 'ord-019',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1000,
    grossPrice: 1300,
    tags: ['接機'],
    passengerCount: 3,
    luggageCount: 3,
    requirements: [],
    routes: [
      createRoute('15:00', '桃園機場第一航廈', '桃機'),
      createRoute('16:00', '萬華區西門町', '台北')
    ]
  },
  // 20. Standard
  {
    id: 'ord-020',
    type: OrderType.STANDARD,
    status: OrderStatus.AVAILABLE,
    netPrice: 1250,
    grossPrice: 1550,
    tags: ['送機'],
    passengerCount: 4,
    luggageCount: 4,
    requirements: ['休旅車'],
    routes: [
      createRoute('明天 07:30', '北投區溫泉路', '台北'),
      createRoute('明天 08:40', '桃園機場第二航廈', '桃機')
    ]
  }
];

// --- MOCK HISTORY DATA ---
export const MOCK_HISTORY_ORDERS: HistoryOrder[] = [
  // Pending (Unsettled)
  { 
    id: 'ORD-6602', 
    date: '12/16', 
    time: '13:45', 
    startLocation: '桃園機場 T1', 
    endLocation: '新竹喜來登', 
    netPrice: 2500, 
    agencyName: '陳小春', // Using names from image as agency contacts
    agencyPhone: '0912345678', 
    isSettled: false, 
    agencyConfirmed: false 
  },
  { 
    id: 'ORD-6601', 
    date: '12/16', 
    time: '10:00', 
    startLocation: '桃園機場 T2', 
    endLocation: '台北大安區', 
    netPrice: 1000, 
    agencyName: '李志豪', 
    agencyPhone: '0922333444', 
    isSettled: false, 
    agencyConfirmed: true 
  },
  { 
    id: 'ORD-6599', 
    date: '12/15', 
    time: '23:15', 
    startLocation: '信義區 W Hotel', 
    endLocation: '桃園機場 T1', 
    netPrice: 1500, 
    agencyName: 'Uber艦隊', 
    agencyPhone: '0955666777', 
    isSettled: false, 
    agencyConfirmed: true 
  },
  
  // Settled
  { 
    id: 'ORD-6580', 
    date: '12/15', 
    time: '08:00', 
    startLocation: '新莊副都心', 
    endLocation: '桃園機場 T2', 
    netPrice: 900, 
    agencyName: '大都會車隊', 
    agencyPhone: '0912345678', 
    isSettled: true, 
    agencyConfirmed: true 
  },
  { 
    id: 'ORD-6575', 
    date: '12/14', 
    time: '16:45', 
    startLocation: '桃園機場 T2', 
    endLocation: '台北中山區', 
    netPrice: 1100, 
    agencyName: '皇冠車隊', 
    agencyPhone: '0988777666', 
    isSettled: true, 
    agencyConfirmed: true 
  }
];

export const MOCK_STATS: WalletStats = {
  todayTrips: 3,
  todayNet: 2850,
  emptyRate: 15,
  totalAccumulated: 42600, // Renamed from balance
};