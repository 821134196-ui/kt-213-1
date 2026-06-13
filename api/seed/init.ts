import bcrypt from 'bcryptjs';
import { getDb, generateId, initDb } from '../repositories/db.js';

interface SeedUser {
  phone: string;
  name: string;
  password: string;
  role: 'customer' | 'tailor' | 'factory' | 'admin';
}

interface SeedFabric {
  name: string;
  code: string;
  composition: string;
  season: string[];
  weight: number;
  width: number;
  pricePerMeter: number;
  stockMeter: number;
  colorSwatches: Array<{ name: string; hex: string }>;
  thumbnail: string;
  description: string;
  suitableStyles: string[];
  careInstructions: string[];
  physicalParams: {
    shrinkage: number;
    pilling: string;
    breathability: string;
  };
}

const users: SeedUser[] = [
  { phone: 'admin', name: '管理员', password: '123456', role: 'admin' },
  { phone: 'customer1', name: '张三', password: '123456', role: 'customer' },
  { phone: 'tailor1', name: '李师傅', password: '123456', role: 'tailor' },
  { phone: 'factory1', name: '王工人', password: '123456', role: 'factory' },
];

const fabrics: SeedFabric[] = [
  {
    name: '高档羊毛西装面料',
    code: 'WOO-001',
    composition: '100% 澳洲美利奴羊毛',
    season: ['春秋', '冬季'],
    weight: 280,
    width: 150,
    pricePerMeter: 680,
    stockMeter: 500,
    colorSwatches: [
      { name: '藏青', hex: '#0D3B66' },
      { name: '深灰', hex: '#4A4A4A' },
      { name: '黑色', hex: '#1A1A1A' },
      { name: '炭灰', hex: '#36454F' },
      { name: '藏蓝', hex: '#1E3A5F' },
    ],
    thumbnail: '',
    description: '精选澳洲美利奴羊毛，手感细腻，光泽柔和，悬垂性极佳，适合制作高档商务西装。',
    suitableStyles: ['suit'],
    careInstructions: ['干洗', '不可机洗', '中温熨烫', '悬挂存放'],
    physicalParams: {
      shrinkage: 2,
      pilling: '4-5级',
      breathability: '良好',
    },
  },
  {
    name: '商务衬衫面料',
    code: 'SHI-001',
    composition: '80% 棉 20% 涤纶',
    season: ['四季'],
    weight: 120,
    width: 145,
    pricePerMeter: 180,
    stockMeter: 1000,
    colorSwatches: [
      { name: '白色', hex: '#FFFFFF' },
      { name: '浅蓝色', hex: '#ADD8E6' },
      { name: '粉色', hex: '#FFB6C1' },
      { name: '浅灰', hex: '#D3D3D3' },
      { name: '淡蓝条纹', hex: '#E0F0FF' },
    ],
    thumbnail: '',
    description: '高支棉涤混纺面料，免烫易打理，透气性好，适合日常商务穿着。',
    suitableStyles: ['shirt'],
    careInstructions: ['可机洗', '低温烘干', '中温熨烫', '可漂白'],
    physicalParams: {
      shrinkage: 1,
      pilling: '4级',
      breathability: '优秀',
    },
  },
  {
    name: '休闲亚麻面料',
    code: 'LIN-001',
    composition: '100% 法国亚麻',
    season: ['春季', '夏季'],
    weight: 200,
    width: 140,
    pricePerMeter: 320,
    stockMeter: 300,
    colorSwatches: [
      { name: '原色亚麻', hex: '#F5F5DC' },
      { name: '卡其', hex: '#C3B091' },
      { name: '浅蓝', hex: '#B0E0E6' },
      { name: '军绿', hex: '#556B2F' },
      { name: '米色', hex: '#F5DEB3' },
    ],
    thumbnail: '',
    description: '法国进口亚麻，天然透气，吸湿排汗，带有自然褶皱肌理，休闲时尚。',
    suitableStyles: ['shirt', 'suit'],
    careInstructions: ['轻柔机洗', '不可拧干', '低温熨烫', '平铺晾干'],
    physicalParams: {
      shrinkage: 3,
      pilling: '3级',
      breathability: '极佳',
    },
  },
  {
    name: '羊绒混纺面料',
    code: 'CAS-001',
    composition: '70% 羊毛 30% 羊绒',
    season: ['冬季'],
    weight: 380,
    width: 150,
    pricePerMeter: 1280,
    stockMeter: 150,
    colorSwatches: [
      { name: '驼色', hex: '#C19A6B' },
      { name: '酒红', hex: '#722F37' },
      { name: '深灰', hex: '#4A4A4A' },
      { name: '藏青', hex: '#0D3B66' },
      { name: '黑色', hex: '#1A1A1A' },
    ],
    thumbnail: '',
    description: '羊绒羊毛混纺，手感柔软滑糯，保暖性极佳，是冬季高端定制的首选面料。',
    suitableStyles: ['suit'],
    careInstructions: ['专业干洗', '不可机洗', '低温蒸汽熨烫', '平放收藏'],
    physicalParams: {
      shrinkage: 2,
      pilling: '4-5级',
      breathability: '一般',
    },
  },
  {
    name: '真丝面料',
    code: 'SIL-001',
    composition: '100% 桑蚕丝',
    season: ['夏季'],
    weight: 100,
    width: 114,
    pricePerMeter: 580,
    stockMeter: 200,
    colorSwatches: [
      { name: '香槟色', hex: '#F7E7CE' },
      { name: '宝蓝', hex: '#0F4D92' },
      { name: '酒红', hex: '#722F37' },
      { name: '黑色', hex: '#1A1A1A' },
      { name: '翠绿', hex: '#00A86B' },
    ],
    thumbnail: '',
    description: '100%桑蚕丝，光泽华丽，手感丝滑，穿着轻盈飘逸，适合高端礼服和衬衫。',
    suitableStyles: ['shirt'],
    careInstructions: ['专业干洗', '不可机洗', '低温垫布熨烫', '悬挂存放'],
    physicalParams: {
      shrinkage: 5,
      pilling: '5级',
      breathability: '优秀',
    },
  },
];

function seedUsers(): void {
  const db = getDb();

  for (const user of users) {
    const existing = db.prepare('SELECT id FROM users WHERE phone = ?').get(user.phone);
    if (existing) {
      console.log(`用户 ${user.phone} 已存在，跳过`);
      continue;
    }

    const id = generateId('usr');
    const passwordHash = bcrypt.hashSync(user.password, 10);

    const stmt = db.prepare(`
      INSERT INTO users (id, phone, name, password_hash, role)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(id, user.phone, user.name, passwordHash, user.role);
    console.log(`创建用户: ${user.phone} (${user.name})`);
  }
}

function seedFabrics(): void {
  const db = getDb();

  for (const fabric of fabrics) {
    const existing = db.prepare('SELECT id FROM fabrics WHERE code = ?').get(fabric.code);
    if (existing) {
      console.log(`面料 ${fabric.code} 已存在，跳过`);
      continue;
    }

    const id = generateId('fab');
    const seasonJson = JSON.stringify(fabric.season);
    const colorSwatchesJson = JSON.stringify(fabric.colorSwatches);
    const suitableStylesJson = JSON.stringify(fabric.suitableStyles);
    const careInstructionsJson = JSON.stringify(fabric.careInstructions);
    const physicalParamsJson = JSON.stringify(fabric.physicalParams);

    const stmt = db.prepare(`
      INSERT INTO fabrics (
        id, name, code, composition, season, weight, width,
        price_per_meter, stock_meter, color_swatches, thumbnail,
        description, suitable_styles, care_instructions, physical_params, in_stock
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      id,
      fabric.name,
      fabric.code,
      fabric.composition,
      seasonJson,
      fabric.weight,
      fabric.width,
      fabric.pricePerMeter,
      fabric.stockMeter,
      colorSwatchesJson,
      fabric.thumbnail,
      fabric.description,
      suitableStylesJson,
      careInstructionsJson,
      physicalParamsJson,
      1
    );
    console.log(`创建面料: ${fabric.code} (${fabric.name})`);
  }
}

function seedSampleOrders(): void {
  const db = getDb();

  const customer = db.prepare("SELECT id, name FROM users WHERE phone = 'customer1'").get() as { id: string; name: string } | undefined;
  const fabric = db.prepare("SELECT id, name FROM fabrics WHERE code = 'WOO-001'").get() as { id: string; name: string } | undefined;

  if (!customer || !fabric) {
    console.log('缺少用户或面料数据，跳过创建示例订单');
    return;
  }

  const existingOrder = db.prepare("SELECT id FROM orders WHERE order_no = 'ORD-2024-001'").get();
  if (existingOrder) {
    console.log('示例订单已存在，跳过');
    return;
  }

  const orderId = generateId('ord');
  const orderNo = 'ORD-2024-001';

  const styleConfig = {
    collarType: '平驳领',
    sleeveType: '长袖',
    placketType: '单排两粒扣',
    pocketType: '双嵌线袋',
    buttonType: '牛角扣',
    liningType: '宾霸里布',
    vestType: '无',
    pantType: '西裤',
  };

  const shippingAddress = {
    name: '张三',
    phone: '13800138000',
    province: '浙江省',
    city: '杭州市',
    district: '西湖区',
    detail: '文三路 123 号',
  };

  const stmt = db.prepare(`
    INSERT INTO orders (
      id, order_no, customer_id, customer_name, style_type, style_config,
      fabric_id, fabric_name, measurement_method, status, total_amount,
      shipping_address
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    orderId,
    orderNo,
    customer.id,
    customer.name,
    'suit',
    JSON.stringify(styleConfig),
    fabric.id,
    fabric.name,
    'in_store',
    'pending',
    5800,
    JSON.stringify(shippingAddress)
  );
  console.log(`创建示例订单: ${orderNo}`);

  const tailor = db.prepare("SELECT id FROM users WHERE phone = 'tailor1'").get() as { id: string } | undefined;
  if (tailor) {
    const measurementId = generateId('msr');
    const measurementData = {
      neckCircumference: 38,
      shoulderWidth: 44,
      chestCircumference: 96,
      bellyCircumference: 88,
      waistCircumference: 82,
      backLength: 54,
      frontLength: 56,
      armLength: 58,
      upperArmCircumference: 30,
      wristCircumference: 17,
      bicepsCircumference: 32,
      elbowCircumference: 26,
      shoulderSlope: 22,
      acrossBack: 36,
      acrossFront: 35,
      armholeDepth: 22,
      armholeCircumference: 52,
      collarStandHeight: 3.5,
      collarSpread: 7,
      hipCircumference: 94,
      thighCircumference: 58,
      kneeCircumference: 40,
      calfCircumference: 36,
      ankleCircumference: 24,
      outseamLength: 102,
      inseamLength: 78,
      riseLength: 26,
      shirtLength: 78,
      cuffCircumference: 22,
      jacketLength: 72,
      lapelWidth: 8,
      ventStyle: '双开衩',
      shoulderType: 'normal',
      chestType: 'normal',
      backType: 'normal',
      bellyType: 'normal',
      postureType: 'normal',
    };

    const msrStmt = db.prepare(`
      INSERT INTO measurements (id, order_id, customer_id, tailor_id, data, special_notes, photos)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    msrStmt.run(
      measurementId,
      orderId,
      customer.id,
      tailor.id,
      JSON.stringify(measurementData),
      '顾客体型标准，无特殊要求',
      JSON.stringify([])
    );
    console.log(`创建量体数据: ${measurementId}`);

    const updateStmt = db.prepare('UPDATE orders SET measurement_id = ? WHERE id = ?');
    updateStmt.run(measurementId, orderId);
  }
}

export function runSeed(): void {
  console.log('开始初始化种子数据...');
  initDb();
  seedUsers();
  seedFabrics();
  seedSampleOrders();
  console.log('种子数据初始化完成');
}
