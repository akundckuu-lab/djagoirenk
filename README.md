# Djagoirenk — web profil coffee shop

Vite + React + TypeScript. Satu halaman (scroll), tanpa akun.

## Menjalankan
```bash
npm install
npm run dev      # pengembangan
npm run build    # tsc --noEmit + vite build  -> folder dist/
```
Deploy ke Vercel: import repo, Framework Preset "Vite" (build `npm run build`, output `dist`).
Semua foto asli sudah ada di `public/images` (di-commit bersama project), jadi tidak ada ketergantungan ke Figma.

## Catatan
- Layout desktop mengikuti frame Figma 1512px dan diskalakan mengikuti lebar layar; tablet (<1024px) dan ponsel (<700px) memakai layout susun ulang.
- Ganti `LINKS.instagram` di `src/data.ts` dengan akun Instagram resmi.
- Teks "BAKSTAGE" dan "COFFE" dipertahankan persis seperti desain.
- Foto hero & footer sudah membawa transparansi 33% dari Figma, jadi tidak diberi opacity lagi di CSS.
- Logo nav dibuat sebagai teks (font Big Shoulders, merah) karena file logo tidak ada di zip foto. Kalau punya file logo, taruh di `public/images/logo.png` dan ganti isi `.logo` di `App.tsx`.
