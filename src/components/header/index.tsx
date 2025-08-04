import { tw, css } from 'twind/css';
import Button from '@/components/button';

const headerStyle = css`
  background-color: #ffffff;
  min-height: calc(100vh - 6rem);
`;

const Header = () => (
  <header className={tw(headerStyle)}>
    <div className={tw(`max-w-4xl mx-auto py-16 px-14 sm:px-6 lg:px-8`)}>
      <h1 className={tw(`font-sans font-bold text-4xl md:text-5xl lg:text-8xl text-center leading-snug text-gray-800`)}>
        Laporkan Jalan Rusak dengan Mudah dan Efektif!
      </h1>
      <div className={tw(`max-w-xl mx-auto`)}>
        <p className={tw(`mt-10 text-gray-500 text-center text-xl lg:text-3xl`)}>
          Gunakan PELAJAR untuk melaporkan kerusakan jalan dengan foto dan lokasi anda.
        </p>
      </div>
      <div className={tw(`mt-10 flex justify-center items-center w-full mx-auto`)}>
        <a href="https://desain-pelaporan-jalan.vercel.app/dashboard/new-report" target="_blank" rel="noopener noreferrer">
          <Button primary>Lapor Sekarang</Button>
        </a>
        <span className={tw(`mx-2`)}>atau</span>
        <Button>Pelajari fitur kami</Button>
      </div>
    </div>
    <div className={tw(`flex justify-center w-full`)}>
      <div className={tw(`mt-4 w-full`)}>
        <p className={tw(`font-mono uppercase text-center font-medium text-sm text-gray-600`)}>Berkolaborasi Bersama</p>
        <div className={tw(`flex items-center justify-center mx-auto flex-wrap`)}>
          <img 
            src="/images/pupr.png" 
            alt="PUPR" 
            className={tw(`m-8`)} 
            width={120} 
            height={120}
            style={{ objectFit: 'contain' }}
          />
          <img 
            src="/images/Yolo.png" 
            alt="Yolo" 
            className={tw(`m-8`)} 
            width={250} 
            height={120}
            style={{ objectFit: 'contain' }}
          />
          <img 
            src="/images/KOMINFO.png" 
            alt="KOMINFO" 
            className={tw(`m-8`)} 
            width={120} 
            height={120}
            style={{ objectFit: 'contain' }}
          />
        </div>
      </div>
    </div>
  </header>
);

export default Header;
