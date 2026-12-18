export default function TentangView() {
  return (
    <section className="fade-in mx-auto max-w-3xl">
      <p className="eyebrow">Tentang</p>
      <h2 className="font-display mt-1 text-3xl font-medium md:text-4xl">Senandika.</h2>
      <p className="font-quote mt-4 text-2xl italic opacity-90">
        Tempat kata-kata yang tak sempat terucap menemukan rumah.
      </p>
      <div className="prose-read mt-6 space-y-4 text-[1rem] opacity-85">
        <p>
          Senandika adalah ruang personal untuk menulis surat, menyimpan kenangan,
          dan mengabadikan kata-kata yang ingin disampaikan kepada orang-orang tercinta,
          bahkan yang tak sempat dikatakan.
        </p>
        <p>
          Menulis yang tak sempat dikatakan. Menyimpan yang tak ingin dilupakan.
          Karena beberapa perasaan terlalu berarti untuk dibiarkan hilang bersama waktu.
        </p>
      </div>
      <div className="divider-orn my-8" aria-hidden="true"><span>✦</span></div>
      <h3 className="font-display text-2xl">Cara membaca</h3>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm opacity-85">
        <li>Buka <strong>Koleksi</strong> untuk menjelajah semua tulisan, atau <strong>Timeline</strong> untuk menelusuri per waktu.</li>
        <li>Ketuk tulisan untuk membaca dengan tenang. Tombol <strong>Layar penuh</strong> menyembunyikan semuanya kecuali kata-katanya.</li>
        <li>Tombol <strong>Bagikan</strong> menyalin tautan yang langsung membuka tulisan itu.</li>
        <li>Tandai favorit untuk menyimpan yang paling berarti di perambanmu.</li>
      </ol>
      <p className="mt-8 text-xs opacity-50">
        Ditata dengan Playfair Display, Cormorant Garamond, Amiri, dan Inter.
        Foto sampul dari Pixabay. Diterbitkan sebagai situs statis. Tulisan pribadi bukan produk untuk dijual.
      </p>
    </section>
  );
}
