## 1. 架构设计

```mermaid
graph TB
    subgraph "前端 - React + Tailwind"
        CUI["客户下单端 /customer"]
        TUI["量体师端 /tailor"]
        FUI["工厂工单端 /factory"]
    end

    subgraph "后端 - Express + TypeScript"
        GW["API 网关 / 路由层"]
        subgraph "业务模块"
            MOD1["量体数据模块 measurement"]
            MOD2["版型引擎模块 pattern"]
            MOD3["生产工单模块 workorder"]
            MOD4["面料库存模块 fabric"]
            MOD5["交付售后模块 delivery"]
            MOD6["订单模块 order"]
            MOD7["用户模块 user"]
        end
    end

    subgraph "数据层"
        DB["SQLite (better-sqlite3)"]
    end

    CUI --> GW
    TUI --> GW
    FUI --> GW
    GW --> MOD1
    GW --> MOD2
    GW --> MOD3
    GW --> MOD4
    GW --> MOD5
    GW --> MOD6
    GW --> MOD7
    MOD1 --> DB
    MOD2 --> DB
    MOD3 --> DB
    MOD4 --> DB
    MOD5 --> DB
    MOD6 --> DB
    MOD7 --> DB
```

---

## 2. 技术说明

- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **状态管理**：Zustand
- **路由**：react-router-dom@6
- **图表**：recharts（尺寸对比折线图）
- **初始化工具**：vite-init（react-express-ts 模板）
- **后端**：Express@4 + TypeScript（ESM）
- **数据库**：SQLite（better-sqlite3）
- **沙箱支付**：模拟支付接口，无真实支付对接

---

## 3. 路由定义

### 3.1 客户下单端

| 路由 | 用途 |
|------|------|
| `/customer` | 客户首页，款式展示 |
| `/customer/style/:id` | 款式详情与配置 |
| `/customer/order/new` | 新建订单 |
| `/customer/order/:id` | 订单详情与进度 |
| `/customer/orders` | 我的订单列表 |
| `/customer/fitting/:id` | 试穿预约 |
| `/customer/aftersale/:id` | 售后申请 |

### 3.2 量体师端

| 路由 | 用途 |
|------|------|
| `/tailor` | 量体师任务概览 |
| `/tailor/measurement/:orderId` | 量体数据录入 |
| `/tailor/history/:customerId` | 历史尺寸对比 |
| `/tailor/pattern/:id` | 版型参数详情 |
| `/tailor/pattern/:id/versions` | 版本对比 |

### 3.3 工厂工单端

| 路由 | 用途 |
|------|------|
| `/factory` | 工单看板 |
| `/factory/workorder/:id` | 工单详情与工序操作 |
| `/factory/fabrics` | 面料库管理 |
| `/factory/fabric/:id` | 面料详情 |
| `/factory/delivery` | 交付管理 |
| `/factory/delivery/:id` | 交付详情 |

---

## 4. API 定义

### 4.1 公共类型

```typescript
interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

type MeasurementMethod = "in_store" | "home_visit" | "self_guide";
type WorkOrderStatus =
  | "pending"
  | "cutting"
  | "sewing"
  | "fitting_pending"
  | "fitting_in_progress"
  | "ironing"
  | "qc"
  | "completed"
  | "shipped"
  | "delivered"
  | "aftersale"
  | "closed";
```

### 4.2 用户模块 API

```typescript
// POST /api/auth/login
interface LoginRequest {
  phone: string;
  password: string;
}
interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    role: "customer" | "tailor" | "factory" | "admin";
  };
}

// POST /api/auth/register
interface RegisterRequest {
  phone: string;
  password: string;
  name: string;
}
```

### 4.3 订单模块 API

```typescript
// GET /api/orders?page=&status=
interface OrderListItem {
  id: string;
  orderNo: string;
  customerId: string;
  customerName: string;
  styleType: "suit" | "shirt";
  styleConfig: StyleConfig;
  fabricId: string;
  fabricName: string;
  measurementMethod: MeasurementMethod;
  status: string;
  totalAmount: number;
  createdAt: string;
}

// POST /api/orders
interface CreateOrderRequest {
  styleType: "suit" | "shirt";
  styleConfig: StyleConfig;
  fabricId: string;
  measurementMethod: MeasurementMethod;
  measurementAppointment?: string;
  shippingAddress: ShippingAddress;
}
interface StyleConfig {
  collarType: string;
  sleeveType: string;
  placketType: string;
  pocketType: string;
  buttonType: string;
  liningType?: string;
  vestType?: string;
  pantType?: string;
}

// GET /api/orders/:id
interface OrderDetail extends OrderListItem {
  workOrderId?: string;
  measurementId?: string;
  patternId?: string;
  fittingAppointment?: FittingAppointment;
  delivery?: DeliveryInfo;
  aftersaleRecords?: AftersaleRecord[];
}

// POST /api/orders/:id/pay (沙箱支付)
interface PayRequest {
  method: "alipay_sandbox" | "wechat_sandbox";
}
interface PayResponse {
  paymentNo: string;
  status: "paid";
  paidAt: string;
}
```

### 4.4 量体数据模块 API

```typescript
// 40+ 尺寸项定义
interface MeasurementData {
  // 上装尺寸
  neckCircumference: number;
  shoulderWidth: number;
  chestCircumference: number;
  bellyCircumference: number;
  waistCircumference: number;
  backLength: number;
  frontLength: number;
  armLength: number;
  upperArmCircumference: number;
  wristCircumference: number;
  bicepsCircumference: number;
  elbowCircumference: number;
  shoulderSlope: number;
  acrossBack: number;
  acrossFront: number;
  armholeDepth: number;
  armholeCircumference: number;
  collarStandHeight: number;
  collarSpread: number;
  // 下装尺寸
  hipCircumference: number;
  thighCircumference: number;
  kneeCircumference: number;
  calfCircumference: number;
  ankleCircumference: number;
  outseamLength: number;
  inseamLength: number;
  riseLength: number;
  // 衬衫特有
  shirtLength: number;
  cuffCircumference: number;
  // 西装特有
  jacketLength: number;
  lapelWidth: number;
  ventStyle: string;
  // 体型特征
  shoulderType: "normal" | "sloping" | "square" | "forward";
  chestType: "normal" | "prominent" | "flat";
  backType: "normal" | "hunched" | "flat";
  bellyType: "normal" | "prominent" | "flat";
  postureType: "normal" | "forward" | "backward";
}

// POST /api/measurements
interface CreateMeasurementRequest {
  orderId: string;
  customerId: string;
  tailorId: string;
  data: MeasurementData;
  specialNotes: string;
  photos?: string[];
}

// GET /api/measurements/:orderId
interface MeasurementRecord {
  id: string;
  orderId: string;
  customerId: string;
  tailorId: string;
  tailorName: string;
  data: MeasurementData;
  specialNotes: string;
  photos: string[];
  createdAt: string;
  updatedAt: string;
}

// GET /api/measurements/history/:customerId
interface MeasurementHistory {
  customerId: string;
  records: {
    id: string;
    createdAt: string;
    data: MeasurementData;
  }[];
  diff: Partial<Record<keyof MeasurementData, { from: number; to: number; change: number }>>;
}
```

### 4.5 版型引擎模块 API

```typescript
// 版型参数（由引擎基于量体数据生成）
interface PatternParams {
  // 基础版型参数
  backWidth: number;
  frontWidth: number;
  armholeWidth: number;
  neckWidth: number;
  shoulderAngle: number;
  dartSize: number;
  dartPosition: string;
  sideSeamAllowance: number;
  shoulderSeamAllowance: number;
  hemAllowance: number;
  // 放码参数
  gradingRules: GradingRule[];
  // 体型修正
  postureCorrection: PostureCorrection;
}

interface GradingRule {
  dimension: string;
  baseValue: number;
  increments: { sizeDiff: number; increment: number }[];
}

interface PostureCorrection {
  shoulderAdjust: number;
  chestAdjust: number;
  backAdjust: number;
  bellyAdjust: number;
  description: string;
}

// 版型版本
interface PatternVersion {
  id: string;
  orderId: string;
  measurementId: string;
  version: number;
  params: PatternParams;
  gradingResult: Record<string, number>;
  status: "draft" | "approved" | "rejected";
  approvedBy?: string;
  createdAt: string;
}

// POST /api/patterns/generate
interface GeneratePatternRequest {
  measurementId: string;
  orderId: string;
  styleType: "suit" | "shirt";
}
interface GeneratePatternResponse {
  patternId: string;
  version: number;
  params: PatternParams;
  gradingResult: Record<string, number>;
}

// POST /api/patterns/:id/approve
// POST /api/patterns/:id/reject
interface PatternReviewRequest {
  reason?: string;
}

// GET /api/patterns/:id/versions
interface PatternVersionList {
  patternId: string;
  versions: PatternVersion[];
}
```

### 4.6 生产工单模块 API

```typescript
// GET /api/workorders?status=&station=
interface WorkOrderListItem {
  id: string;
  orderNo: string;
  styleType: "suit" | "shirt";
  styleConfig: StyleConfig;
  fabricName: string;
  status: WorkOrderStatus;
  currentStation: string;
  priority: "normal" | "urgent" | "overdue";
  dueDate: string;
  createdAt: string;
}

// GET /api/workorders/:id
interface WorkOrderDetail extends WorkOrderListItem {
  patternId: string;
  measurementId: string;
  customerId: string;
  customerName: string;
  timeline: WorkOrderEvent[];
  fittingResult?: FittingResult;
  qcResults: QCResult[];
}

interface WorkOrderEvent {
  station: string;
  status: "started" | "completed" | "failed";
  operator: string;
  timestamp: string;
  notes?: string;
}

// POST /api/workorders/:id/transition
interface TransitionRequest {
  targetStatus: WorkOrderStatus;
  operator: string;
  notes?: string;
  qcResult?: QCResult;
  fittingResult?: FittingResult;
}

interface QCResult {
  passed: boolean;
  items: { name: string; passed: boolean; note?: string }[];
  inspector: string;
  timestamp: string;
}

interface FittingResult {
  passed: boolean;
  modifications: { area: string; description: string }[];
  tailorId: string;
  timestamp: string;
}

// POST /api/workorders/:id/defect
interface DefectReport {
  station: string;
  description: string;
  severity: "minor" | "major" | "critical";
  photos?: string[];
}
```

### 4.7 面料库存模块 API

```typescript
// GET /api/fabrics?season=&composition=&inStock=
interface FabricListItem {
  id: string;
  name: string;
  code: string;
  composition: string;
  season: string[];
  weight: number;
  width: number;
  pricePerMeter: number;
  stockMeter: number;
  colorSwatches: { name: string; hex: string }[];
  thumbnail: string;
  inStock: boolean;
}

// GET /api/fabrics/:id
interface FabricDetail extends FabricListItem {
  description: string;
  suitableStyles: string[];
  careInstructions: string[];
  physicalParams: {
    shrinkage: number;
    pilling: string;
    breathability: string;
  };
}

// POST /api/fabrics
interface CreateFabricRequest {
  name: string;
  code: string;
  composition: string;
  season: string[];
  weight: number;
  width: number;
  pricePerMeter: number;
  initialStock: number;
  colorSwatches: { name: string; hex: string }[];
  description: string;
}

// PATCH /api/fabrics/:id/stock
interface UpdateStockRequest {
  changeMeter: number;
  reason: "inbound" | "outbound" | "adjustment";
  note?: string;
}
```

### 4.8 交付售后模块 API

```typescript
// POST /api/delivery/:workorderId/ship
interface ShipRequest {
  carrier: string;
  trackingNo: string;
}

// GET /api/delivery/:orderId
interface DeliveryInfo {
  id: string;
  orderId: string;
  carrier: string;
  trackingNo: string;
  shippedAt: string;
  deliveredAt?: string;
  status: "preparing" | "shipped" | "delivered";
}

// POST /api/aftersale
interface CreateAftersaleRequest {
  orderId: string;
  type: "alteration" | "repair" | "remake";
  description: string;
  photos?: string[];
}

// GET /api/aftersale/:id
interface AftersaleRecord {
  id: string;
  orderId: string;
  type: "alteration" | "repair" | "remake";
  description: string;
  photos: string[];
  status: "pending" | "in_progress" | "completed" | "rejected";
  timeline: { event: string; timestamp: string; operator: string }[];
}
```

---

## 5. 后端架构图

```mermaid
graph LR
    subgraph "路由层"
        R1["orderRoutes"]
        R2["measurementRoutes"]
        R3["patternRoutes"]
        R4["workorderRoutes"]
        R5["fabricRoutes"]
        R6["deliveryRoutes"]
    end

    subgraph "控制器层"
        C1["OrderController"]
        C2["MeasurementController"]
        C3["PatternController"]
        C4["WorkOrderController"]
        C5["FabricController"]
        C6["DeliveryController"]
    end

    subgraph "服务层"
        S1["OrderService"]
        S2["MeasurementService"]
        S3["PatternEngine"]
        S4["WorkOrderService"]
        S5["FabricService"]
        S6["DeliveryService"]
    end

    subgraph "数据层"
        REPO["Repository (better-sqlite3)"]
    end

    R1 --> C1 --> S1 --> REPO
    R2 --> C2 --> S2 --> REPO
    R3 --> C3 --> S3 --> REPO
    R4 --> C4 --> S4 --> REPO
    R5 --> C5 --> S5 --> REPO
    R6 --> C6 --> S6 --> REPO
    S3 -.->|"读取量体数据"| S2
    S4 -.->|"读取版型数据"| S3
    S6 -.->|"读取工单数据"| S4
```

---

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    User {
        string id PK
        string phone
        string name
        string password_hash
        string role
        string created_at
    }

    Order {
        string id PK
        string order_no
        string customer_id FK
        string style_type
        text style_config
        string fabric_id FK
        string measurement_method
        string status
        real total_amount
        string payment_no
        string paid_at
        string created_at
    }

    Measurement {
        string id PK
        string order_id FK
        string customer_id FK
        string tailor_id FK
        text data
        text special_notes
        text photos
        string created_at
        string updated_at
    }

    Pattern {
        string id PK
        string order_id FK
        string measurement_id FK
        integer version
        text params
        text grading_result
        string status
        string approved_by
        string created_at
    }

    WorkOrder {
        string id PK
        string order_id FK
        string pattern_id FK
        string status
        string current_station
        string priority
        string due_date
        text timeline
        string created_at
    }

    QCResult {
        string id PK
        string workorder_id FK
        integer passed
        text items
        string inspector
        string timestamp
    }

    FittingAppointment {
        string id PK
        string workorder_id FK
        string customer_id FK
        string appointment_time
        integer passed
        text modifications
        string tailor_id
        string created_at
    }

    Fabric {
        string id PK
        string name
        string code
        string composition
        text season
        real weight
        real width
        real price_per_meter
        real stock_meter
        text color_swatches
        text description
        string thumbnail
    }

    FabricStockLog {
        string id PK
        string fabric_id FK
        real change_meter
        string reason
        string note
        string created_at
    }

    Delivery {
        string id PK
        string order_id FK
        string carrier
        string tracking_no
        string shipped_at
        string delivered_at
        string status
    }

    AftersaleRecord {
        string id PK
        string order_id FK
        string type
        string description
        text photos
        string status
        text timeline
        string created_at
    }

    User ||--o{ Order : "客户下单"
    Order ||--o| Measurement : "量体"
    Order ||--o| Pattern : "版型"
    Measurement ||--o| Pattern : "生成版型"
    Order ||--o| WorkOrder : "生产"
    Pattern ||--o| WorkOrder : "工单"
    WorkOrder ||--o{ QCResult : "质检"
    WorkOrder ||--o| FittingAppointment : "试穿"
    Fabric ||--o{ FabricStockLog : "库存日志"
    Order ||--o| Delivery : "交付"
    Order ||--o{ AftersaleRecord : "售后"
    User ||--o{ Measurement : "量体师录入"
```

### 6.2 版型参数生成规则

版型引擎根据量体数据与款式类型自动生成版型参数，核心规则如下：

#### 6.2.1 基础版型参数计算

| 版型参数 | 西装计算公式 | 衬衫计算公式 |
|----------|------------|------------|
| backWidth | acrossBack × 0.5 + 0.5 | acrossBack × 0.5 + 0.3 |
| frontWidth | acrossFront × 0.5 + 0.5 | acrossFront × 0.5 + 0.3 |
| armholeWidth | (chestCircumference / 4) × 0.42 | (chestCircumference / 4) × 0.38 |
| neckWidth | neckCircumference / 3.14 - 0.5 | neckCircumference / 3.14 - 0.3 |
| shoulderAngle | shoulderSlope + 体型修正值 | shoulderSlope + 体型修正值 |
| dartSize | (chestCircumference - waistCircumference) / 2 × 0.3 | (chestCircumference - waistCircumference) / 2 × 0.25 |

#### 6.2.2 体型修正规则

| 体型特征 | 肩部修正 | 胸部修正 | 背部修正 | 腹部修正 |
|----------|---------|---------|---------|---------|
| 溜肩 sloping | shoulderAngle +1.5° | 0 | 0 | 0 |
| 端肩 square | shoulderAngle -1.0° | 0 | 0 | 0 |
| 前倾肩 forward | shoulderAngle +0.5° | chestAdjust +0.5 | backAdjust -0.3 | 0 |
| 挺胸 prominent | 0 | chestAdjust +1.0 | backAdjust -0.5 | bellyAdjust -0.3 |
| 驼背 hunched | 0 | chestAdjust -0.5 | backAdjust +1.0 | 0 |
| 凸肚 prominent belly | 0 | chestAdjust -0.3 | backAdjust -0.3 | bellyAdjust +1.5 |

#### 6.2.3 放码规则

放码基于基础尺寸按梯度递增：

```
尺寸梯度: S(−2) / M(0) / L(+2) / XL(+4) / XXL(+6)
每级增量:
  - 胸围: ±2cm/级
  - 腰围: ±1.5cm/级
  - 肩宽: ±0.6cm/级
  - 衣长: ±1cm/级
  - 袖长: ±0.8cm/级
  - 领围: ±0.5cm/级
```

#### 6.2.4 版型版本管理

- 每次修改量体数据后重新生成版型，version 自增
- 首次生成 version = 1
- 版型状态：draft → approved / rejected
- approved 后锁定，修改量体数据需重新生成新版本

### 6.3 工单状态机定义

```
状态枚举: WorkOrderStatus
合法转换:
  pending → cutting           (开始裁剪)
  cutting → sewing            (裁剪完成)
  sewing → fitting_pending    (需半成品试穿)
  sewing → ironing            (无需试穿，直接整烫)
  fitting_pending → fitting_in_progress  (开始试穿)
  fitting_in_progress → sewing           (试穿未通过，返修)
  fitting_in_progress → ironing          (试穿通过)
  ironing → qc                (整烫完成)
  qc → sewing                 (质检不合格，返修)
  qc → completed              (质检合格)
  completed → shipped          (发货)
  shipped → delivered          (签收)
  delivered → aftersale        (发起售后)
  aftersale → closed           (售后完成)
  delivered → closed           (客户确认完成)
```

每个状态转换均记录 operator、timestamp、notes，形成完整 timeline。

---

## 7. 工程目录结构

```
project-root/
├── src/                          # 前端代码
│   ├── components/               # 通用组件
│   │   ├── ui/                   # 基础 UI 组件 (Button, Card, Input...)
│   │   ├── layout/               # 布局组件 (Sidebar, Header, TabNav...)
│   │   └── shared/               # 业务共享组件 (StatusBadge, Timeline...)
│   ├── pages/
│   │   ├── customer/             # 客户下单端页面
│   │   │   ├── Home.tsx
│   │   │   ├── StyleDetail.tsx
│   │   │   ├── NewOrder.tsx
│   │   │   ├── OrderDetail.tsx
│   │   │   ├── OrderList.tsx
│   │   │   ├── FittingBooking.tsx
│   │   │   └── AftersalePage.tsx
│   │   ├── tailor/               # 量体师端页面
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MeasurementForm.tsx
│   │   │   ├── HistoryCompare.tsx
│   │   │   ├── PatternDetail.tsx
│   │   │   └── PatternVersions.tsx
│   │   └── factory/              # 工厂工单端页面
│   │       ├── KanbanBoard.tsx
│   │       ├── WorkOrderDetail.tsx
│   │       ├── FabricList.tsx
│   │       ├── FabricDetail.tsx
│   │       ├── DeliveryList.tsx
│   │       └── DeliveryDetail.tsx
│   ├── hooks/                    # 自定义 Hooks
│   ├── stores/                   # Zustand 状态管理
│   ├── utils/                    # 工具函数
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── api/                          # 后端代码
│   ├── routes/                   # 路由定义
│   │   ├── auth.ts
│   │   ├── orders.ts
│   │   ├── measurements.ts
│   │   ├── patterns.ts
│   │   ├── workorders.ts
│   │   ├── fabrics.ts
│   │   └── delivery.ts
│   ├── controllers/              # 控制器
│   │   ├── authController.ts
│   │   ├── orderController.ts
│   │   ├── measurementController.ts
│   │   ├── patternController.ts
│   │   ├── workorderController.ts
│   │   ├── fabricController.ts
│   │   └── deliveryController.ts
│   ├── services/                 # 业务逻辑
│   │   ├── authService.ts
│   │   ├── orderService.ts
│   │   ├── measurementService.ts
│   │   ├── patternEngine.ts      # 版型引擎核心
│   │   ├── workOrderService.ts   # 含状态机逻辑
│   │   ├── fabricService.ts
│   │   └── deliveryService.ts
│   ├── repositories/             # 数据访问层
│   │   └── db.ts                 # better-sqlite3 封装
│   ├── middleware/                # 中间件 (auth, errorHandler)
│   ├── seed/                     # 种子数据
│   │   └── init.ts
│   └── server.ts                 # Express 入口
├── shared/                       # 前后端共享类型
│   └── types.ts
├── migrations/                   # 数据库迁移 SQL
│   └── 001_init.sql
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```
