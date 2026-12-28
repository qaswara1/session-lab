# Session Lab: shopping cart server

1. Start MySQL in the XAMPP control panel.
2. Import `database.sql` (phpMyAdmin > Import).
3. If your MySQL has a password, set it in `.env`.
4. `npm install`, then `npm start`.
5. In Postman, import `postman/Session_Lab.postman_collection.json` and run it from top to bottom.

| # | Method | URL | Body | Access |
|---|---|---|---|---|
| 1 | POST | /auth/login | `{"username":"dana","password":"Dana1234"}` | everyone |
| 2 | GET | /products | | everyone |
| 3 | GET | /cart | | logged in |
| 4 | POST | /cart/items | `{"productId":1,"quantity":2}` | logged in |
| 5 | PUT | /cart/items/:productId | `{"quantity":5}` | logged in |
| 6 | DELETE | /cart/items/:productId | | logged in |
| 7 | GET | /cart/total | | logged in |
| 8 | GET | /cart/discount | | VIP only |
| 9 | DELETE | /cart | | logged in |
| 10 | POST | /auth/logout | | logged in |

Every response looks like this: `{ "success": true, "message": "...", "data": { } }` (`data` is `null` on errors).

Status codes: 200 OK, 201 product added, 400 invalid data, 401 not logged in or session expired,
403 not VIP, 404 not found, 409 not enough stock, 500 server error.

## Folders (MVVM)

- `models`: data access. Users and products from MySQL, the cart from the session.
- `viewModels`: the logic (login check, stock check, totals, discount).
- `views`: the JSON structure of the responses.
- `routes`: routers by subject. `middleware`: login, role and error handling.

## Session expiry (5 minutes)

The 5 minutes restart on every request. Log in, wait 5 minutes without sending anything,
then send GET /cart: the answer is 401. To test faster, set `SESSION_MAX_AGE_MS=10000` in `.env` and restart.

## Two users in two browsers

Open http://localhost:3000/products in Chrome and in Firefox/Edge. In the console (F12) of each one:

```js
const send = (method, url, body) => fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }).then(r => r.json()).then(r => console.log(JSON.stringify(r, null, 2)));

// Browser 1
await send('POST', '/auth/login', { username: 'david', password: 'David123' });
await send('POST', '/cart/items', { productId: 1, quantity: 2 });

// Browser 2
await send('POST', '/auth/login', { username: 'dana', password: 'Dana1234' });
await send('POST', '/cart/items', { productId: 7, quantity: 1 });

// Both: each one shows only its own cart
await send('GET', '/cart');
```
