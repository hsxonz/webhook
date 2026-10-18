# AGENTS.md — webhook

webhook-server nhận event từ WAHA, pm2 cluster **10 instance**. Một phần của hệ **phoneinx**.

## Chạy ở đâu

Máy WAHA (160.191.164.12), `/root/HOME/webhook`, **nhánh `master`**, pm2 app `webhook-server`.
Cổng 3001.

## Ai gọi, gọi ai

- **Nhận** event từ WAHA core `:9002`.
- Đẩy sang `queue_api` và `whatsapp_api`; có tham chiếu cổng `5200-5202` của `balance_data`.
- Chứa **IP `160.191.164.12` hardcode** (2 file).

## Deploy — đọc kỹ

Nhánh sống là **`master`**. Từng tồn tại bản local ở nhánh `refactor/prod-sync` **thiếu cả thư mục
`lib/`**, hai nhánh không có merge-base. Trước khi sửa, so `git log -1` + md5 file giữa local và server.

```bash
ssh Phoneinx_newServer_minh_3_gpu "cd /root/HOME/webhook && git pull && pm2 reload webhook-server"
```

## Lưu ý

- `lib/sessionHealth.js` giữ sổ cảnh báo trong Redis sorted-set. Nếu session bị **xoá** khỏi WAHA
  (không phải mất kết nối), sổ không bao giờ đóng → cảnh báo "MẤT KẾT NỐI N phút" chạy mãi.
  Đã sửa: đọc `/api/sessions?all=true`, session không còn tồn tại thì `zRem` và đóng sổ.
- pm2 trên máy này có app trỏ vào file đã bị xoá — kiểm `pm_exec_path` còn tồn tại trước khi restart.
