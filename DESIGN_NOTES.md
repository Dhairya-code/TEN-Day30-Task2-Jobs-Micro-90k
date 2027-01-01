# Design Notes & Trade-offs — Day 30 Task 2

- **90,000-Record Trade-off:** Single-pass filtering in memory with a 24-card DOM window keeps paint times fast.
- **Security:** Rejects `<` and `>` in search queries; `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
