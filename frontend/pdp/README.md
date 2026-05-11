# Frontend Coding Test - PDP

一个基于 React + TanStack Router + TypeScript 的电商商品详情页（PDP）实现。

## 功能说明

- 展示商品主图、商品名、价格、库存状态和商品描述
- 支持 2 个变体维度选择：`Color` + `Capacity`
- 根据选中 SKU 实时更新价格和库存
- 数量控制：最小 1，最大不超过库存
- 点击 `Add to Cart` 后显示成功/失败反馈，并更新页面购物车计数
- 包含以下状态处理：
  - Loading（商品详情加载中）
  - API Error（商品详情或加购失败）
  - Out of Stock（库存为 0 时禁用加购）

## Mock API

项目使用本地 mock API（见 `src/features/pdp/api.ts`）：

- `fetchProductDetail()`：商品详情接口
- `addToCart(payload)`：加购接口

> 为了演示异常处理，mock API 中包含小概率随机报错。

## 额外加分实现

- TypeScript 强类型（SKU、Product、AddToCart payload/response）
- 单元测试（`src/features/pdp/utils.test.ts`）
- 基础埋点设计：`add_to_cart` 事件（`src/features/pdp/analytics.ts`）
- 性能优化：
  - 商品主图使用 `loading="lazy"`
  - 使用 `useMemo` 减少 SKU 查找重复计算

## 本地运行

```bash
pnpm install
pnpm dev
```

默认访问：`http://localhost:3000`

## 构建与测试

```bash
pnpm build
pnpm test
pnpm lint
```
