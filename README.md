# გაშვება

საჭიროა Node.js 22.13 ან უფრო ახალი.

1. `npm install`
2. `.env.example` დააკოპირე `.env` სახელით და ჩაწერე შენი ემაილი.
3. `npm run hash`, შეიყვანე პაროლი (მინიმუმ 12 სიმბოლო) და მიღებული `ADMIN_PASSWORD_HASH=...` ხაზი ჩასვი `.env`-ში.
4. `npm start` და გახსენი http://localhost:3000

ადმინი: http://localhost:3000/#admin

## ჰოსტინგი
- საჭიროა Node სერვერი (Render, Railway, VPS). სტატიკური ჰოსტინგი არ გამოდგება.
- მონაცემები ინახება `data/site.db` ფაილში. ჰოსტზე საჭიროა მუდმივი დისკი (`DATA_DIR`), თორემ redeploy-ზე წაიშლება.
- production-ში დააყენე `NODE_ENV=production` და საიტი HTTPS-ზე იყოს.
