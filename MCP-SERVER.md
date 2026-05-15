# MCP Server untuk AlatLacak

Endpoint MCP ini tersedia di:

- `GET /api/mcp` - Mengembalikan metadata server MCP.
- `POST /api/mcp` - Menjalankan aksi berdasarkan body JSON.

## Payload POST

Contoh body request:

```json
{
  "action": "getContext",
  "payload": {}
}
```

## Aksi yang didukung

- `getMetadata`: Mengembalikan metadata server.
- `getContext`: Mengembalikan konteks aplikasi AlatLacak.
- `invoke`: Placeholder generic action yang bisa dikembangkan.
- `health`: Mengecek apakah server MCP aktif.

## Contoh penggunaan

```bash
curl -X POST https://your-domain.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"action":"getContext"}'
```

## Catatan

Endpoint ini adalah scaffold MCP yang siap dikembangkan lebih lanjut untuk integrasi AI atau model context protocol bespoke.
