// import icons
import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaDiscord,
} from 'react-icons/fa';
// import images
import AboutImg from '../src/assets/img/about/plate.png';
import ModelWhiteImg from '../src/assets/img/model-white.png';
import ModelBlackImg from '../src/assets/img/model-black.png';
import MenuImg1 from '../src/assets/img/menu/1.png';
import MenuImg2 from '../src/assets/img/menu/2.png';
import MenuImg3 from '../src/assets/img/menu/3.png';
import MenuImg4 from '../src/assets/img/menu/4.png';
import SignatureImg from '../src/assets/img/team/signature.png';
import ChefImg from '../src/assets/img/team/chef.png';
import Avatar1 from '../src/assets/img/testimonial/avatar1.png';
import Avatar2 from '../src/assets/img/testimonial/avatar2.png';
import Avatar3 from '../src/assets/img/testimonial/avatar3.png';


export const navData = [
  { href: '#home', name: 'Anasayfa' },
  { href: '#about', name: 'Hakkında' },
  { href: '#menu', name: 'Menü' },
  { href: '#team', name: 'Ekip' },
  { href: '#testimonials', name: 'Yorumlar' },
  { href: '#book a table', name: 'Rezervasyon' },
  { href: '#contact', name: 'İletişim' },
];

export const heroData = {
  pretitle: 'Geleneksel Türk Lezzetleri',
  title: 'Usta Kebap',
  subtitle:
    'Anadolu mutfağının eşsiz tatlarını modern sunumlarla buluşturuyoruz. Kahvaltıdan akşam yemeğine kadar her öğünde taptaze ve kaliteli lezzetler sizleri bekliyor.',
  btnText: 'Menüyü İncele',
};

export const socialData = [
  { href: '/', icon: <FaYoutube /> },
  { href: '/', icon: <FaFacebookF /> },
  { href: '/', icon: <FaInstagram /> },
  { href: '/', icon: <FaPinterestP /> },
  { href: '/', icon: <FaDiscord /> },
];

export const aboutData = {
  pretitle: 'Hikayemiz',
  title: 'Lezzetin Buluşma Noktası',
  subtitle:
    'Usta Kebap olarak yıllardır misafirlerimize sıcak bir aile ortamında, özenle hazırlanan Türk mutfağının seçkin lezzetlerini sunuyoruz. Taze malzemeler, geleneksel tarifler ve güler yüzlü hizmet anlayışımız ile unutulmaz bir yemek deneyimi yaşatıyoruz.',
  btnText: 'Daha Fazla',
  image: AboutImg,
};

export const menuData = {
  title: 'Öne Çıkan Lezzetler',
  subtitle: 'Şefimizin özenle hazırladığı en sevilen yemekler',
  modelImg: ModelWhiteImg,
  btnText: 'Tüm Menüyü Gör',
  menuItems: [
    {
      image: MenuImg1,
      name: 'İskender Kebap',
      price: '520 ₺',
      description: 'Tereyağlı sos, yoğurt ve ince dilim dana etiyle servis edilir.',
    },
    {
      image: MenuImg2,
      name: 'Adana Kebap',
      price: '480 ₺',
      description: 'Közlenmiş domates, biber ve lavaş eşliğinde.',
    },
    {
      image: MenuImg3,
      name: 'Karışık Izgara',
      price: '690 ₺',
      description: 'Adana, tavuk şiş, köfte ve pirzola çeşitleri.',
    },
    {
      image: MenuImg4,
      name: 'Künefe',
      price: '240 ₺',
      description: 'Hatay usulü sıcak künefe ve dondurma ile servis edilir.',
    },
  ],
};

export const teamData = {
  pretitle: 'Şefimiz',
  title: 'Mutfağımızın Ustası',
  sub1:
    'Yılların deneyimine sahip şefimiz, Türk mutfağının geleneksel tariflerini modern dokunuşlarla hazırlamaktadır.',
  sub2:
    'Her tabakta kalite, lezzet ve hijyeni ön planda tutarak misafirlerimize unutulmaz bir gastronomi deneyimi sunuyoruz.',
  name: 'Mehmet Usta',
  occupation: 'Baş Aşçı',
  signatureImg: SignatureImg,
  chefImg: ChefImg,
};

export const testimonialData = {
  title: "Misafirlerimiz Ne Diyor?",
  subtitle: "Binlerce mutlu misafir",
  modelImg: ModelWhiteImg,
  slider: [
    {
      message:
        'Yemekler gerçekten harikaydı. Özellikle İskender Kebap favorimiz oldu.',
      image: Avatar1,
      name: 'Ahmet Türk',
     
    },
    {
      message:
        'Güler yüzlü personel ve çok temiz bir ortam.',
      image: Avatar2,
      name: 'Hakan Topan',
     
    },
    {
      message:
        'Ailece gelebileceğiniz kaliteli bir restoran.',
      image: Avatar3,
      name: 'Ali Haydar',
      
    },
  ],
};

export const reservationData = {
  title: 'Masa Rezervasyonu',
  subtitle:
    'Hemen rezervasyon yaparak sevdiklerinizle birlikte unutulmaz bir lezzet deneyimi yaşayın.',
  modelImg: ModelBlackImg,
  btnText: 'Rezervasyon Yap',
};

export const newsletterData = {
  title: 'Kampanyaları Kaçırmayın',
  subtitle: 'Yeni menüler ve özel indirimlerden ilk siz haberdar olun.',
  placeholder: 'E-posta adresiniz',
  btnText: 'Abone Ol',
};

export const footerData = {
 contact: {
  title: 'İletişim',
  address: 'Bağdat Caddesi No:145 Kadıköy / İstanbul',
  phone: '+90 (212) 555 55 55',
},
  hours: {
    title: 'Çalışma Saatleri',
    program: [
      {
        days: 'Pazartesi - Cuma',
        hours: '09:00 - 22:00',
      },
      {
        days: 'Cumartesi - Pazar',
        hours: '09:00 - 23:00',
      },
    ],
  },
  social: {
    title: 'Sosyal Medya',
    icons: [
      { href: '/', icon: <FaYoutube /> },
      { href: '/', icon: <FaFacebookF /> },
      { href: '/', icon: <FaInstagram /> },
      { href: '/', icon: <FaPinterestP /> },
      { href: '/', icon: <FaDiscord /> },
    ],
  },
};
