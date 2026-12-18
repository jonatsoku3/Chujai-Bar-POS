# ![Chujai Bar POS — Sales and inventory at the counter](docs/neon/cover.svg?v=cinema1)

Run a sale from a browser. Staff can add products, apply a promotion at checkout and review the order later in the same browser profile.

[Cart](app/components/Cart.tsx) · [Store state](app/contexts/StoreContext.tsx) · [IndexedDB](app/utils/db.ts) · [Portfolio](https://jonatsoku3.github.io/#project-pos)

<details>
<summary><strong>แนะนำโปรเจกต์ภาษาไทย</strong></summary>

ขายหน้าร้าน จัดสินค้าเข้าตะกร้า ใช้โปรโมชัน และตรวจประวัติการขายในเบราว์เซอร์เดียวกัน

</details>

## Follow a sale

![Add products → Apply a discount → Review sales](docs/neon/flow.svg)

- **[Cart](app/components/Cart.tsx)** · Start with the items and quantities shown to the cashier.
- **[Store state](app/contexts/StoreContext.tsx)** · Follow stock updates, promotions and orders.
- **[IndexedDB](app/utils/db.ts)** · See how products and orders persist across sessions.

## Local setup

Use npm ci followed by npm run dev in a local development environment. This snapshot does not include live sales records or installed packages.

Clearing site data can remove saved records. Use sample products when trying the checkout.

---

[← jonatsoku3](https://github.com/jonatsoku3) &nbsp; · &nbsp; **07 / 13** &nbsp; · &nbsp; [All projects →](https://jonatsoku3.github.io/#work)
