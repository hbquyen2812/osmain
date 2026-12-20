# TD.110 Check Digit

- `index.ts`: lời giải theo đề, `createCheckDigit(membershipId: string): number`.
- `testdome.ts`: bản để dán vào trang TestDome hiện tại, khai báo `number | string`.
- `result.jpg`: kết quả chạy bản `testdome.ts` trên TestDome.

Bộ test hiện so sánh cùng một kết quả với cả số và chuỗi. Khai báo chỉ `number` hoặc chỉ `string` đều gây lỗi TS2367 trong `CheckDigitTests.ts`. Bản tương thích mở rộng kiểu khai báo để các phép so sánh này biên dịch được.

Cả hai bản đều thực hiện cùng thuật toán và trả kết quả thực tế là số. Ví dụ `"55555"` trả số `7` ở cả hai bản. `index.ts` giữ đúng kiểu trả về của đề để dùng ngoài TestDome.

Bản `testdome.ts` đã qua 4/4 test trên TestDome, đạt 100%.
