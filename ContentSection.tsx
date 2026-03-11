// ─── Konten Edukatif: Panduan Mix Design Beton ──────────────────────────────

import { useState, type ReactNode } from 'react';

interface TocItem {
  id: string;
  title: string;
}

const tocItems: TocItem[] = [
  { id: 'apa-itu', title: 'Apa Itu Mix Design Beton?' },
  { id: 'komponen', title: 'Komponen Utama Campuran Beton' },
  { id: 'fas', title: 'Faktor Air Semen (FAS / W/C Ratio)' },
  { id: 'rasio-sa', title: 'Rasio Pasir Agregat (S/A Ratio)' },
  { id: 'ssd', title: 'Kondisi SSD (Saturated Surface Dry)' },
  { id: 'koreksi-kelembaban', title: 'Koreksi Kelembaban Agregat' },
  { id: 'admixture', title: 'Admixture (Bahan Tambah Kimia)' },
  { id: 'perhitungan', title: 'Tahapan Perhitungan Mix Design' },
  { id: 'volume-produksi', title: 'Perhitungan Volume Produksi' },
  { id: 'standar', title: 'Standar & Acuan Normatif' },
  { id: 'tips', title: 'Tips Praktis di Lapangan' },
  { id: 'faq', title: 'FAQ - Pertanyaan Umum' },
];

export default function ContentSection() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 sm:p-8 shadow-xl mt-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">
            Panduan Lengkap Mix Design Beton
          </h2>
          <p className="text-sm text-slate-400">
            Referensi teknis untuk insinyur sipil &amp; teknisi batching plant
          </p>
        </div>
      </div>

      {/* Daftar Isi */}
      <div className="bg-slate-900/60 border border-slate-700/30 rounded-xl p-5 mb-8">
        <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Daftar Isi
        </h3>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {tocItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="flex items-start gap-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors py-1 px-2 rounded-lg hover:bg-slate-800/50"
              >
                <span className="text-cyan-500/60 font-mono text-xs mt-0.5 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* ── Konten ───────────────────────────────────────────────── */}

      <div className="space-y-10 text-slate-300 leading-relaxed">

        {/* 1. Apa Itu Mix Design Beton */}
        <section id="apa-itu">
          <SectionHeading number="01" title="Apa Itu Mix Design Beton?" />
          <p className="mb-3">
            <strong className="text-slate-100">Mix Design Beton</strong> (atau perancangan campuran beton) adalah proses penentuan
            proporsi bahan-bahan penyusun beton agar menghasilkan beton dengan kekuatan, workability, dan durabilitas
            yang sesuai dengan spesifikasi teknis proyek.
          </p>
          <p className="mb-3">
            Dalam industri beton siap pakai (Ready Mix), mix design sering disebut sebagai <strong className="text-cyan-400">Job Mix Formula (JMF)</strong>,
            yaitu formula resmi yang digunakan oleh batching plant untuk memproduksi beton sesuai mutu yang diinginkan.
          </p>
          <InfoBox>
            Mix design yang baik menghasilkan beton yang ekonomis, kuat, tahan lama, dan mudah dikerjakan di lapangan.
            Setiap proyek memiliki persyaratan unik yang memerlukan desain campuran tersendiri.
          </InfoBox>
        </section>

        {/* 2. Komponen Utama */}
        <section id="komponen">
          <SectionHeading number="02" title="Komponen Utama Campuran Beton" />
          <p className="mb-4">
            Beton terdiri dari beberapa bahan utama yang dicampur dalam proporsi tertentu:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <ComponentCard
              title="Semen (Cement)"
              desc="Bahan pengikat utama. Jenis yang umum digunakan adalah Portland Cement Type I (OPC). Dosis tipikal: 300-450 kg/m³."
              color="slate"
            />
            <ComponentCard
              title="Air (Water)"
              desc="Bereaksi dengan semen melalui proses hidrasi. Dihitung berdasarkan rasio W/C. Air harus bersih dan bebas kontaminasi."
              color="blue"
            />
            <ComponentCard
              title="Pasir (Sand / Fine Aggregate)"
              desc="Agregat halus dengan ukuran butir 0.075 - 4.75 mm. Mengisi rongga antar agregat kasar. Bisa dari alam atau hasil crushing."
              color="amber"
            />
            <ComponentCard
              title="Batu (Stone / Coarse Aggregate)"
              desc="Agregat kasar ukuran 5 - 40 mm. Membentuk kerangka utama beton. Ukuran umum: 10mm, 20mm, atau kombinasi."
              color="emerald"
            />
            <ComponentCard
              title="Admixture"
              desc="Bahan tambah kimia untuk memperbaiki sifat beton: superplasticizer, retarder, accelerator, dll."
              color="purple"
            />
            <ComponentCard
              title="Bahan Tambah Mineral"
              desc="Seperti fly ash, silica fume, atau slag. Menggantikan sebagian semen untuk meningkatkan durabilitas dan mengurangi panas hidrasi."
              color="indigo"
            />
          </div>
        </section>

        {/* 3. FAS / W/C Ratio */}
        <section id="fas">
          <SectionHeading number="03" title="Faktor Air Semen (FAS / W/C Ratio)" />
          <p className="mb-3">
            <strong className="text-slate-100">Faktor Air Semen (FAS)</strong> atau <em>Water-Cement Ratio (W/C)</em> adalah
            perbandingan berat air terhadap berat semen dalam campuran beton. Ini adalah parameter paling penting
            yang menentukan kekuatan dan durabilitas beton.
          </p>

          <FormulaBox formula="W/C = Berat Air (kg) ÷ Berat Semen (kg)" />

          <p className="mb-3">
            Semakin rendah nilai W/C, semakin tinggi kekuatan beton yang dihasilkan. Namun, W/C yang terlalu
            rendah akan membuat beton sulit dikerjakan (workability rendah).
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-700/50 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Mutu Beton</th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">W/C Tipikal</th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Kuat Tekan (MPa)</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Aplikasi</th>
                </tr>
              </thead>
              <tbody>
                <WCRow mutu="K-175" wc="0.60 - 0.65" kuat="~14" app="Lantai kerja, non-struktural" even />
                <WCRow mutu="K-225" wc="0.52 - 0.58" kuat="~18" app="Struktur ringan, sloof" />
                <WCRow mutu="K-300" wc="0.45 - 0.50" kuat="~25" app="Kolom, balok, pelat lantai" even />
                <WCRow mutu="K-350" wc="0.42 - 0.47" kuat="~29" app="Struktur bertingkat" />
                <WCRow mutu="K-400" wc="0.38 - 0.43" kuat="~33" app="Struktur khusus, prategang" even />
                <WCRow mutu="K-500" wc="0.33 - 0.38" kuat="~42" app="High performance concrete" />
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Rasio S/A */}
        <section id="rasio-sa">
          <SectionHeading number="04" title="Rasio Pasir Agregat (S/A Ratio)" />
          <p className="mb-3">
            <strong className="text-slate-100">Sand-to-Aggregate Ratio (S/A)</strong> adalah perbandingan berat pasir
            terhadap total berat agregat (pasir + batu). Rasio ini mempengaruhi workability, kohesi,
            dan finishing beton.
          </p>

          <FormulaBox formula="S/A = Berat Pasir ÷ (Berat Pasir + Berat Batu)" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30 text-center">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Rendah</p>
              <p className="text-lg font-mono font-bold text-amber-400">0.35 - 0.38</p>
              <p className="text-xs text-slate-400 mt-1">Beton massa, agregat besar dominan</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-700/30 text-center">
              <p className="text-xs text-cyan-400 uppercase font-semibold mb-1">Optimal</p>
              <p className="text-lg font-mono font-bold text-cyan-400">0.38 - 0.45</p>
              <p className="text-xs text-slate-400 mt-1">Struktural umum, paling sering digunakan</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30 text-center">
              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Tinggi</p>
              <p className="text-lg font-mono font-bold text-amber-400">0.45 - 0.55</p>
              <p className="text-xs text-slate-400 mt-1">Floor hardener, shotcrete, mortar</p>
            </div>
          </div>
        </section>

        {/* 5. Kondisi SSD */}
        <section id="ssd">
          <SectionHeading number="05" title="Kondisi SSD (Saturated Surface Dry)" />
          <p className="mb-3">
            <strong className="text-slate-100">SSD (Saturated Surface Dry)</strong> adalah kondisi standar agregat dimana
            pori-pori internal terisi penuh air tetapi permukaan luarnya kering. Kondisi ini digunakan sebagai
            <strong className="text-cyan-400"> basis perhitungan mix design</strong> karena agregat dalam kondisi SSD tidak
            menyerap air dari campuran dan tidak menambahkan air berlebih.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <AggCondition title="Oven Dry (OD)" desc="Seluruh air hilang. Agregat akan menyerap air campuran." icon="🔥" />
            <AggCondition title="Air Dry (AD)" desc="Sebagian pori berisi air. Masih menyerap sebagian air." icon="💨" />
            <AggCondition title="SSD" desc="Pori penuh air, permukaan kering. Kondisi ideal untuk desain." icon="✅" active />
            <AggCondition title="Wet" desc="Permukaan basah. Menambah air berlebih ke campuran." icon="💧" />
          </div>

          <InfoBox>
            Dalam kalkulator ini, <strong>Total Agregat diasumsikan ≈ 1.900 kg/m³</strong> sebagai nilai awal standar.
            Berat pasir dan batu SSD dihitung dari rasio S/A terhadap total agregat tersebut.
          </InfoBox>
        </section>

        {/* 6. Koreksi Kelembaban */}
        <section id="koreksi-kelembaban">
          <SectionHeading number="06" title="Koreksi Kelembaban Agregat" />
          <p className="mb-3">
            Di lapangan, agregat jarang berada dalam kondisi SSD. Agregat biasanya dalam kondisi <em>wet</em> (basah)
            terutama saat musim hujan. Oleh karena itu, diperlukan koreksi kelembaban untuk mendapatkan
            berat agregat aktual dan koreksi air campuran.
          </p>

          <FormulaBox formula="Berat Aktual = Berat SSD × (1 + Kadar Air% − Absorpsi%)" />

          <p className="mb-3">Koreksi air:</p>
          <FormulaBox formula="Air Koreksi = Air Desain − Σ [SSD × (Kadar Air% − Absorpsi%)]" />

          <div className="overflow-x-auto rounded-xl border border-slate-700/50 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Parameter</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Keterangan</th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Nilai Tipikal</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Kadar Air Pasir</td>
                  <td className="px-4 py-2.5 text-slate-400">Moisture content pasir alam</td>
                  <td className="px-4 py-2.5 text-center font-mono text-amber-300">3% - 8%</td>
                </tr>
                <tr className="bg-slate-900/20 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Kadar Air Batu</td>
                  <td className="px-4 py-2.5 text-slate-400">Moisture content batu pecah</td>
                  <td className="px-4 py-2.5 text-center font-mono text-emerald-300">0.5% - 2%</td>
                </tr>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Absorpsi Pasir</td>
                  <td className="px-4 py-2.5 text-slate-400">Water absorption pasir</td>
                  <td className="px-4 py-2.5 text-center font-mono text-amber-300">0.8% - 2%</td>
                </tr>
                <tr className="bg-slate-900/20 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Absorpsi Batu</td>
                  <td className="px-4 py-2.5 text-slate-400">Water absorption batu</td>
                  <td className="px-4 py-2.5 text-center font-mono text-emerald-300">0.5% - 1.5%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Admixture */}
        <section id="admixture">
          <SectionHeading number="07" title="Admixture (Bahan Tambah Kimia)" />
          <p className="mb-3">
            <strong className="text-slate-100">Admixture</strong> adalah bahan tambah kimia yang ditambahkan ke campuran beton
            untuk memodifikasi sifat-sifat beton segar maupun keras. Dosis admixture dinyatakan sebagai persentase
            terhadap berat semen.
          </p>

          <FormulaBox formula="Admixture (kg) = Semen (kg) × Dosis (%)" />
          <FormulaBox formula="Admixture (liter) = Admixture (kg) ÷ Densitas (kg/L)" />

          <div className="overflow-x-auto rounded-xl border border-slate-700/50 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Jenis Admixture</th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Dosis Umum</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Fungsi</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Water Reducer (WR)</td>
                  <td className="px-4 py-2.5 text-center font-mono text-purple-300">0.2% - 0.5%</td>
                  <td className="px-4 py-2.5 text-slate-400">Mengurangi air 5-12%, meningkatkan kuat tekan</td>
                </tr>
                <tr className="bg-slate-900/20 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Superplasticizer (SP)</td>
                  <td className="px-4 py-2.5 text-center font-mono text-purple-300">0.8% - 2.0%</td>
                  <td className="px-4 py-2.5 text-slate-400">Mengurangi air 15-30%, beton high slump</td>
                </tr>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Retarder</td>
                  <td className="px-4 py-2.5 text-center font-mono text-purple-300">0.2% - 0.5%</td>
                  <td className="px-4 py-2.5 text-slate-400">Memperlambat setting time untuk jarak jauh</td>
                </tr>
                <tr className="bg-slate-900/20 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Accelerator</td>
                  <td className="px-4 py-2.5 text-center font-mono text-purple-300">1.0% - 3.0%</td>
                  <td className="px-4 py-2.5 text-slate-400">Mempercepat setting dan pengerasan</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 8. Tahapan Perhitungan */}
        <section id="perhitungan">
          <SectionHeading number="08" title="Tahapan Perhitungan Mix Design" />
          <p className="mb-4">
            Kalkulator ini menghitung mix design dalam <strong className="text-cyan-400">3 tahapan</strong>:
          </p>

          <div className="space-y-3 mb-4">
            <StepCard
              step={1}
              title="Perhitungan SSD (Desain)"
              items={[
                'Air = Semen × W/C',
                'Pasir SSD = Total Agregat × S/A',
                'Batu SSD = Total Agregat × (1 − S/A)',
                'Admixture = Semen × Dosis%',
              ]}
              color="cyan"
            />
            <StepCard
              step={2}
              title="Perhitungan Aktual (Koreksi Lapangan)"
              items={[
                'Agregat Aktual = SSD × (1 + MC% − Abs%)',
                'Air Aktual = Air SSD − Free Water dari agregat',
                'Semen & Admixture tetap sama',
              ]}
              color="amber"
            />
            <StepCard
              step={3}
              title="Perhitungan Produksi"
              items={[
                'Setiap material Produksi = Aktual × Volume Produksi',
                'Menghasilkan kebutuhan total bahan untuk batch',
                'Langsung digunakan untuk setting batching plant',
              ]}
              color="emerald"
            />
          </div>
        </section>

        {/* 9. Volume Produksi */}
        <section id="volume-produksi">
          <SectionHeading number="09" title="Perhitungan Volume Produksi" />
          <p className="mb-3">
            Setelah mendapatkan mix design per m³ (kondisi aktual), selanjutnya dikalikan dengan
            volume produksi untuk mendapatkan kebutuhan bahan per batch.
          </p>

          <FormulaBox formula="Bahan Produksi = Bahan Aktual (kg/m³) × Volume Produksi (m³)" />

          <div className="overflow-x-auto rounded-xl border border-slate-700/50 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Kapasitas Truck Mixer</th>
                  <th className="text-center px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Volume Tipikal</th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-cyan-400 uppercase border-b border-slate-700/50">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Mini Mixer</td>
                  <td className="px-4 py-2.5 text-center font-mono text-emerald-300">3 m³</td>
                  <td className="px-4 py-2.5 text-slate-400">Untuk area sempit / akses terbatas</td>
                </tr>
                <tr className="bg-slate-900/20 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Standard Mixer</td>
                  <td className="px-4 py-2.5 text-center font-mono text-emerald-300">5 - 7 m³</td>
                  <td className="px-4 py-2.5 text-slate-400">Paling umum digunakan di Indonesia</td>
                </tr>
                <tr className="bg-slate-800/30 hover:bg-slate-700/30">
                  <td className="px-4 py-2.5 font-medium text-slate-200">Large Mixer</td>
                  <td className="px-4 py-2.5 text-center font-mono text-emerald-300">8 - 10 m³</td>
                  <td className="px-4 py-2.5 text-slate-400">Proyek besar, jalan tol</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 10. Standar */}
        <section id="standar">
          <SectionHeading number="10" title="Standar & Acuan Normatif" />
          <p className="mb-4">
            Mix design beton di Indonesia mengacu pada beberapa standar berikut:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <StandardCard
              code="SNI 7656:2012"
              title="Tata Cara Pemilihan Campuran untuk Beton Normal, Beton Berat dan Beton Massa"
            />
            <StandardCard
              code="SNI 2847:2019"
              title="Persyaratan Beton Struktural untuk Bangunan Gedung dan Penjelasan"
            />
            <StandardCard
              code="ACI 211.1"
              title="Standard Practice for Selecting Proportions for Normal, Heavyweight, and Mass Concrete"
            />
            <StandardCard
              code="ACI 318-19"
              title="Building Code Requirements for Structural Concrete"
            />
            <StandardCard
              code="ASTM C33"
              title="Standard Specification for Concrete Aggregates"
            />
            <StandardCard
              code="SNI 1972:2008"
              title="Cara Uji Slump Beton"
            />
          </div>
        </section>

        {/* 11. Tips Praktis */}
        <section id="tips">
          <SectionHeading number="11" title="Tips Praktis di Lapangan" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <TipCard
              icon="🔬"
              title="Uji Kadar Air Rutin"
              desc="Lakukan pengujian moisture content pasir setiap pagi sebelum produksi, terutama saat musim hujan. Kadar air pasir bisa berubah drastis."
            />
            <TipCard
              icon="⚖️"
              title="Kalibrasi Timbangan"
              desc="Pastikan timbangan batching plant dikalibrasi secara berkala. Toleransi: ±1% untuk semen dan air, ±2% untuk agregat."
            />
            <TipCard
              icon="🌡️"
              title="Perhatikan Suhu Beton"
              desc="Suhu beton segar idealnya < 30°C. Saat cuaca panas, gunakan air dingin atau es sebagai pengganti sebagian air."
            />
            <TipCard
              icon="📊"
              title="Dokumentasi Trial Mix"
              desc="Setiap mix design baru harus melalui trial mix dan pengujian kuat tekan 7 & 28 hari sebelum digunakan untuk produksi."
            />
            <TipCard
              icon="🔄"
              title="Konsistensi Bahan"
              desc="Pastikan sumber material konsisten. Perubahan quarry dapat mempengaruhi gradasi dan specific gravity agregat."
            />
            <TipCard
              icon="📋"
              title="Slump Test"
              desc="Lakukan slump test setiap truck mixer. Slump yang tidak sesuai menandakan ada perubahan pada kadar air atau admixture."
            />
          </div>
        </section>

        {/* 12. FAQ */}
        <section id="faq">
          <SectionHeading number="12" title="FAQ - Pertanyaan Umum" />
          <div className="space-y-2">
            <FaqItem
              index={0}
              question="Mengapa total agregat diasumsikan 1.900 kg/m³?"
              answer="Nilai 1.900 kg/m³ adalah asumsi umum untuk total berat agregat (pasir + batu) dalam 1 m³ beton normal. Nilai ini berdasarkan pengalaman empiris dan standar ACI 211.1. Untuk desain yang lebih presisi, nilai ini dapat disesuaikan berdasarkan berat jenis aktual agregat dan metode absolute volume."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
            <FaqItem
              index={1}
              question="Apa bedanya kadar air (moisture content) dan absorpsi?"
              answer="Moisture Content (MC) adalah total kadar air dalam agregat termasuk air permukaan. Absorpsi adalah kemampuan pori-pori agregat menyerap air hingga kondisi SSD. Free Water = MC − Absorpsi. Jika MC > Absorpsi, agregat membawa air tambahan ke campuran."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
            <FaqItem
              index={2}
              question="Bagaimana cara menentukan W/C ratio yang tepat?"
              answer="W/C ratio ditentukan berdasarkan: (1) Kuat tekan rencana (f'c), (2) Durabilitas dan kondisi lingkungan, (3) SNI 7656:2012 tabel hubungan W/C vs kuat tekan. Semakin agresif lingkungan (sulfat, klorida), semakin rendah W/C yang diperlukan."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
            <FaqItem
              index={3}
              question="Mengapa ada 2 sumber pasir dan 2 sumber batu?"
              answer="Dalam praktik batching plant, sering digunakan kombinasi 2 sumber agregat untuk mendapatkan gradasi gabungan yang memenuhi standar. Misalnya, pasir alam + pasir crushing, atau batu 20mm + batu 10mm. Persentase masing-masing diatur untuk mendapatkan kurva gradasi ideal."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
            <FaqItem
              index={4}
              question="Apakah kalkulator ini bisa langsung digunakan untuk produksi?"
              answer="Kalkulator ini memberikan estimasi awal yang baik. Namun, setiap mix design WAJIB divalidasi melalui trial mix di laboratorium beton. Hasil trial mix akan menentukan apakah formula perlu dikoreksi sebelum digunakan untuk produksi skala penuh."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
            <FaqItem
              index={5}
              question="Bagaimana dengan beton mutu tinggi (> K-500)?"
              answer="Beton mutu tinggi memerlukan pertimbangan tambahan: penggunaan silica fume, fly ash, superplasticizer dosis tinggi, agregat khusus, dan W/C sangat rendah (< 0.35). Kalkulator ini memberikan dasar perhitungan, tetapi beton HPC memerlukan desain yang lebih detail."
              expanded={expandedFaq}
              onToggle={toggleFaq}
            />
          </div>
        </section>

      </div>
    </div>
  );
}

// ── Sub-Components ──────────────────────────────────────────────────────────

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-700/40">
      <span className="text-xs font-mono font-bold text-cyan-500 bg-cyan-900/20 px-2 py-1 rounded-md">{number}</span>
      <h3 className="text-lg font-bold text-slate-100">{title}</h3>
    </div>
  );
}

function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="bg-cyan-900/15 border border-cyan-700/30 rounded-xl px-4 py-3 mb-4 flex items-start gap-3">
      <span className="text-cyan-400 mt-0.5 shrink-0">ℹ️</span>
      <p className="text-sm text-cyan-200/80">{children}</p>
    </div>
  );
}

function FormulaBox({ formula }: { formula: string }) {
  return (
    <div className="bg-slate-900/70 border border-slate-600/30 rounded-xl px-5 py-3 mb-4 text-center">
      <code className="text-sm sm:text-base font-mono font-bold text-cyan-300">{formula}</code>
    </div>
  );
}

function ComponentCard({ title, desc, color }: { title: string; desc: string; color: string }) {
  const borderColors: Record<string, string> = {
    slate: 'border-slate-600/40',
    blue: 'border-blue-700/40',
    amber: 'border-amber-700/40',
    emerald: 'border-emerald-700/40',
    purple: 'border-purple-700/40',
    indigo: 'border-indigo-700/40',
  };
  const titleColors: Record<string, string> = {
    slate: 'text-slate-200',
    blue: 'text-blue-300',
    amber: 'text-amber-300',
    emerald: 'text-emerald-300',
    purple: 'text-purple-300',
    indigo: 'text-indigo-300',
  };
  return (
    <div className={`bg-slate-900/50 rounded-xl p-4 border ${borderColors[color] || 'border-slate-700/30'}`}>
      <h4 className={`text-sm font-bold mb-1.5 ${titleColors[color] || 'text-slate-200'}`}>{title}</h4>
      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function WCRow({ mutu, wc, kuat, app, even }: { mutu: string; wc: string; kuat: string; app: string; even?: boolean }) {
  return (
    <tr className={`${even ? 'bg-slate-800/30' : 'bg-slate-900/20'} hover:bg-slate-700/30`}>
      <td className="px-4 py-2.5 font-medium font-mono text-slate-200">{mutu}</td>
      <td className="px-4 py-2.5 text-center font-mono text-cyan-300">{wc}</td>
      <td className="px-4 py-2.5 text-center font-mono text-amber-300">{kuat}</td>
      <td className="px-4 py-2.5 text-slate-400">{app}</td>
    </tr>
  );
}

function AggCondition({ title, desc, icon, active }: { title: string; desc: string; icon: string; active?: boolean }) {
  return (
    <div className={`rounded-xl p-3 border text-center ${active ? 'bg-cyan-900/20 border-cyan-700/40' : 'bg-slate-900/50 border-slate-700/30'}`}>
      <span className="text-2xl">{icon}</span>
      <h4 className={`text-sm font-bold mt-1 ${active ? 'text-cyan-400' : 'text-slate-300'}`}>{title}</h4>
      <p className="text-xs text-slate-400 mt-1">{desc}</p>
    </div>
  );
}

function StepCard({ step, title, items, color }: { step: number; title: string; items: string[]; color: string }) {
  const colors: Record<string, string> = {
    cyan: 'border-cyan-700/40 text-cyan-400 bg-cyan-900/10',
    amber: 'border-amber-700/40 text-amber-400 bg-amber-900/10',
    emerald: 'border-emerald-700/40 text-emerald-400 bg-emerald-900/10',
  };
  const badgeColors: Record<string, string> = {
    cyan: 'bg-cyan-500 text-white',
    amber: 'bg-amber-500 text-white',
    emerald: 'bg-emerald-500 text-white',
  };
  const dotColors: Record<string, string> = {
    cyan: 'bg-cyan-500',
    amber: 'bg-amber-500',
    emerald: 'bg-emerald-500',
  };
  return (
    <div className={`rounded-xl p-4 border ${colors[color]}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${badgeColors[color]}`}>TAHAP {step}</span>
        <h4 className={`text-sm font-bold ${colors[color].split(' ')[1]}`}>{title}</h4>
      </div>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <span className={`w-1.5 h-1.5 rounded-full ${dotColors[color]} mt-1.5 shrink-0`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StandardCard({ code, title }: { code: string; title: string }) {
  return (
    <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30">
      <p className="text-xs font-mono font-bold text-cyan-400 mb-1">{code}</p>
      <p className="text-xs text-slate-400">{title}</p>
    </div>
  );
}

function TipCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <h4 className="text-sm font-bold text-slate-200">{title}</h4>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function FaqItem({
  index,
  question,
  answer,
  expanded,
  onToggle,
}: {
  index: number;
  question: string;
  answer: string;
  expanded: number | null;
  onToggle: (i: number) => void;
}) {
  const isOpen = expanded === index;
  return (
    <div className={`rounded-xl border transition-colors ${isOpen ? 'bg-slate-900/60 border-cyan-700/40' : 'bg-slate-900/30 border-slate-700/30'}`}>
      <button
        onClick={() => onToggle(index)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <span className={`text-sm font-medium ${isOpen ? 'text-cyan-300' : 'text-slate-300'}`}>{question}</span>
        <svg
          className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : 'text-slate-500'}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          <p className="text-sm text-slate-400 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
