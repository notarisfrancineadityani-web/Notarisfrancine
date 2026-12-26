export type Language = 'en' | 'id';

export const OFFICE_IDENTITY = {
  officialName: 'Francine Adityani, SH, MCL (Cantab), MKn',
  address:
    'Jl Ciputat Raya No 2C (Ruko Huk Buana), Pondok Pinang, Kebayoran Lama, Jakarta Selatan 12310',
  workArea: 'DKI Jakarta',
  phoneDisplay: '+62 811-960-593',
  phoneHref: '+62811960593',
  whatsappUrl: 'https://wa.me/62811960593',
  email: 'Notarisfrancine@gmail.com',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl+Ciputat+Raya+No+2C+Ruko+Huk+Buana+Pondok+Pinang+Kebayoran+Lama+Jakarta+Selatan+12310&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl+Ciputat+Raya+No+2C+Ruko+Huk+Buana+Pondok+Pinang+Kebayoran+Lama+Jakarta+Selatan+12310',
  interiorImagePath: '/src/assets/images/notary_office_interior_1798112920874.jpg',
  logoUrl:
    'https://res.cloudinary.com/di6ziqvtp/image/upload/v1798260761/91483420-ebd0-4254-b943-4f24c03617fb.png',
} as const;

export interface EducationItem {
  year: string;
  institution: string;
  degree: string;
  distinction: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    year: '2022',
    institution: 'Faculty of Law, Universitas Indonesia',
    degree: 'Magister Kenotariatan',
    distinction: 'top of class',
  },
  {
    year: '2017',
    institution: 'Faculty of Law, University of Cambridge',
    degree: 'Master of Corporate Law',
    distinction: 'first class',
  },
  {
    year: '2015',
    institution: 'Faculty of Law, Universitas Pelita Harapan',
    degree: 'Bachelor of Laws',
    distinction: 'magna cum laude',
  },
];

export interface HeroSlide {
  src: string;
  photographer: string;
  license: string;
  label: Record<Language, string>;
  alt: Record<Language, string>;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/images/culture/tari-pendet.jpg',
    photographer: 'Christopher Michel',
    license: 'CC BY 2.0',
    label: {
      en: 'Tari Pendet, Bali',
      id: 'Tari Pendet, Bali',
    },
    alt: {
      en: 'Balinese dancers performing traditional Tari Pendet in golden headdresses',
      id: 'Penari Bali membawakan Tari Pendet tradisional dengan mahkota keemasan',
    },
    objectPosition: 'center 15%',
  },
  {
    src: '/assets/images/culture/memainkan-gamelan.jpg',
    photographer: 'Candra Firmansyah',
    license: 'CC BY-SA 4.0',
    label: {
      en: 'Traditional Gamelan, Java',
      id: 'Gamelan Tradisional, Jawa',
    },
    alt: {
      en: 'Elder Javanese musician in traditional attire playing gamelan with bronze gong behind him',
      id: 'Pemusik Jawa sepuh berbusana adat memainkan gamelan dengan gong perunggu di latar belakang',
    },
    objectPosition: 'center 25%',
  },
];

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export type DocumentCategory = 'Notaris' | 'PPAT';

export interface DocumentChecklist {
  id: string;
  category: DocumentCategory;
  title: string;
  items: string[];
}

export interface OpeningHourRow {
  days: string;
  hours: string;
  closed?: boolean;
}

export interface LocaleContent {
  meta: {
    title: string;
  };
  officeTitle: string;
  logoAlt: string;
  nav: NavItem[];
  header: {
    mainNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageAria: string;
  };
  hero: {
    eyebrowTop: string;
    eyebrowBottom: string;
    emphasis: string;
    cta: string;
    photoCreditPrefix: string;
    prevSlideAria: string;
    nextSlideAria: string;
    slideLabel: (current: number, total: number) => string;
  };
  profile: {
    title: string;
    introPrefix: string;
    introMiddle: string;
    introSuffix: string;
    paragraphs: string[];
    educationTitle: string;
    imageAlt: string;
    fallbackAria: string;
    fallbackLocation: string;
  };
  services: {
    title: string;
    intro: string;
    notaris: {
      heading: string;
      subtitle: string;
      items: ServiceItem[];
    };
    ppat: {
      heading: string;
      subtitle: string;
      items: ServiceItem[];
    };
  };
  documents: {
    title: string;
    intro: string;
    filterAria: string;
    filters: {
      all: string;
      notaris: string;
      ppat: string;
    };
    categoryLabels: Record<DocumentCategory, string>;
    checklists: DocumentChecklist[];
    noteLabel: string;
    noteText: string;
  };
  contact: {
    title: string;
    intro: string;
    addressLabel: string;
    copyAddress: string;
    addressCopied: string;
    openMaps: string;
    workAreaLabel: string;
    phoneLabel: string;
    whatsappCta: string;
    emailLabel: string;
    hoursLabel: string;
    openingHours: OpeningHourRow[];
    mapTitle: string;
  };
  heritage: {
    eyebrow: string;
    title: string;
    intro: string;
    items: {
      src: string;
      alt: string;
      title: string;
      description: string;
      objectPosition?: string;
    }[];
  };
  process: {
    title: string;
    intro: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  footer: {
    navAria: string;
  };
}

export const TRANSLATIONS: Record<Language, LocaleContent> = {
  en: {
    meta: {
      title: 'Office of Notary & Land Deed Official (PPAT) — Francine Adityani, SH, MCL (Cantab), MKn',
    },
    officeTitle: 'Office of Notary & PPAT',
    logoAlt: `Logo of Office of Notary & PPAT ${OFFICE_IDENTITY.officialName}`,
    nav: [
      { label: 'Profile', href: '#profil' },
      { label: 'Services', href: '#layanan' },
      { label: 'Documents', href: '#dokumen' },
      { label: 'Contact', href: '#kontak' },
    ],
    header: {
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageAria: 'Select language',
    },
    hero: {
      eyebrowTop: 'OFFICE OF NOTARY & PPAT',
      eyebrowBottom: 'SERVING DKI JAKARTA',
      emphasis: 'FRANCINE ADITYANI',
      cta: 'Contact Office',
      photoCreditPrefix: 'Photographed by',
      prevSlideAria: 'Previous cultural photograph',
      nextSlideAria: 'Next cultural photograph',
      slideLabel: (current, total) => `Slide ${current} of ${total}`,
    },
    profile: {
      title: 'Profile',
      introPrefix: 'The',
      introMiddle: 'performs duties as a public official with jurisdiction covering',
      introSuffix: 'with offices in Pondok Pinang, Kebayoran Lama, South Jakarta.',
      paragraphs: [
        'Our office provides authentic notarial deeds and related notarial services in accordance with the authority of a Notary, as well as deeds for the transfer and encumbrance of land and building rights in accordance with the authority of a Land Deed Official (PPAT) under applicable Indonesian law.',
        'This website serves as a general information resource covering our scope of services, commonly required documents, office location, and contact channels.',
      ],
      educationTitle: 'Education',
      imageAlt: 'Consultation room with warm cream tones and dark wood accents',
      fallbackAria: 'Office interior illustration',
      fallbackLocation: 'Pondok Pinang, South Jakarta',
    },
    services: {
      title: 'Services',
      intro:
        'Our scope of services is divided into the authorities of a Notary and a Land Deed Official (PPAT) in accordance with prevailing laws and regulations.',
      notaris: {
        heading: 'Notary',
        subtitle: 'Authentic deeds and civil legal document services.',
        items: [
          {
            title: 'Establishment of PT, CV, Foundations, and Associations',
            description:
              'Drafting deeds of establishment for business and legal entities, as well as amendments to articles of association in compliance with applicable regulations.',
          },
          {
            title: 'Deeds of Agreement',
            description:
              'Drafting and executing various civil agreements, including lease agreements, cooperation agreements, and other commercial or private contracts.',
          },
          {
            title: 'Legalization',
            description:
              'Authentication of private documents signed by the parties in the presence of the Notary, with official verification of signatures and date.',
          },
          {
            title: 'Waarmerking',
            description:
              'Registration and recording of previously signed private documents in the official Notary register book.',
          },
        ],
      },
      ppat: {
        heading: 'PPAT (Land Deed Official)',
        subtitle: 'Deeds concerning legal acts involving land and building rights.',
        items: [
          {
            title: 'Sale and Purchase Deed (AJB)',
            description:
              'Execution of an authentic deed serving as legal proof of the transfer of land and/or building rights through a sale and purchase transaction.',
          },
          {
            title: 'Deed of Grant (Akta Hibah)',
            description:
              'Execution of a deed transferring land and/or building rights without consideration during the lifetime of the grantor.',
          },
          {
            title: 'Deed of Exchange (Akta Tukar-Menukar)',
            description:
              'Execution of a deed for the mutual exchange of land and/or building rights between the parties.',
          },
          {
            title: 'Deed of Division of Joint Rights (APHB)',
            description:
              'Execution of a deed dividing jointly held land and/or building rights into individual ownership as agreed by the co-owners or heirs.',
          },
          {
            title: 'Deed of Granting Mortgage Rights (APHT)',
            description:
              'Execution of a deed establishing a security right (Hak Tanggungan) over land as collateral for debt repayment to a creditor.',
          },
        ],
      },
    },
    documents: {
      title: 'Documents to Prepare',
      intro:
        'Below is a general overview of documents commonly required for each primary service.',
      filterAria: 'Filter document checklists by category',
      filters: {
        all: 'All',
        notaris: 'Notary',
        ppat: 'PPAT',
      },
      categoryLabels: {
        Notaris: 'Notary',
        PPAT: 'PPAT',
      },
      checklists: [
        {
          id: 'pendirian-pt',
          category: 'Notaris',
          title: 'Establishment of a Limited Liability Company (PT)',
          items: [
            'ID card (KTP) and Tax ID (NPWP) of all founders, directors, and commissioners.',
            'Family Card (KK) of the person in charge or president director.',
            'Proposed company name and business activities under Indonesian business classification (KBLI).',
            'Details of authorized capital, paid-up capital, and shareholding structure.',
            'Complete company domicile address and supporting domicile documents if required.',
          ],
        },
        {
          id: 'pendirian-cv',
          category: 'Notaris',
          title: 'Establishment of a Limited Partnership (CV)',
          items: [
            'ID card (KTP) and Tax ID (NPWP) of active (managing) and passive (limited) partners.',
            'Family Card (KK) of the active partner.',
            'Proposed CV name, line of business, division of responsibilities, and capital contribution.',
            'Domicile address of the CV.',
          ],
        },
        {
          id: 'yayasan-perkumpulan',
          category: 'Notaris',
          title: 'Establishment of Foundations & Associations',
          items: [
            'ID card (KTP) and Tax ID (NPWP) of founders, patrons, executives, and supervisors.',
            'Proposed name of the foundation or association along with its purpose and objectives.',
            'Details of segregated initial assets (for foundations).',
            'Complete domicile address of the institution.',
          ],
        },
        {
          id: 'akta-perjanjian',
          category: 'Notaris',
          title: 'Deeds of Agreement',
          items: [
            'ID card (KTP) and Tax ID (NPWP) of each party executing the agreement.',
            'Corporate identity documents and required corporate approvals, if a party is a legal entity.',
            'Proof of ownership of the subject matter or supporting documents relevant to the agreement.',
            'Key commercial terms agreed upon by the parties.',
          ],
        },
        {
          id: 'legalisasi-waarmerking',
          category: 'Notaris',
          title: 'Legalization & Waarmerking',
          items: [
            'Original private document or letter to be legalized or registered.',
            'Original valid ID card (KTP) or official identification of the signatories (for legalization, all parties must appear and sign before the Notary).',
            'Supporting authority documents if acting on behalf of another individual or legal entity.',
          ],
        },
        {
          id: 'ajb',
          category: 'PPAT',
          title: 'Sale and Purchase Deed (AJB)',
          items: [
            'Original land title certificate.',
            'Latest property tax notice (SPPT) and proof of PBB payment.',
            'ID card (KTP), Family Card (KK), and Tax ID (NPWP) of both seller and buyer.',
            'Marriage certificate and spousal consent letter, if the property is marital joint property.',
            'Proof of settlement of applicable taxes (PPh and BPHTB) under prevailing tax regulations.',
            'Agreed transaction value and proof of payment, if available.',
          ],
        },
        {
          id: 'hibah-tukar-menukar',
          category: 'PPAT',
          title: 'Deed of Grant & Deed of Exchange',
          items: [
            'Original land title certificate of the property being granted or exchanged.',
            'Latest property tax notice (SPPT) and proof of PBB payment.',
            'ID card (KTP), Family Card (KK), and Tax ID (NPWP) of all relevant parties.',
            'Birth certificate or proof of family relationship (where relevant for a grant).',
            'Marriage certificate and spousal or heir consent as required by law.',
            'Relevant tax documents concerning the transfer of land and building rights.',
          ],
        },
        {
          id: 'aphb',
          category: 'PPAT',
          title: 'Deed of Division of Joint Rights (APHB)',
          items: [
            'Original land title certificate.',
            'Latest property tax notice (SPPT) and proof of PBB payment.',
            'ID card (KTP), Family Card (KK), and Tax ID (NPWP) of all joint holders or heirs.',
            'Certificate of inheritance or other basis of joint ownership.',
            'Statement or mutual agreement on the division of rights from all concerned parties.',
          ],
        },
        {
          id: 'apht',
          category: 'PPAT',
          title: 'Deed of Granting Mortgage Rights (APHT)',
          items: [
            'Original land title certificate to be pledged as collateral.',
            'Credit facility agreement or underlying loan agreement.',
            'ID card (KTP), Family Card (KK), Tax ID (NPWP) of the mortgagor and spousal consent where required.',
            'Identification and power of attorney or corporate authority of the creditor.',
            'Latest property tax notice (SPPT) and proof of PBB payment.',
          ],
        },
      ],
      noteLabel: 'Note: ',
      noteText:
        'The document checklists above are general in nature and may vary depending on the specific legal transaction, the circumstances of the parties, and prevailing laws and regulations.',
    },
    contact: {
      title: 'Contact',
      intro: 'Office address, operating hours, and correspondence channels.',
      addressLabel: 'Office Address',
      copyAddress: 'Copy address',
      addressCopied: 'Address copied',
      openMaps: 'Open in Google Maps',
      workAreaLabel: 'Work Area',
      phoneLabel: 'Phone / WhatsApp',
      whatsappCta: 'Contact via WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Operating Hours',
      openingHours: [
        { days: 'Monday - Friday', hours: '09.00 - 17.00' },
        { days: 'Saturday - Sunday', hours: 'Closed', closed: true },
      ],
      mapTitle: `Location map of Office of Notary & PPAT ${OFFICE_IDENTITY.officialName}`,
    },
    heritage: {
      eyebrow: 'Heritage & Values',
      title: 'Rooted in Indonesian Craftsmanship & Integrity',
      intro:
        'Just as traditional Indonesian artistry endures through patience, balance, and precision, every notarial deed is prepared with utmost care and respect for the law.',
      items: [
        {
          src: '/assets/images/heritage/batik-cirebon.jpg',
          alt: 'Batik artisan carefully applying hot wax with a canting tool in Cirebon',
          title: 'Precision & Authenticity',
          description:
            'Like hand-drawn Batik Tulis, every clause and legal instrument is crafted with meticulous detail to ensure authenticity and lasting certainty.',
          objectPosition: 'center 20%',
        },
        {
          src: '/assets/images/heritage/gong.jpg',
          alt: 'Traditional musician seated among bronze gamelan gongs',
          title: 'Harmony & Agreement',
          description:
            'Inspired by the resonance of traditional Gamelan, our office fosters balanced understanding and lawful consensus among all parties.',
          objectPosition: 'center 35%',
        },
        {
          src: '/assets/images/heritage/tari-saman.jpg',
          alt: 'Traditional Tari Saman dancers from Aceh performing in synchronized unison',
          title: 'Order & Public Trust',
          description:
            'Reflecting the unity and discipline of Nusantara heritage, we uphold impartiality, confidentiality, and public trust in every duty.',
          objectPosition: 'center 20%',
        },
      ],
    },
    process: {
      title: 'Service Process',
      intro:
        'A clear, orderly workflow so every legal transaction proceeds smoothly from initial inquiry to final deed.',
      steps: [
        {
          number: '01',
          title: 'Initial Consultation',
          description:
            'Discuss your legal needs, confirm the appropriate deed or service, and receive general document guidance.',
        },
        {
          number: '02',
          title: 'Document Review',
          description:
            'Our office verifies completeness, identities, and supporting records prior to drafting.',
        },
        {
          number: '03',
          title: 'Drafting & Signing',
          description:
            'Deeds are prepared in accordance with prevailing law and read and signed before the Notary / PPAT.',
        },
        {
          number: '04',
          title: 'Completion & Collection',
          description:
            'Registration and finalization are completed, and official deed copies are ready for collection.',
        },
      ],
    },
    footer: {
      navAria: 'Footer navigation',
    },
  },
  id: {
    meta: {
      title: 'Kantor Notaris & PPAT — Francine Adityani, SH, MCL (Cantab), MKn',
    },
    officeTitle: 'Kantor Notaris & PPAT',
    logoAlt: `Logo Kantor Notaris & PPAT ${OFFICE_IDENTITY.officialName}`,
    nav: [
      { label: 'Profil', href: '#profil' },
      { label: 'Layanan', href: '#layanan' },
      { label: 'Dokumen', href: '#dokumen' },
      { label: 'Kontak', href: '#kontak' },
    ],
    header: {
      mainNavAria: 'Navigasi utama',
      mobileNavAria: 'Navigasi seluler',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      languageAria: 'Pilih bahasa',
    },
    hero: {
      eyebrowTop: 'KANTOR NOTARIS & PPAT',
      eyebrowBottom: 'WILAYAH KERJA DKI JAKARTA',
      emphasis: 'FRANCINE ADITYANI',
      cta: 'Hubungi Kantor',
      photoCreditPrefix: 'Foto oleh',
      prevSlideAria: 'Foto budaya sebelumnya',
      nextSlideAria: 'Foto budaya berikutnya',
      slideLabel: (current, total) => `Foto ${current} dari ${total}`,
    },
    profile: {
      title: 'Profil',
      introPrefix: '',
      introMiddle: 'menjalankan tugas jabatan sebagai pejabat umum dengan wilayah kerja',
      introSuffix: 'berkantor di Pondok Pinang, Kebayoran Lama, Jakarta Selatan.',
      paragraphs: [
        'Pelayanan kantor mencakup pembuatan akta autentik dan layanan kenotariatan lainnya sesuai kewenangan Notaris, serta pembuatan akta peralihan dan pembebanan hak atas tanah maupun bangunan sesuai kewenangan Pejabat Pembuat Akta Tanah (PPAT) berdasarkan peraturan perundang-undangan yang berlaku.',
        'Situs ini disusun sebagai sarana informasi umum mengenai jenis layanan, gambaran dokumen yang lazim disiapkan, lokasi kantor, dan saluran kontak.',
      ],
      educationTitle: 'Pendidikan',
      imageAlt: 'Ruang konsultasi bernuansa krem dan kayu gelap',
      fallbackAria: 'Ilustrasi ruang kantor',
      fallbackLocation: 'Pondok Pinang, Jakarta Selatan',
    },
    services: {
      title: 'Layanan',
      intro:
        'Lingkup layanan terbagi ke dalam kewenangan Notaris dan Pejabat Pembuat Akta Tanah (PPAT) sesuai ketentuan hukum yang berlaku.',
      notaris: {
        heading: 'Notaris',
        subtitle: 'Akta autentik dan layanan dokumen hukum keperdataan.',
        items: [
          {
            title: 'Pendirian PT, CV, Yayasan, dan Perkumpulan',
            description:
              'Pembuatan akta pendirian badan usaha maupun badan hukum beserta penyesuaian anggaran dasar sesuai ketentuan yang berlaku.',
          },
          {
            title: 'Akta Perjanjian',
            description:
              'Perumusan dan pengesahan berbagai perjanjian keperdataan, seperti perjanjian sewa-menyewa, kerja sama, dan perjanjian lainnya.',
          },
          {
            title: 'Legalisasi',
            description:
              'Pengesahan surat di bawah tangan dengan penandatanganan para pihak di hadapan Notaris dan pencatatan tanggal surat.',
          },
          {
            title: 'Waarmerking',
            description:
              'Pendaftaran dan pembukuan surat di bawah tangan yang telah ditandatangani sebelumnya ke dalam buku khusus Notaris.',
          },
        ],
      },
      ppat: {
        heading: 'PPAT',
        subtitle: 'Akta perbuatan hukum mengenai hak atas tanah dan bangunan.',
        items: [
          {
            title: 'Akta Jual Beli (AJB)',
            description:
              'Pembuatan akta autentik sebagai bukti peralihan hak atas tanah dan/atau bangunan akibat transaksi jual beli.',
          },
          {
            title: 'Akta Hibah',
            description:
              'Pembuatan akta peralihan hak atas tanah dan/atau bangunan yang diberikan tanpa imbalan semasa hidup pemberi hibah.',
          },
          {
            title: 'Akta Tukar-Menukar',
            description:
              'Pembuatan akta untuk peralihan hak atas tanah dan/atau bangunan yang saling dipertukarkan oleh para pihak.',
          },
          {
            title: 'Akta Pembagian Hak Bersama (APHB)',
            description:
              'Pembuatan akta yang membagi hak bersama atas tanah dan/atau bangunan menjadi hak milik perseorangan sesuai kesepakatan.',
          },
          {
            title: 'Akta Pemberian Hak Tanggungan (APHT)',
            description:
              'Pembuatan akta pembebanan hak tanggungan atas tanah sebagai jaminan pelunasan utang tertentu kepada kreditur.',
          },
        ],
      },
    },
    documents: {
      title: 'Dokumen yang Perlu Disiapkan',
      intro:
        'Berikut gambaran umum dokumen yang lazim diperlukan untuk setiap jenis layanan utama.',
      filterAria: 'Saring daftar dokumen berdasarkan kategori',
      filters: {
        all: 'Semua',
        notaris: 'Notaris',
        ppat: 'PPAT',
      },
      categoryLabels: {
        Notaris: 'Notaris',
        PPAT: 'PPAT',
      },
      checklists: [
        {
          id: 'pendirian-pt',
          category: 'Notaris',
          title: 'Pendirian Perseroan Terbatas (PT)',
          items: [
            'Kartu Tanda Penduduk (KTP) dan NPWP seluruh pendiri, direksi, serta komisaris.',
            'Kartu Keluarga (KK) penanggung jawab atau direktur utama.',
            'Usulan nama perseroan dan bidang usaha sesuai klasifikasi baku usaha.',
            'Data modal dasar, modal ditempatkan, dan komposisi kepemilikan saham.',
            'Alamat lengkap tempat kedudukan perseroan beserta dokumen domisili apabila diperlukan.',
          ],
        },
        {
          id: 'pendirian-cv',
          category: 'Notaris',
          title: 'Pendirian Persekutuan Komanditer (CV)',
          items: [
            'KTP dan NPWP sekutu aktif (pengurus) dan sekutu pasif (komanditer).',
            'Kartu Keluarga (KK) sekutu aktif.',
            'Rencana nama CV, bidang usaha, serta pembagian tugas dan modal.',
            'Alamat tempat kedudukan CV.',
          ],
        },
        {
          id: 'yayasan-perkumpulan',
          category: 'Notaris',
          title: 'Pendirian Yayasan & Perkumpulan',
          items: [
            'KTP dan NPWP pendiri, pembina, pengurus, dan pengawas.',
            'Rencana nama yayasan atau perkumpulan serta maksud dan tujuannya.',
            'Rincian kekayaan awal yang dipisahkan (untuk yayasan).',
            'Alamat lengkap tempat kedudukan lembaga.',
          ],
        },
        {
          id: 'akta-perjanjian',
          category: 'Notaris',
          title: 'Akta Perjanjian',
          items: [
            'KTP dan NPWP masing-masing pihak yang menandatangani perjanjian.',
            'Dokumen identitas badan hukum beserta persetujuan organ perusahaan, apabila pihak merupakan badan hukum.',
            'Bukti kepemilikan objek perjanjian atau dokumen pendukung lain sesuai substansi kesepakatan.',
            'Pokok-pokok kesepakatan yang telah disetujui para pihak.',
          ],
        },
        {
          id: 'legalisasi-waarmerking',
          category: 'Notaris',
          title: 'Legalisasi & Waarmerking',
          items: [
            'Dokumen atau surat di bawah tangan asli yang akan dilegalisasi atau dibukukan.',
            'KTP asli atau identitas resmi yang masih berlaku dari penanda tangan (untuk legalisasi, seluruh pihak wajib hadir dan menandatangani di hadapan Notaris).',
            'Dokumen pendukung kewenangan bertindak apabila mewakili pihak lain atau badan hukum.',
          ],
        },
        {
          id: 'ajb',
          category: 'PPAT',
          title: 'Akta Jual Beli (AJB)',
          items: [
            'Sertifikat hak atas tanah asli.',
            'SPPT dan bukti pembayaran PBB terbaru.',
            'KTP, KK, dan NPWP pihak penjual serta pembeli.',
            'Buku nikah dan surat persetujuan pasangan, apabila objek merupakan harta bersama.',
            'Bukti pelunasan pajak terkait (PPh dan BPHTB) sesuai ketentuan perpajakan yang berlaku.',
            'Data kesepakatan nilai transaksi dan bukti pembayaran apabila tersedia.',
          ],
        },
        {
          id: 'hibah-tukar-menukar',
          category: 'PPAT',
          title: 'Akta Hibah & Akta Tukar-Menukar',
          items: [
            'Sertifikat hak atas tanah asli dari objek yang dihibahkan atau dipertukarkan.',
            'SPPT dan bukti pembayaran PBB terbaru.',
            'KTP, KK, dan NPWP seluruh pihak terkait.',
            'Akta kelahiran atau dokumen hubungan keluarga (apabila relevan untuk hibah).',
            'Buku nikah dan persetujuan pasangan atau ahli waris sesuai ketentuan hukum.',
            'Dokumen perpajakan terkait peralihan hak atas tanah dan bangunan.',
          ],
        },
        {
          id: 'aphb',
          category: 'PPAT',
          title: 'Akta Pembagian Hak Bersama (APHB)',
          items: [
            'Sertifikat hak atas tanah asli.',
            'SPPT dan bukti pembayaran PBB terbaru.',
            'KTP, KK, dan NPWP seluruh pemegang hak bersama atau ahli waris.',
            'Surat keterangan waris atau dasar kepemilikan bersama lainnya.',
            'Surat pernyataan atau kesepakatan pembagian hak dari seluruh pihak terkait.',
          ],
        },
        {
          id: 'apht',
          category: 'PPAT',
          title: 'Akta Pemberian Hak Tanggungan (APHT)',
          items: [
            'Sertifikat hak atas tanah asli yang akan dijaminkan.',
            'Perjanjian kredit atau perjanjian pokok utang piutang.',
            'KTP, KK, NPWP pemberi hak tanggungan dan persetujuan pasangan bila diperlukan.',
            'Identitas dan surat kuasa atau kewenangan bertindak pihak kreditur.',
            'SPPT dan bukti pembayaran PBB terbaru.',
          ],
        },
      ],
      noteLabel: 'Catatan: ',
      noteText:
        'Daftar dokumen di atas bersifat umum dan dapat berubah sewaktu-waktu sesuai kebutuhan masing-masing perbuatan hukum, keadaan para pihak, serta ketentuan peraturan perundang-undangan yang berlaku.',
    },
    contact: {
      title: 'Kontak',
      intro: 'Informasi alamat, jam operasional, dan saluran korespondensi kantor.',
      addressLabel: 'Alamat Kantor',
      copyAddress: 'Salin alamat',
      addressCopied: 'Alamat disalin',
      openMaps: 'Buka di Google Maps',
      workAreaLabel: 'Wilayah Kerja',
      phoneLabel: 'Telepon / WhatsApp',
      whatsappCta: 'Hubungi via WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Jam Operasional',
      openingHours: [
        { days: 'Senin - Jumat', hours: '09.00 - 17.00' },
        { days: 'Sabtu - Minggu', hours: 'Tutup', closed: true },
      ],
      mapTitle: `Peta lokasi Kantor Notaris & PPAT ${OFFICE_IDENTITY.officialName}`,
    },
    heritage: {
      eyebrow: 'Warisan & Nilai Kami',
      title: 'Berakar pada Ketelitian Budaya & Integritas Hukum',
      intro:
        'Sebagaimana karya seni tradisional Indonesia bertahan melalui kesabaran, keseimbangan, dan ketelitian, setiap akta disusun dengan penuh kecermatan dan penghormatan terhadap hukum.',
      items: [
        {
          src: '/assets/images/heritage/batik-cirebon.jpg',
          alt: 'Perajin batik menorehkan malam dengan canting pada kain batik tulis di Cirebon',
          title: 'Ketelitian & Keaslian',
          description:
            'Bagaikan Batik Tulis yang dikerjakan dengan cermat, setiap klausul dan akta dirumuskan secara teliti demi menjamin keaslian dan kepastian hukum.',
          objectPosition: 'center 20%',
        },
        {
          src: '/assets/images/heritage/gong.jpg',
          alt: 'Pemusik tradisional di tengah susunan gong gamelan perunggu',
          title: 'Harmoni & Kesepakatan',
          description:
            'Terinspirasi dari harmoni Gamelan, kantor kami menjunjung kejelasan dan kesepahaman yang seimbang di antara para pihak.',
          objectPosition: 'center 35%',
        },
        {
          src: '/assets/images/heritage/tari-saman.jpg',
          alt: 'Penari Tari Saman tradisional khas Aceh tampil serempak',
          title: 'Keteraturan & Kepercayaan',
          description:
            'Mencerminkan keselarasan warisan Nusantara, kami senantiasa menjaga netralitas, kerahasiaan, dan kepercayaan publik.',
          objectPosition: 'center 20%',
        },
      ],
    },
    process: {
      title: 'Alur Layanan',
      intro:
        'Tahapan pelayanan yang jelas dan tertib agar setiap urusan kenotariatan maupun PPAT berjalan lancar.',
      steps: [
        {
          number: '01',
          title: 'Konsultasi Awal',
          description:
            'Sampaikan kebutuhan hukum Anda untuk menentukan jenis akta dan panduan dokumen yang diperlukan.',
        },
        {
          number: '02',
          title: 'Pemeriksaan Dokumen',
          description:
            'Tim kantor meneliti kelengkapan identitas serta dokumen pendukung sebelum penyusunan akta.',
        },
        {
          number: '03',
          title: 'Penyusunan & Penandatanganan',
          description:
            'Akta disusun sesuai ketentuan hukum, dibacakan, dan ditandatangani di hadapan Notaris / PPAT.',
        },
        {
          number: '04',
          title: 'Penyelesaian & Pengambilan',
          description:
            'Proses pencatatan atau pendaftaran diselesaikan hingga salinan resmi akta siap diambil.',
        },
      ],
    },
    footer: {
      navAria: 'Navigasi footer',
    },
  },
};
