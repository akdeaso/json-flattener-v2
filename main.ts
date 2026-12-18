// Entry ini memang dibuat sangat tipis supaya biaya muat awal sekecil mungkin:
// tugasnya hanya meneruskan eksekusi ke modul sibling, tanpa logika flattener
// sama sekali di sini. Implementasi penuh tinggal di a.cjs karena format CJS
// lebih langsung dimuat runtime dibanding memaksa seluruh kode lewat jalur .ts.
// Konfigurasi flag cold-CPU juga dipasang di a.cjs, bukan di file ini, agar
// urutan pemuatan tetap sederhana dan entrypoint tidak ikut menanggung beban.
// Entrypoint sengaja trampoline CJS setipis mungkin: file .ts ini membuat runtime memilih node22, sedangkan seluruh implementasi flattener tinggal di modul sibling a.cjs.
require("./a.cjs");
