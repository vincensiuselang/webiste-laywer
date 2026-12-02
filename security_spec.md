# Security Specification — Bungaran Samosir Advocates

## 1. Data Invariants
1. **Article Integrity**: Setiap dokumen `/articles/{articleId}` harus memiliki `authorUid == request.auth.uid` saat pembuatan, `createdAt == request.time`, `updatedAt == request.time`, `status` hanya bernilai `'draft'` atau `'published'`, serta batas panjang semua string sesuai `firebase-blueprint.json`.
2. **Article Immutability**: Pada pembaruan (`update`), field `authorUid` dan `createdAt` tidak boleh berubah (`incoming().authorUid == existing().authorUid && incoming().createdAt == existing().createdAt`).
3. **Public Read Isolation**: Pengunjung publik (termasuk yang tidak login) hanya boleh membaca (`get` dan `list`) artikel dengan `resource.data.status == 'published'`. Artikel berstatus `'draft'` hanya dapat diakses oleh admin terverifikasi.
4. **Consultation PII Protection**: Calon klien dapat mengirim (`/consultations/{consultationId}` `create`) dengan status awal wajib `'new'` dan `createdAt == request.time`, namun dilarang keras membaca (`get`/`list`), mengubah, atau menghapus data konsultasi siapa pun. Hanya admin terverifikasi yang dapat membaca dan memperbarui status konsultasi (`'new'` -> `'reviewed'`).
5. **Admin Privilege Escalation Guard**: Pengguna biasa tidak pernah dapat mendaftarkan dirinya sendiri ke `/admins/{adminId}`. Hanya admin utama (*bootstrapped admin* terverifikasi email) yang dapat mengelola daftar `/admins`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Article Create**: Pengunjung anonim mencoba `create` di `/articles/art-1`.
2. **Non-Admin Verified User Article Create**: Pengguna Google login biasa (bukan admin) mencoba `create` di `/articles/art-2`.
3. **Unverified Admin Email Spoof**: Token dengan `email: 'vincensiuselang@gmail.com'` tetapi `email_verified: false`.
4. **Shadow Field Injection on Article Create**: Admin mengirim payload artikel sah ditambah field liar `isFeaturedBySystem: true`.
5. **Invalid Article ID Poisoning**: Admin mencoba `create` dengan ID dokumen mengandung karakter ilegal/panjang > 128 (`art$../../bad`).
6. **Oversized Content DoS**: Admin mengirim `title` > 180 karakter atau `content` > 25000 karakter.
7. **Forged Timestamp on Create**: Admin mengirim `createdAt` manual mundur ke masa lalu (bukan `request.time`).
8. **Immutable Field Tampering on Update**: Admin mencoba mengubah `authorUid` atau `createdAt` pada pembaruan artikel.
9. **Public Draft Scraping (`list`)**: Pengunjung publik menjalankan query list tanpa filter `status == 'published'` atau mencoba `get` dokumen artikel `'draft'`.
10. **Consultation PII Snooping**: Pengguna non-admin mencoba `get` atau `list` pada `/consultations`.
11. **Consultation Status Tampering on Create**: Pengunjung publik mengirim konsultasi dengan `status: 'reviewed'` atau menyisipkan field ekstra `internalNotes: 'hack'`.
12. **Self-Assigned Admin Escalation**: Pengguna non-admin mencoba `create` dokumen di `/admins/{ownUid}` dengan `role: 'admin'`.
