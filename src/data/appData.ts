export interface StickerConfig {
  id: string;
  type: 'smiley' | 'sunflower' | 'star' | 'cloud' | 'heart' | 'flower-pink';
  positionClass: string;
  scale?: number;
  rotation?: number;
}

export interface CollagePhoto {
  url: string;
  caption: string;
  rotation: number; // degrees
}

export interface OptionConfig {
  id: string;
  title: string;
  description: string;
  collage: CollagePhoto[]; // Photos shown when this option is chosen/hovered
}

export interface StepConfig {
  id: string;
  type: 'HERO' | 'INTERACTIVE' | 'FORM' | 'TRANSITION' | 'RESULT';
  title: string;
  subtitle?: string;
  buttonText?: string;
  question?: string;
  options?: OptionConfig[];
  duration?: number;
}

export interface AppDataConfig {
  theme: {
    bgSkyClass: string;
    primaryPink: string;
    primaryRed: string;
    accentBlue: string;
  };
  stickers: StickerConfig[];
  steps: StepConfig[];
  loveLetter: {
    sender: string;
    recipient: string;
    message: string;
    flowerBouquetUrl: string; // Beautiful illustration or picture of the flower
    moments: { url: string; caption: string }[];
  };
}

export const appData: AppDataConfig = {
  theme: {
    bgSkyClass: "bg-[#7ec8f8]",
    primaryPink: "#ffc0db",
    primaryRed: "#e60023",
    accentBlue: "#7ec8f8",
  },
  stickers: [
    { id: "st-smiley-1", type: "smiley", positionClass: "top-[15%] left-[5%]", scale: 1.2, rotation: -10 },
    { id: "st-smiley-2", type: "smiley", positionClass: "top-[12%] right-[25%]", scale: 1.1, rotation: 15 },
    { id: "st-smiley-3", type: "smiley", positionClass: "bottom-[22%] left-[12%]", scale: 1.3, rotation: 5 },
    { id: "st-smiley-4", type: "smiley", positionClass: "bottom-[12%] right-[8%]", scale: 1.2, rotation: -12 },
    { id: "st-smiley-5", type: "smiley", positionClass: "top-[48%] left-[24%]", scale: 0.9, rotation: 20 },
    { id: "st-sunflower-1", type: "sunflower", positionClass: "bottom-[42%] left-[2%]", scale: 1.4, rotation: -15 },
    { id: "st-sunflower-2", type: "sunflower", positionClass: "top-[25%] right-[2%]", scale: 1.3, rotation: 10 },
    { id: "st-star-1", type: "star", positionClass: "top-[4%] left-[30%]", scale: 1.0, rotation: 45 },
    { id: "st-star-2", type: "star", positionClass: "top-[8%] left-[10%]", scale: 0.8, rotation: 12 },
    { id: "st-star-3", type: "star", positionClass: "top-[14%] right-[3%]", scale: 1.1, rotation: -25 },
    { id: "st-star-4", type: "star", positionClass: "bottom-[35%] right-[8%]", scale: 0.9, rotation: 30 },
    { id: "st-star-5", type: "star", positionClass: "bottom-[8%] left-[35%]", scale: 1.2, rotation: 5 },
    { id: "st-cloud-1", type: "cloud", positionClass: "top-[5%] right-[45%]", scale: 1.5 },
    { id: "st-cloud-2", type: "cloud", positionClass: "bottom-[15%] right-[40%]", scale: 1.8 },
  ],
  steps: [
    {
      id: "step-hero",
      type: "HERO",
      title: "Bangga ❤️ Naura",
      subtitle: "Selamat datang di kuis spesial untuk pacar kesayanganku, Naura! 💖 Siap menguji kekompakan dan melihat kejutan manis dari cowokmu di akhir?",
      buttonText: "Mulai Kuis Cinta"
    },
    {
      id: "step-interactive-1",
      type: "INTERACTIVE",
      title: "1. Momen Terindah Kita ✨",
      question: "kencan mana sih yang paling bikin kamu happy?",
      options: [
        {
          id: "cozy-coffee",
          title: "Cozy Coffee Shop & Deep Talk",
          description: "Ngobrol santai dari hati ke hati, ditemani matcha latte hangat dan dengerin lagu favorit kita berdua.",
          collage: [
            {
              url: "/foto/videongopi.mp4",
              caption: "Dunia milik kita berdua ☕",
              rotation: -5
            },
            {
              url: "/foto/coffeshop.jpeg",
              caption: "Tertawa bareng hal receh",
              rotation: 6
            },
            {
              url: "/foto/coffeshop%20(2).jpeg",
              caption: "Saling mencuri pandang",
              rotation: -2
            }
          ]
        },
        {
          id: "adventure-drive",
          title: "Random Road Trip & Street Food",
          description: "Keliling kota random malam-malam, hunting jajanan kaki lima, dan nyanyi sekencang mungkin di kendaraan!",
          collage: [
            {
              url: "/foto/videongobroldimotor.mp4",
              caption: "Bergandengan menyusuri kota 🎒",
              rotation: -4
            },
            {
              url: "/foto/makansamakamu.jpeg",
              caption: "Makan sama kamu",
              rotation: 8
            },
            {
              url: "/foto/belanja.jpeg",
              caption: "anter belanja",
              rotation: -10
            }
          ]
        }
      ]
    },
    {
      id: "step-interactive-2",
      type: "INTERACTIVE",
      title: "2. Serunya Pacaran... 🧸",
      question: "Panggilan sayang mana nih yang paling bikin kamu meleyot?",
      options: [
        {
          id: "classic-sweet",
          title: "Panggilan Manis & Klasik",
          description: "Panggilan seperti 'Sayang', 'cantik', atau '' - sederhana tapi hangatnya langsung meresap ke hati setiap didengar. 🥰",
          collage: [
            {
              url: "/foto/foto%20but.jpeg",
              caption: "Genggaman tangan tulus 🤝",
              rotation: -6
            },
            {
              url: "/foto/WhatsApp%20Image%202026-05-31%20at%2022.29.08.jpeg",
              caption: "Senyuman manis penuh cinta 💕",
              rotation: 5
            }
          ]
        },
        {
          id: "unique-funny",
          title: "Panggilan Unik / Cuma Kita Yang Tahu",
          description: "Punya panggilan khusus nan lucu ciptaan kita berdua yang super menggemaskan dan punya cerita tersendiri! 🧸",
          collage: [
            {
              url: "/foto/WhatsApp Image 2026-05-31 at 22.29.391.jpeg",
              caption: "Muka jail nan gemas 🤪",
              rotation: -8
            },
            {
              url: "/foto/WhatsApp Image 2026-05-31 at 22.29.364.jpeg",
              caption: "Kebahagiaan tiada dua 🌟",
              rotation: 7
            }
          ]
        }
      ]
    },
    {
      id: "step-interactive-3",
      type: "INTERACTIVE",
      title: "3. Saat Kita Berdua... 🫂",
      question: "Pas kita lagi bareng, momen mana yang paling kamu rasain nyaman banget?",
      options: [
        {
          id: "silent-hug",
          title: "Duduk Teduh & Suasana Hangat",
          description: "Tidak perlu banyak sepatah kata pun dibicarakan, pelukan hangat kita sudah bisa mentransfer seluruh rasa cinta. 🤍",
          collage: [
            {
              url: "/foto/WhatsApp Image 2026-05-31 at 22.29.401.jpeg",
              caption: "Pelukan ternyaman di dunia 🫂",
              rotation: -4
            },
            {
              url: "/foto/WhatsApp Image 2026-05-31 at 22.29.292.jpeg",
              caption: "Saling bersandar hangat ✨",
              rotation: 6
            }
          ]
        },
        {
          id: "random-laugh",
          title: "Cerita Hal Random & Tertawa Lepas",
          description: "Ngobrol dari konspirasi luar angkasa sampai gosip lucu, bercanda konyol sampai mata berair karena bahagia! 🌻",
          collage: [
            {
              url: "/foto/WhatsApp%20Image%202026-05-31%20at%2022.29.23.jpeg",
              caption: "Canda tawa receh kita 😆",
              rotation: -7
            },
            {
              url: "/foto/WhatsApp%20Image%202026-05-31%20at%2022.29.232.jpeg",
              caption: "Senang ngobrol panjang lebar 💬",
              rotation: 8
            }
          ]
        }
      ]
    },
    {
      id: "step-essay",
      type: "FORM",
      title: "4. Sesuatu Dari Hati 💌",
    },
    {
      id: "step-transition",
      type: "TRANSITION",
      title: "Menyatukan Rasa... 💕",
      subtitle: "Lagi mengingat-ingat momen manis kita berdua... Tunggu sebentar ya sayang! 🥰"
    },
    {
      id: "step-result",
      type: "RESULT",
      title: "Ini Semua Untukmu, Sayang 💖",
      subtitle: "Surat tulus spesial ditambah bunga cantik dan foto-foto kebersamaan kita. Aku harap kamu suka ya! 💕"
    }
  ],
  loveLetter: {
    sender: "Bangga ",
    recipient: "Untuk Naura, Cintaku 🌸",
    message: "Naura sayang, terima kasih ya sudah selalu jadi alasan di balik setiap senyumanku.  Akhir-akhir ini aku banyak mikir tentang hubungan kita. Bukan karena ada masalah, tapi justru karena aku sadar betapa berartinya kamu buat aku. Ke depan, kita pasti bakal ketemu hari-hari di mana ego kita sama-sama tinggi atau salah paham. Tapi aku cuma mau kamu tahu, aku berkomitmen buat terus belajar nurunin ego, dengerin kamu, dan saling memaafkan. Makasih ya udah mau berjuang bareng aku sejauh ini! 💕  Love You, sayangku!",
    flowerBouquetUrl: "/foto/WhatsApp Image 2026-05-31 at 22.28.54.jpeg",
    moments: [
      {
        url: "/foto/foto%20berdua%20pertamakali.jpeg",
        caption: "Hari Pertama Kita ✨"
      },
      {
        url: "/foto/WhatsApp%20Image%202026-05-31%20at%2022.29.241.jpeg",
        caption: "Cantiknya akuuuu😊"
      },
      {
        url: "/foto/WhatsApp Image 2026-05-31 at 22.29.342.jpeg",
        caption: "gemoyyyy😊"
      },
      {
        url: "/foto/WhatsApp%20Image%202026-05-31%20at%2022.29.243.jpeg",
        caption: "Selalu Bersamamu 💞"
      }
    ]
  }
};
