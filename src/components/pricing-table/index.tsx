import { tw } from 'twind';
import Check from '@/constants/svg/check.svg';
import Button from '@/components/button';

const features = [
  `Akses ke fitur pelaporan jalan rusak`,
  `Notifikasi real-time perubahan status laporan`,
  `Kemudahan melaporkan kerusakan jalan`,
  `Dukungan komunitas pelapor jalan rusak`,
  `Foto jalan rusak langsung dari lokasi`,
  `Deteksi lokasi otomatis via GPS`,
  `Pantau status penanganan`,
  `Laporkan dengan cepat dan efisien`,
];

const PricingTable = () => (
  <section className={tw(`bg-gradient-to-b from-gray-100 to-white shadow-inner pt-12`)}>
    <div className={tw(`relative max-w-7xl mx-auto mb-24`)}>
      <div className={tw(`overflow-hidden lg:max-w-none lg:flex`)}>
        <div className={tw(`py-8 px-6 md:px-0 lg:flex-shrink-1`)}>
          <h2 className={tw(`text-4xl lg:text-7xl font-bold text-gray-800 mb-12`)}>Daftar Menjadi Pelapor</h2>
          <p className={tw(`mt-6 text-base leading-6 text-gray-500`)}>
            Gabung komunitas pelapor jalan rusak dan bantu ciptakan lingkungan yang lebih aman.
          </p>
          <div className={tw(`mt-8`)}>
            <div className={tw(`flex items-center`)}>
              <h3
                className={tw(
                  `flex-shrink-0 pr-4 text-sm leading-5
                tracking-wider font-semibold uppercase text-indigo-600`,
                )}
              >
                Apa yang akan anda dapatkan
              </h3>
              <div className={tw(`flex-1 border-t-2 border-gray-200`)} />
            </div>
            <ul className={tw(`mt-8 lg:grid lg:grid-cols-2`)}>
              {features.map((feature) => (
                <li className={tw(`flex items-center lg:col-span-1`)} key={feature}>
                  <div className={tw(`flex-shrink-0`)}>
                    <Check className={tw(`h-8 w-8 mr-3 mb-1`)} />
                  </div>
                  <p className={tw(`text-gray-600`)}>{feature}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className={tw(
            `py-8 px-6 text-center lg:flex-shrink-0
            lg:flex lg:flex-col lg:justify-center lg:p-12`,
          )}
        >
          <p className={tw(`text-lg font-medium text-gray-800`)}>Satu laporanmu, Membantu banyak orang</p>
          <div className={tw(`my-4 flex items-center justify-center text-6xl leading-none font-bold text-gray-800`)}>
            Laporkan Sekarang!
          </div>
          <a href="https://desain-pelaporan-jalan.vercel.app/dashboard/new-report" target="_blank" rel="noopener noreferrer">
            <Button primary modifier="mt-6">
              Mulai Melapor
            </Button>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default PricingTable;
