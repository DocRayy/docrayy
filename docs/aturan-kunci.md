# Aturan kunci: yang sudah di-approve tidak boleh berubah

- Terkunci: hero, menu (termasuk link Instagram, LinkedIn, GitHub), dan About, beserta section lain yang sudah dicentang di `docs/tasks/README.md`.
- Kerjakan hanya file dan section milik task aktif.
- Jangan mengubah style global, token, font, atau layout bersama demi satu section. Pakai style ter-scope. Kalau terpaksa, minta izin dulu.
- Sebelum lapor: jalankan `git diff --stat`, sebutkan tiap file yang berubah dan alasannya. Screenshot hero, menu, dan About untuk membuktikan tidak berubah.
- Setelah Rayyan menulis "approve": `git add -A && git commit -m "approve: NN nama-task"`. Jangan commit sebelum itu.
