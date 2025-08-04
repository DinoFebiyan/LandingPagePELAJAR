import { tw } from 'twind';
import Check from '@/constants/svg/check.svg';

const FeatureSection = () => (
  <section className={tw(`bg-white pb-6`)}>
    <div className={tw(`max-w-7xl mx-auto p-4 sm:p-6 lg:p-8`)}>
      <div className={tw(`container mx-auto px-6 p-6 bg-white`)}>
        <div className={tw(`mb-16 text-center`)}>
          <h4 className={tw(`text-base text-indigo-600 font-semibold tracking-wide uppercase`)}>Fitur</h4>
          <p className={tw(`mt-2 text-5xl lg:text-7xl font-bold tracking-tight text-gray-900`)}>
          Solusi Cerdas untuk Pelaporan Jalan Rusak
          </p>
        </div>
        <div className={tw(`flex flex-wrap my-12`)}>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r lg:w-1/3 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Deteksi Otomatis Kerusakan</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
            Sistem mampu mengenali jenis kerusakan jalan secara otomatis menggunakan teknologi YOLOv8.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 lg:w-1/3 lg:border-r p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}> Pelacakan Lokasi Akurat</div>
            </div>
            <p className={tw(`leading-loose text-gray-500 `)}>
            Laporan pengguna langsung dikaitkan dengan titik koordinat GPS secara presisi, membantu pihak terkait mengetahui lokasi kerusakan jalan.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r lg:w-1/3 lg:border-r-0 p-8`)}>
            <div className="flex items-center mb-6">
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>SPK untuk Prioritas Perbaikan</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
            Dilengkapi dengan metode ANP-TOPSIS untuk menentukan prioritas penanganan jalan rusak secara objektif.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 lg:w-1/3 lg:border-r lg:border-b-0 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}> Notifikasi Real-time</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
            Pengguna akan menerima update otomatis terkait progres laporan mereka hingga perbaikan selesai.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r md:border-b-0 lg:w-1/3 lg:border-b-0 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Terintegrasi dengan Instansi Terkait</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
            Bekerja sama dengan dinas PUPR, KOMINFO, dan instansi daerah,  memastikan proses tindak lanjut dan perbaikan berjalan secara efektif dan terkoordinasi.
            </p>
          </div>
          <div className={tw(`w-full md:w-1/2 lg:w-1/3 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Interaksi Dua Arah</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
            Pengguna dapat memberikan tanggapan atau umpan balik setelah perbaikan dilakukan untuk meningkatkan kualitas layanan.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeatureSection;
