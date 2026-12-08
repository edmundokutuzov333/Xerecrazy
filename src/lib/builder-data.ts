export type BuilderPart = { id: string; title: string; image: string | null; price: number; availability: string; inStock: boolean };
export type BuilderStep = { name: string; description: string; parts: BuilderPart[] };
export const builderSteps: BuilderStep[] = [
  {
    "name": "Processador",
    "description": "O cérebro do PC.",
    "parts": [
      {
        "id": "d9d830838d93",
        "title": "AMD Ryzen 5 5500 6-Core AM4 Processor",
        "image": "/site-assets/restored-8dc5860e603e5ce8.webp",
        "price": 12600,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "2db131c553c3",
        "title": "AMD Ryzen 7 5700X 8-Core AM4 Processor",
        "image": "/site-assets/restored-2b4373e99a454365.webp",
        "price": 18700,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "3a6f0cdea92f",
        "title": "AMD Ryzen 5 3400G 4C/8T 3.7–4.2GHz APU with Vega 11",
        "image": "/site-assets/restored-4f927725ef138a47.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0a332caba746",
        "title": "AMD Ryzen 5 7500X3D 6-Core AM5 Desktop Processor",
        "image": "/site-assets/restored-ef3dde2eae572223.webp",
        "price": 32990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "acd8ddbb9093",
        "title": "AMD Ryzen 7 9850X3D 8-Core AM5 CPU — 5.6GHz Boost",
        "image": "/site-assets/restored-fa71d40b1be554ba.webp",
        "price": 62490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "2bba104c719c",
        "title": "AMD Ryzen 9 9900X 12-Core AM5 Desktop Processor 5.6GHz",
        "image": "/site-assets/restored-e0b7026ef8d5eb39.webp",
        "price": 47990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d5afc41ba093",
        "title": "AMD Ryzen 9 9900X3D 12-Core CPU — Up to 5.5GHz",
        "image": "/site-assets/restored-9587bc69e135a7d8.webp",
        "price": 73490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3f189c042912",
        "title": "Intel Core Ultra 5 225F Processor — 10-Core AI Performance",
        "image": "/site-assets/restored-2c05f180e98876f7.webp",
        "price": 20990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5561bf800ce6",
        "title": "AMD Ryzen 5 9600 6-Core CPU, Unlocked Multiplier, Socket AM5, 3.8GHz (5.2GHz Boost)",
        "image": "/site-assets/restored-63273fec16bf60b9.webp",
        "price": 26490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b564622b8b3e",
        "title": "AMD Ryzen 7 5800X3D 10th Anniversary 8-Core CPU, No Cooler, Socket AM4, 3.4GHz (4.5GHz Boost)",
        "image": "/site-assets/restored-f0b26906391e4863.webp",
        "price": 44990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f31f7e50e2b6",
        "title": "AMD Ryzen 9 9950X3D2 DUAL EDITION 16-Core CPU, No Cooler, Unlocked Multiplier, Socket AM5, 4.3GHz (5.6GHz Boost)",
        "image": "/site-assets/restored-2edc1ef8e34e0a3e.webp",
        "price": 107490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ee05f7530098",
        "title": "Intel Core Ultra 5 250K PLUS 18 Core CPU, No Cooler, LGA1851, 4.2GHz (5.3GHz Turbo)",
        "image": "/site-assets/restored-f99601d6d060f0f2.webp",
        "price": 28490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "63b5d1f0315a",
        "title": "Intel Core Ultra 5 250KF PLUS 18 Core CPU, No Cooler, LGA1851, 4.2GHz (5.3GHz Turbo)",
        "image": "/site-assets/restored-87e375639edff9af.webp",
        "price": 26490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4b90b8e2c1f5",
        "title": "Intel Core Ultra 7 270K PLUS 24 Core CPU, No Cooler, LGA1851, 3.7GHz (5.5GHz Turbo)",
        "image": "/site-assets/restored-62d5653ab591cb71.webp",
        "price": 46990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Motherboard",
    "description": "Liga tudo. Tem de ser compatível com o processador.",
    "parts": [
      {
        "id": "4a1004faddf3",
        "title": "MSI B550M PRO-VDH WIFI AM4 Micro-ATX Motherboard — DDR4",
        "image": "/site-assets/restored-60b20be8d2cdf6e3.webp",
        "price": 14800,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "566a68958d51",
        "title": "ASUS B650E MAX Gaming WiFi ATX Motherboard PCIe 5.0",
        "image": "/site-assets/restored-bf46b2ba4d2f375e.webp",
        "price": 22490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "456569efef18",
        "title": "ASUS Prime B860M-K DDR5 mATX Motherboard - PCIe 5.0",
        "image": "/site-assets/restored-ecc9ebb1f22407e7.webp",
        "price": 19990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4712b2552698",
        "title": "ASUS ROG Strix B860-F DDR5 PCIe 5.0 ATX Motherboard",
        "image": "/site-assets/restored-d330f031c6b70b41.webp",
        "price": 32990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "36b636271a77",
        "title": "ASUS TUF B850M-PLUS WIFI7 AM5 Micro-ATX DDR5 Motherboard",
        "image": "/site-assets/restored-bc7cec2bf5e025c3.webp",
        "price": 26990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f4fc394ba716",
        "title": "MSI A520M-A-PRO AM4 Micro-ATX Motherboard — DDR4 4600(OC)",
        "image": "/site-assets/restored-3958dbfcee9e3100.webp",
        "price": 12500,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d0f4a918daae",
        "title": "MSI PRO B840-P WIFI ATX Motherboard — AM5, DDR5, Wi-Fi 7",
        "image": "/site-assets/restored-e53c970a37148529.webp",
        "price": 26990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b95acc06bfcf",
        "title": "MSI X870 Gaming Plus WIFI AM5 Motherboard — DDR5 ATX",
        "image": "/site-assets/restored-6dcf241a533341ec.webp",
        "price": 38490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b1144a3492b6",
        "title": "ASRock B550M PHANTOM GAMING 4, AMD B550 Chipset, Socket AM4, Micro ATX Desktop Motherboard",
        "image": "/site-assets/restored-afec661b38363e10.webp",
        "price": 12990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "fe7da978affb",
        "title": "ASRock B860M ROCK WIFI, Intel B860 Chipset, LGA1851, DDR5, Micro ATX Desktop Motherboard",
        "image": "/site-assets/restored-7cdc09e568f23deb.webp",
        "price": 15490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d26e4dee877d",
        "title": "ASUS PRIME B850-PLUS WIFI, AMD B850 Chipset, Socket AM5, ATX Desktop Motherboard",
        "image": "/site-assets/restored-5a757e6fd8ccabfc.webp",
        "price": 22990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f99f773cf77f",
        "title": "Gigabyte H610M D3W, Intel H610 Chipset, LGA1700, DDR5, Micro ATX Desktop Motherboard",
        "image": "/site-assets/restored-6fecef1345dd0333.webp",
        "price": 9990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5d257ab949c7",
        "title": "MSI Z790 GAMING PLUS WIFI, Intel Z790 Chipset, LGA1700, DDR5, ATX Desktop Motherboard",
        "image": "/site-assets/restored-5cb0581c56002dab.webp",
        "price": 32990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c7bb2836dfd6",
        "title": "MSI Z890 GAMING PLUS WIFI6E, Intel Z890 Chipset, LGA1851, DDR5, ATX Desktop Motherboard",
        "image": "/site-assets/restored-1a6993cb8c5eea16.webp",
        "price": 34990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Memória RAM",
    "description": "16 GB para jogar, 32 GB para jogar e criar.",
    "parts": [
      {
        "id": "37ad451a58f6",
        "title": "Corsair Vengeance 32GB DDR5 5600MHz C40 Memory",
        "image": "/site-assets/restored-ebf870143e77b774.webp",
        "price": 55990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3790edf36ede",
        "title": "KLEVV BOLT X 8GB DDR4-3200 Desktop Gaming Memory",
        "image": "/site-assets/restored-b6946dbcc956bcda.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "73a44ecf01e0",
        "title": "KLEVV CRAS V RGB 32GB (2x16GB) DDR5 7200MHz CL34 RAM",
        "image": "/site-assets/restored-fa24fba47193c672.webp",
        "price": 69490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "cc0415123a6c",
        "title": "KLEVV CRAS V RGB 48GB (24GBx2) 7600MHz DDR5 Gaming RAM",
        "image": "/site-assets/restored-6427e9581f1dbd65.webp",
        "price": 90490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "38cbc38de175",
        "title": "GeIL PRISTINE 32GB (1 x 32GB) DDR4 DRAM 3200MHz CL22 1.20V GP432GB3200C22SC Memory Module",
        "image": "/site-assets/restored-665186b9fb96ee2e.webp",
        "price": 28990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e8094f270936",
        "title": "HikSemi FUTURE RGB 16GB (1 x 16GB) DDR4 DRAM 3600MHz CL18 1.35V HSC416U36F4 16G Memory Module — White",
        "image": "/site-assets/restored-ef8b16648e70be77.webp",
        "price": 22990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "45b912169d33",
        "title": "HikSemi HIKER 16GB (1 x 16GB) DDR5 DRAM 6400MHz CL32 1.35V HSC516U64Z1 16G Memory Module",
        "image": "/site-assets/restored-b919cc653a544a28.webp",
        "price": 27490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0992fcbc1ab0",
        "title": "HikSemi HIKER 8GB (1 x 8GB) DDR5 DRAM 4800MHz CL40 1.10V HSC508U48Z1 Memory Module",
        "image": "/site-assets/restored-2364150444bc88e5.webp",
        "price": 13990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d849150b32c0",
        "title": "Patriot SIGNATURE LINE 8GB (1 x 8GB) DDR4 DRAM 3200MHz CL22 1.20V PSD48G320081 Memory Module",
        "image": "/site-assets/restored-82524cc6a15082d8.webp",
        "price": 8990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "feab0d4470cb",
        "title": "Silicon Power SP DDR5 UDIMM 16GB (1 x 16GB) DDR5 DRAM 5600MHz CL46 1.10V SP016GBLVU560F02 Memory Module",
        "image": "/site-assets/restored-e4e1557ce0ac0b2f.webp",
        "price": 34990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Placa gráfica",
    "description": "A peça que mais pesa nos FPS.",
    "parts": [
      {
        "id": "3598c2834f03",
        "title": "Zotac Gaming GeForce RTX 2060 Super 8GB",
        "image": "/site-assets/restored-d3894cd469d66ef7.webp",
        "price": 21000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "0b9d5ecc3482",
        "title": "Zotac Gaming GeForce RTX 2070 8GB",
        "image": "/site-assets/restored-d80fb8fb5ec7c74e.webp",
        "price": 24000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "8f689ba20492",
        "title": "ASUS TUF RTX 5060 Ti 16GB OC Desktop Graphics Card",
        "image": "/site-assets/restored-915746cb8ebdd02a.webp",
        "price": 93990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6788113b06b9",
        "title": "MSI GeForce GT 710 2GD3H LP 2GB DDR3 Low-Profile GPU",
        "image": "/site-assets/restored-b63917dd762ddbf7.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "8f0cfd653aa8",
        "title": "Palit GeForce RTX 5060 Infinity 2 OC 8GB GDDR7 GPU",
        "image": "/site-assets/restored-1a7b25564e462913.webp",
        "price": 57990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b84096477065",
        "title": "Palit GeForce RTX 5060 OC 8GB GDDR7 - White GPU",
        "image": "/site-assets/restored-f4205ae8f3c0e865.webp",
        "price": 59490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "334d6be12d1a",
        "title": "ASRock Arc A380 Challenger ITX 6GB OC Graphics Card",
        "image": "/site-assets/restored-968815673469b1c7.webp",
        "price": 23490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "21a8a11a7535",
        "title": "Palit GeForce RTX 3050 StormX 6GB GDDR6 Gaming Card",
        "image": "/site-assets/restored-ec2e3adbd10990ac.webp",
        "price": 25490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a8ffc3da3ff8",
        "title": "ASUS DUAL GeForce RTX 5070 OC EDITION 12GB GDDR7 Graphics Card, 12GB",
        "image": "/site-assets/restored-63cf9962fd88b4dd.webp",
        "price": 111990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "fcac8ed99a30",
        "title": "ASUS DUAL Radeon RX 9060 XT 16GB GDDR6 Graphics Card, 16GB",
        "image": "/site-assets/restored-2031c22a4476ab27.webp",
        "price": 81490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c5f426bb74d9",
        "title": "Gigabyte GeForce RTX 3050 WINDFORCE OC V2 6G Graphics Card, 6GB",
        "image": "/site-assets/restored-6e5a81a8cab26e4e.webp",
        "price": 33490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "699a0b588b72",
        "title": "Gigabyte Radeon RX 9070 GRE GAMING OC 12G Graphics Card, 12GB",
        "image": "/site-assets/restored-6faba27f7a4614e9.webp",
        "price": 81490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ebab1714c79c",
        "title": "Gigabyte Radeon RX 9070 XT GAMING OC 16GB Graphics Card, 16GB",
        "image": "/site-assets/restored-134fd10cc8fed6d6.webp",
        "price": 93990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c2518bacecc7",
        "title": "MSI GeForce RTX 3050 VENTUS 2X E 6G OC Graphics Card, 6GB",
        "image": "/site-assets/restored-b58b80c318fb3bf2.webp",
        "price": 36490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Armazenamento",
    "description": "SSD NVMe para arrancar e carregar rápido.",
    "parts": [
      {
        "id": "0014545dcda8",
        "title": "KLEVV CRAS C925G 2TB M.2 NVMe Gen4 SSD 7400/6500 MB/s",
        "image": "/site-assets/restored-d2f077278f4c36c9.webp",
        "price": 35490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4c5af28aadf4",
        "title": "KLEVV CRAS C910 4TB NVMe SSD Gen4x4 — 5200/4800MB/s",
        "image": "/site-assets/restored-239e0b1bbd501afa.webp",
        "price": 59490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ca1fa8945794",
        "title": "KLEVV CRAS C930 1TB PCIe Gen4x4 NVMe SSD — 7400MB/s",
        "image": "/site-assets/restored-5e23404eb8130d02.webp",
        "price": 23990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "bb89f52aa831",
        "title": "KLEVV CRAS C930 2TB M.2 NVMe Gen4x4 Gaming SSD",
        "image": "/site-assets/restored-21200922ec661247.webp",
        "price": 37990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "54faf422808d",
        "title": "KLEVV G560 1TB Gen5x4 NVMe SSD — Up to 13,000MB/s",
        "image": "/site-assets/restored-45ab05aeff9cc7dd.webp",
        "price": 26990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6f583a7411df",
        "title": "SanDisk OPTIMUS 5100 PCIe Gen4x4 M.2 2280 NVMe SSD — 500GB",
        "image": "/site-assets/restored-3907c2fd1c10ed40.webp",
        "price": 12490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d42f324525cb",
        "title": "SanDisk OPTIMUS GX PCIe Gen4x4 M.2 2280 NVMe SSD — 1TB",
        "image": "/site-assets/restored-f4cfa3a1ac1fd380.webp",
        "price": 27990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6c6bf0a713e1",
        "title": "Verbatim Vi5000 Gen4x4 M.2 2280 NVMe SSD — 1TB",
        "image": "/site-assets/restored-1090b6f3f15540fd.webp",
        "price": 28490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b76294b6bc5a",
        "title": "Verbatim Vi5000 Gen4x4 M.2 2280 NVMe SSD — 2TB",
        "image": "/site-assets/restored-bcbe687edd404afa.webp",
        "price": 51490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "abc8c9069916",
        "title": "Verbatim Vi5000 Gen4x4 M.2 2280 NVMe SSD — 512GB",
        "image": "/site-assets/restored-49492662ea57a421.webp",
        "price": 18490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3542cafe98f8",
        "title": "Verbatim Vi7000G Gen4x4 M.2 2280 NVMe SSD with Heatsink — 1TB",
        "image": "/site-assets/restored-101b3164fd027c9d.webp",
        "price": 31490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Fonte de alimentação",
    "description": "Potência com folga para a placa gráfica.",
    "parts": [
      {
        "id": "84bc63781435",
        "title": "GAMDIAS HELIOS M2-750B 750W Silver Power Supply",
        "image": "/site-assets/restored-72f8ce2941c424d7.webp",
        "price": 6500,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "1fa356062076",
        "title": "Gamdias Aura GP750",
        "image": "/site-assets/restored-fbaa9699ebb63c87.webp",
        "price": 5000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "b9e223dc80a0",
        "title": "Deepcool PF750 750W 80 Plus Standard Power Supply",
        "image": "/site-assets/restored-fc271c8197a282c1.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ab77ab9f6254",
        "title": "Cooler Master X Mighty 2000 2000W 240V Power Supply",
        "image": "/site-assets/restored-dbe27b9efcda4254.webp",
        "price": 34490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f3ca6c5664ce",
        "title": "MSI MAG A1250GL 1250W ATX 3.1 PSU for RTX 40/50",
        "image": "/site-assets/restored-993f3071f1c9f3bb.webp",
        "price": 26990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "54af7a1db329",
        "title": "MSI MEG Ai1300P 1300W ATX 3.1 PCIe 5.1 Gaming PSU",
        "image": "/site-assets/restored-c1ad848d7c7b3e01.webp",
        "price": 52490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "87660a3f9963",
        "title": "GAMDIAS Helios 850W Gold Gaming PC PSU | 80 Plus Gold ATX 3.1",
        "image": "/site-assets/restored-3863f4927bdb8fc0.webp",
        "price": 14990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "7bbc74409f7b",
        "title": "GAMDIAS HELIOS E1-600 PRO 600W 80 Plus Power Supply",
        "image": "/site-assets/restored-d23989c5f2d55aa9.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a352d339cb06",
        "title": "Gamdias HELIOS E1-750 750W 80 PLUS Power Supply",
        "image": "/site-assets/restored-990ea273a6c3e6f0.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0a8fffa936f4",
        "title": "GAMDIAS HELIOS M1-450B 450W 80+ Bronze Power Supply",
        "image": "/site-assets/restored-7d89f5365673fe6e.webp",
        "price": 4990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3d30b4d60408",
        "title": "Gamdias HELIOS M1-550B 550W 80 Plus Bronze Power Supply",
        "image": "/site-assets/restored-7260e9b9fa4941f4.webp",
        "price": 4490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6929d73b250f",
        "title": "GAMDIAS HELIOS M1-650B 650W 80 Plus Bronze PSU",
        "image": "/site-assets/restored-b3bcc015e8b90336.webp",
        "price": 7490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "785d62a3cd29",
        "title": "Gamdias HELIOS M1-750B 750W 80 Plus Bronze PSU",
        "image": "/site-assets/restored-8935df07f905c6f6.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4929243145f0",
        "title": "Gamdias HELIOS M2-550B 550W ATX 3.1 Bronze PSU",
        "image": "/site-assets/restored-74b1161bb26f1c7e.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "38091927136d",
        "title": "GAMDIAS HELIOS M2-650B 650W Bronze ATX 3.1 Power Supply",
        "image": "/site-assets/restored-6f73844a550d2f1f.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a525075302ff",
        "title": "GAMDIAS Helios P2-750G 750W 80 Plus Gold Gaming PSU",
        "image": "/site-assets/restored-e06645b73e51b90e.webp",
        "price": 14990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "9ba8425de323",
        "title": "GAMDIAS HELIOS P2-750G V2 750W Gold Full Modular PSU",
        "image": "/site-assets/restored-cb480c790faa5651.webp",
        "price": 16990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "7bfa67bb2a3d",
        "title": "Gamdias HELIOS P2A-1300G 1300W 80+ Gold PSU - Modular",
        "image": "/site-assets/restored-1deb090c2ac5a910.webp",
        "price": 23990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4df9f07fc86f",
        "title": "GAMDIAS HELIOS-M2-850B 850W Bronze Gaming PSU ATX 3.1",
        "image": "/site-assets/restored-23a05224c3ba63c6.webp",
        "price": 12490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0321b6d4f2a4",
        "title": "Antec MEGA Series 80 PLUS Gold Fully Modular PCIe 5.1 12VHPWR 12V-2x6 ATX 3.1 PSU, 850w",
        "image": "/site-assets/restored-3837b662e2e6dd4e.webp",
        "price": 11990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "1ab032c494b5",
        "title": "ASUS TUF GAMING EVO Series 80 PLUS Gold Cybenetics Platinum Fully Modular PCIe 5.1 12VHPWR 12V-2x6 ATX 3.1 PSU, 850w",
        "image": "/site-assets/restored-ec23258bece9f551.webp",
        "price": 19990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "9a1455922845",
        "title": "FSP HYDRO PTM PRO (ATX3.0) Series 80 PLUS Platinum Fully Modular PCIe 5.0 12VHPWR 12V-2x6 ATX 3.0 PSU, 1200w",
        "image": "/site-assets/restored-871505003ef8f2a2.webp",
        "price": 33490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Caixa",
    "description": "O visual e a circulação de ar.",
    "parts": [
      {
        "id": "e89c97e36a61",
        "title": "Galax Aurora 3 Branca — Caixa Gaming",
        "image": "/site-assets/restored-df5eec9a28d3d20f.webp",
        "price": 7800,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "717a823ef0de",
        "title": "Galax Aurora 3 Preta — Caixa Gaming",
        "image": "/site-assets/restored-10d66e749d66d2bf.webp",
        "price": 7400,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "31f53bc656d1",
        "title": "Galax Muguang 360 MX Branca — Caixa Gaming",
        "image": "/site-assets/restored-1215da9690e13f8f.webp",
        "price": 7300,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "3047fa7208fa",
        "title": "Galax Muguang 360 MX Preta — Caixa Gaming",
        "image": "/site-assets/restored-7c059130ee52e92c.webp",
        "price": 7100,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "4dbd4a5069ef",
        "title": "Corsair 2800X RS-R ARGB Micro-ATX Case - Black",
        "image": "/site-assets/restored-ab2767633e72123b.webp",
        "price": 11990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "207bbb5eb8d6",
        "title": "Corsair 3200D RS ARGB Mid-Tower Case - Black",
        "image": "/site-assets/restored-964f9b2d1f825e8f.webp",
        "price": 11990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d638f5d2798e",
        "title": "CORSAIR 3500X ARGB Mid-Tower Case – White, USB-C, 360mm",
        "image": "/site-assets/restored-d01370735bf14d31.webp",
        "price": 15490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c63f7a388417",
        "title": "Corsair 4000D Airflow Mid-Tower Gaming Case",
        "image": "/site-assets/restored-442ae4f0f13bc402.webp",
        "price": 16490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "24fe06dd17c0",
        "title": "Corsair FRAME 4000D RS ARGB Mid-Tower Case (White)",
        "image": "/site-assets/restored-69e535b53a499c30.webp",
        "price": 9990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a658a2fbedd6",
        "title": "Corsair FRAME 4000X RS Mid-Tower Case - Black",
        "image": "/site-assets/restored-dc6bf8a3752474da.webp",
        "price": 18990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "01886d10b0b7",
        "title": "Corsair iCUE 2000D RGB Airflow Mini-ITX Case - White",
        "image": "/site-assets/restored-002e8e2fbdd76fa9.webp",
        "price": 12990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "2d95027252bb",
        "title": "CORSAIR iCUE 5000T RGB White E-ATX Mid-Tower Case",
        "image": "/site-assets/restored-f087d1c3c3fa73a2.webp",
        "price": 24990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "fa68267b361b",
        "title": "DEEPCOOL CG580 White ATX Mid Tower Case — Tempered Glass, 360mm Radiator",
        "image": "/site-assets/restored-7d56f5135dc64533.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ebfa75dcc039",
        "title": "DeepCool CH170 PLUS Vertical Mid-Tower Case — High-Airflow, Tempered Glass",
        "image": "/site-assets/restored-3a0ef98d93fd93ce.webp",
        "price": 9990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "7ffc86bdce09",
        "title": "DeepCool CH260-WH High-Airflow ITX Case — 360mm Radiator Support",
        "image": "/site-assets/restored-8ad60de7baaa677f.webp",
        "price": 9990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5cb933c33d05",
        "title": "DeepCool CH360 Digital White PC Case — ARGB Fans, 320mm GPU",
        "image": "/site-assets/restored-dbf015f2b0933534.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "71c2fa1100e1",
        "title": "DeepCool CH510 ZORIA Mid-Tower Case — 360mm, Tempered Glass",
        "image": "/site-assets/restored-221381a3e2940f93.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4e2ebbe4c864",
        "title": "DeepCool CH690 Digital White PC Case USB 3.0 Type-C",
        "image": "/site-assets/restored-9da8f9e0f1f8c2f8.webp",
        "price": 13490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ec8a3a1a94f7",
        "title": "DeepCool CH780 Panoramic ATX Case – Tempered Glass, ARGB",
        "image": "/site-assets/restored-c12a49955eefe1c2.webp",
        "price": 25490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "933752f14e45",
        "title": "Antec CX60M ARGB Mini Tower Case — 270° Panoramic View",
        "image": "/site-assets/restored-e38ae97a05a90873.webp",
        "price": 8490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c10c7cc922ac",
        "title": "Antec Flux M Micro-ATX Case - Black | 6 PWM Fans",
        "image": "/site-assets/restored-99fe4b36943b85d6.webp",
        "price": 6700,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3f6651eefe76",
        "title": "Antec P30 Air Mid Tower Case - Black | 5 PWM Fans",
        "image": "/site-assets/restored-9eaea4b42cd7f213.webp",
        "price": 7400,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4787d4e5e60c",
        "title": "ASUS ProArt PA401 Wood Edition ATX Mid-Tower Case - USB-C",
        "image": "/site-assets/restored-d2f49f0302bcb184.webp",
        "price": 18490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e252979e83c3",
        "title": "ASUS TUF GT301 ATX Mid-Tower Case - ARGB, 360mm Radiator",
        "image": "/site-assets/restored-ca5da7f7c71e2875.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "50d146d48420",
        "title": "Cooler Master E690 Wood Mid-Tower Gaming Case - ARGB Fans",
        "image": "/site-assets/restored-72a6b5baf5e50900.webp",
        "price": 12990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "4645b02dfe16",
        "title": "Cooler Master HAF 500 H500-KGNN-S00 High Airflow ATX Mid-Tower",
        "image": "/site-assets/restored-d8c85c398a428dd5.webp",
        "price": 17990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "795f4974252e",
        "title": "Cooler Master Sneaker-X Mini-ITX PC Case - Flux 360",
        "image": "/site-assets/restored-30686a992bb84a61.webp",
        "price": 24990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "896360ba3c99",
        "title": "MSI MAG Pano 130R PZ White Mid-Tower Case - ARGB, 360mm",
        "image": "/site-assets/restored-7d0b2628826b6907.webp",
        "price": 13490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c44b8abe4303",
        "title": "MSI MAG PANO M100R PZ Case — 270° Panoramic Gaming Chassis",
        "image": "/site-assets/restored-5239010628c2e6a6.webp",
        "price": 24990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "36cfae622136",
        "title": "MSI Pano 130R MLG Mid-Tower Gaming Case with ARGB Fans",
        "image": "/site-assets/restored-6fb1ab77c2f1463f.webp",
        "price": 14490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b3cc5459f974",
        "title": "MSI Pro Forge M050A Mini Tower Gaming Case with RGB Fans",
        "image": "/site-assets/restored-0702704c24c939cb.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "ef012ec2e6da",
        "title": "Gamdias APOLLO E2 Elite Mid-Tower Tempered Glass Case (Black)",
        "image": "/site-assets/restored-2ae894c5474353da.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e358d413279d",
        "title": "Gamdias Athena M6 Lite ATX Gaming Case (White)",
        "image": "/site-assets/restored-e502fb441ab7ded2.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "cd45e9b20e5a",
        "title": "Gamdias AURA GC11 ARGB Mid-Tower Gaming Case",
        "image": "/site-assets/restored-bed89f582174a807.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d16cdabee4b7",
        "title": "Gamdias AURA GC11 Wood ATX Mid-Tower Gaming Case",
        "image": "/site-assets/restored-12eb8bd94b8a0f8b.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "c9a23f489c2b",
        "title": "GAMDIAS AURA GC15M ARGB Micro Tower Case White",
        "image": "/site-assets/restored-dc6c0529224ea6ea.webp",
        "price": 6990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "2e17399b7984",
        "title": "GAMDIAS Aura GC2 Elite White ATX Mid Tower Gaming Case",
        "image": "/site-assets/restored-b5c93b316be39df5.webp",
        "price": 3490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "13b12a072a3a",
        "title": "Gamdias Aura GC5 Elite Gaming Mid-Tower Case",
        "image": "/site-assets/restored-897079848b0dbe9d.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "721a408ea019",
        "title": "Gamdias Aura GC8 Tempered Glass Gaming Case - Black",
        "image": "/site-assets/restored-5ff04146f2fb5efb.webp",
        "price": 5490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "72d7b2f6135a",
        "title": "Gamdias TALOS E3 ATX Tempered Glass Gaming Case",
        "image": "/site-assets/restored-bc932273238ab9ed.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "045821c9a338",
        "title": "Gamdias Talos E3 Mesh ATX Gaming Case, White",
        "image": "/site-assets/restored-f846d010715379b0.webp",
        "price": 8490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "9435ebb83131",
        "title": "Gamdias TALOS E3 White Tempered Glass ATX Gaming Case",
        "image": "/site-assets/restored-4d85f9dad463ea7e.webp",
        "price": 5490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6e445f1feb7d",
        "title": "Antec C2M ARGB Tempered Glass Mini Tower Micro ATX Case — Black",
        "image": "/site-assets/restored-dec55b5cf7ca7fd8.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5800c4c10a2b",
        "title": "Antec C2M ARGB WHITE Tempered Glass Mini Tower Micro ATX Case — White",
        "image": "/site-assets/restored-ad958e0ee95af5eb.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "7cffdd510777",
        "title": "ASUS PRIME AP202 Curved Tempered Glass Mini Tower Micro ATX Case — White",
        "image": "/site-assets/restored-d5fdf5ad776e4d16.webp",
        "price": 7990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "8d9fca1ce786",
        "title": "Cooler Master ELITE 302 ARGB Tempered Glass Mini Tower Micro ATX Case — Black",
        "image": "/site-assets/restored-835599b5abe3f9ee.webp",
        "price": 3490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b706e0776a74",
        "title": "Corsair 3500X RS-R RGB Tempered Glass Mid Tower E-ATX Case — Black",
        "image": "/site-assets/restored-976f3b27fbe61ff0.webp",
        "price": 13490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "40cab80733f4",
        "title": "Corsair FRAME 4500X RS-R ARGB Panoramic Curved Tempered Glass Mid Tower E-ATX Case — Black",
        "image": "/site-assets/restored-789942f523ffb1f9.webp",
        "price": 21990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "38241df20e23",
        "title": "DEEPCOOL CG330 3F ARGB Tempered Glass Dual Chamber Mini Tower Micro ATX Case — Black",
        "image": "/site-assets/restored-eb1ce0ed4ef595f1.webp",
        "price": 7490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5c8404c9caf0",
        "title": "DEEPCOOL CH260 WOOD Tempered Glass Mini Tower Micro ATX Case — Black",
        "image": "/site-assets/restored-4fd2b0e044a3f428.webp",
        "price": 8490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "3069b69fed57",
        "title": "DEEPCOOL CH260 WOOD WH Tempered Glass Mini Tower Micro ATX Case — White",
        "image": "/site-assets/restored-c3c20a7ebf4ecece.webp",
        "price": 8490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "bbbe600aa124",
        "title": "DEEPCOOL CH370 Tempered Glass Mini Tower Micro ATX Case — Black",
        "image": "/site-assets/restored-6bb724ec5e20848f.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Cooler do processador",
    "description": "Líquido ou a ar, para manter a temperatura baixa.",
    "parts": [
      {
        "id": "ec2c21306a22",
        "title": "Gamdias AURA GL360 LCD Liquid Cooler",
        "image": "/site-assets/restored-d2c0345f77fa269a.webp",
        "price": 8500,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "bbef481961fa",
        "title": "Gamdias AURA GL360 LCD White Liquid Cooler",
        "image": "/site-assets/restored-7624ee99b48b05ab.webp",
        "price": 9000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "29d1840f4fa1",
        "title": "Gamdias Chione M2-240 Lite 2",
        "image": "/site-assets/restored-1cb2a32b91d7c474.webp",
        "price": 6000,
        "availability": "Última unidade em loja",
        "inStock": false
      },
      {
        "id": "699daebc1e07",
        "title": "Gamdias Chione M3-240W",
        "image": "/site-assets/restored-b09463448c5b3e3a.webp",
        "price": 6000,
        "availability": "Última unidade em loja",
        "inStock": false
      },
      {
        "id": "9a5ebb8104bd",
        "title": "Gamdias Chione P3-240U",
        "image": "/site-assets/restored-c84e945f95719c7b.webp",
        "price": 11000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "82ad3ab4d39b",
        "title": "Corsair iCUE LINK TITAN 240 RX LCD 240mm AIO Cooler",
        "image": "/site-assets/restored-83c5119f4c52a06b.webp",
        "price": 14990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "fcf090e75cd2",
        "title": "Corsair Nautilus 360 RS LCD — 360mm White AIO Cooler",
        "image": "/site-assets/restored-f580012aa33935c1.webp",
        "price": 23990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "870f7ac41274",
        "title": "Corsair iCUE H100i Elite CAPELLIX XT 240mm Liquid CPU Cooler",
        "image": "/site-assets/restored-4b3af1dcf4e944d5.webp",
        "price": 25490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "474a8f7f5fbd",
        "title": "Corsair iCUE H100i Elite LCD XT 240mm Liquid CPU Cooler",
        "image": "/site-assets/restored-a4ea3889ca69d6eb.webp",
        "price": 39490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e2551a3fe8be",
        "title": "CORSAIR iCUE Link H150i LCD 360mm AIO CPU Cooler",
        "image": "/site-assets/restored-b7e5e4362e81bd33.webp",
        "price": 49490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a43a5908a9b7",
        "title": "DeepCool LD360-WH 360mm White Liquid CPU Cooler",
        "image": "/site-assets/restored-24097e0dac2033d4.webp",
        "price": 12990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f69d50256b14",
        "title": "DeepCool LQ360 360mm Liquid CPU Cooler – ARGB, Rotating Cover",
        "image": "/site-assets/restored-ada247e0dc2ffddf.webp",
        "price": 18490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "de718b48d066",
        "title": "DeepCool LS520S Zero Dark 240mm AIO Liquid CPU Cooler",
        "image": "/site-assets/restored-b51e26d4ba3ee5b2.webp",
        "price": 11990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "cc2e32cbc53a",
        "title": "DeepCool MYSTIQUE-240-ARGB 240mm ARGB AIO Cooler",
        "image": "/site-assets/restored-78870f9eb04f5b56.webp",
        "price": 20990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "67383cfe9cc9",
        "title": "Antec F620 Digital Pro CPU Air Cooler - Black",
        "image": "/site-assets/restored-b2bf506ffa2911a2.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "969db9f1098d",
        "title": "Antec Omni Matrix 240 ARGB Liquid Cooler - Black",
        "image": "/site-assets/restored-99a7dfa6ae10925c.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "2f4be1c528e3",
        "title": "Antec Omni Matrix 360 ARGB Liquid Cooler - Black",
        "image": "/site-assets/restored-ec14b8e52bfc8c36.webp",
        "price": 7490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e32a43c08352",
        "title": "Antec Ultra 360 ARGB Liquid Cooler - White",
        "image": "/site-assets/restored-7de050fb2de5c5e5.webp",
        "price": 6490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f56f76f5a2aa",
        "title": "ASUS MAX Gaming LC 360 LCD ARGB AIO Liquid Cooler",
        "image": "/site-assets/restored-060623446a196d80.webp",
        "price": 14990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "fceaa849f179",
        "title": "ASUS Prime LC 360 ARGB AIO Liquid Cooler with 2.3\" LCD",
        "image": "/site-assets/restored-e1c5d417292115c2.webp",
        "price": 18490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "083c106e7686",
        "title": "ASUS ProArt LC 360 AIO Liquid Cooler 3000 RPM",
        "image": "/site-assets/restored-78b357501bf5fff2.webp",
        "price": 34990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "a8354384d72a",
        "title": "ASUS TUF Gaming LC III 360 ARGB AIO Liquid Cooler (White)",
        "image": "/site-assets/restored-8594b5c7c47f6efa.webp",
        "price": 17990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "b5480e96a3be",
        "title": "Cooler Master MasterLiquid 240 Atmos ARGB AIO Liquid Cooler",
        "image": "/site-assets/restored-97569b127b65c400.webp",
        "price": 10990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6f1f01a24df1",
        "title": "MSI MAG CoreLiquid A13 360 Liquid Cooler (White)",
        "image": "/site-assets/restored-4c9a12fe882b5d92.webp",
        "price": 10990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "32646fddf08f",
        "title": "MSI MAG CoreLiquid I360 360mm Liquid CPU Cooler",
        "image": "/site-assets/restored-b45961b37706322a.webp",
        "price": 18490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "be8d500b76ae",
        "title": "MSI MAG CoreLiquid I360 White 360mm AIO Liquid Cooler",
        "image": "/site-assets/restored-bf1b4326f380453c.webp",
        "price": 19490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0a0a1ba0e5aa",
        "title": "Gamdias AURA GL240 Liquid Cooler with Digital Display (White)",
        "image": "/site-assets/restored-2f5b127384dee80a.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d42076bf7e55",
        "title": "GAMDIAS AURA GL240 LITE 240mm ARGB Liquid Cooler - Black",
        "image": "/site-assets/restored-325c6f4f73028d9c.webp",
        "price": 4490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "8235bbb6589a",
        "title": "Gamdias BOREAS E1-410 MONO — 4 Heat-Pipe CPU Air Cooler",
        "image": "/site-assets/restored-b95d1200716a2948.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "df0fdd5e05dc",
        "title": "Gamdias BOREAS E1-410-LITE ARGB CPU Air Cooler — 4 Heat-Pipes",
        "image": "/site-assets/restored-bc8b8c8feaaa8610.webp",
        "price": 3990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "5c3dccb94818",
        "title": "GAMDIAS BOREAS M1-620 Dual Tower CPU Air Cooler - Black",
        "image": "/site-assets/restored-a9150e4d1e80c5c1.webp",
        "price": 4990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d89798611321",
        "title": "Gamdias Boreas M2 51D White CPU Cooler — Digital Display, 120mm Fan",
        "image": "/site-assets/restored-7b39b56cb02fdb74.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "1dd9667ccf05",
        "title": "Gamdias BOREAS M2-61L Air Cooler IPS LCD, Six Pipes (White)",
        "image": "/site-assets/restored-119f772081487529.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "dcb8aa0de902",
        "title": "ASUS ROG RYUJIN III 360 ARGB EXTREME WHITE EDITION AIO Liquid Cooler with LCD Display, 360mm — White",
        "image": "/site-assets/restored-7bf560616f6e3878.webp",
        "price": 49490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "73e7b14017e2",
        "title": "ASUS ROG STRIX SLC IV 360 ARGB LCD AIO Liquid Cooler with LCD Display, 360mm — Black",
        "image": "/site-assets/restored-d7ef4a821d61b94a.webp",
        "price": 36990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "050645cc3eda",
        "title": "ASUS TUF GAMING LC III 360 ARGB AIO Liquid Cooler, 360mm — Black",
        "image": "/site-assets/restored-5d91ec274006de44.webp",
        "price": 21990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "285108ac17f1",
        "title": "DEEPCOOL AK500S DIGITAL CPU Heatsink and Fan Tower Air Cooler, 120mm — Black",
        "image": "/site-assets/restored-a054d782fbb9f930.webp",
        "price": 4490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "1f698b91b668",
        "title": "DEEPCOOL ASSASSIN VC ELITE Heatsink and Fan Dual Tower Air Cooler, 120mm & 140mm — Black",
        "image": "/site-assets/restored-86282c3bbda1430a.webp",
        "price": 13490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "328e1dc83fdc",
        "title": "DEEPCOOL ASSASSIN VC ELITE WH Heatsink and Fan Dual Tower Air Cooler, 120mm & 140mm — White",
        "image": "/site-assets/restored-18046121255b0a92.webp",
        "price": 13490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  },
  {
    "name": "Ventoinhas extra",
    "description": "Mais ar e mais RGB.",
    "parts": [
      {
        "id": "a4962c07b50e",
        "title": "ASIAHORSE Cosmiq Infinity Forward Fans",
        "image": "/site-assets/restored-fe63f0a747b987e0.webp",
        "price": 4000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "04e619da8feb",
        "title": "ASIAHORSE Cosmiq Infinity Reverse Fans",
        "image": "/site-assets/restored-50b94e372bc29b66.webp",
        "price": 4000,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "f8de29737fbf",
        "title": "Gamdias Aeolus M2-1204R Elite",
        "image": "/site-assets/restored-f5868e819f7adfad.webp",
        "price": 4500,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "5769137a67f8",
        "title": "Gamdias Aeolus M2-1204R WH",
        "image": "/site-assets/restored-ef6962d2768740f7.webp",
        "price": 4200,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "30f45cd31a53",
        "title": "Gamdias Aeolus M3-1204R",
        "image": "/site-assets/restored-3f4bd5b361858d81.webp",
        "price": 4200,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "787aa8bd9eaa",
        "title": "Gamdias Aeolus P2-1201 ARGB PWM Fan",
        "image": "/site-assets/restored-41b8d1443e86cad8.webp",
        "price": 2500,
        "availability": "Em stock na loja",
        "inStock": true
      },
      {
        "id": "988a7684a8e2",
        "title": "Corsair iCUE AF140 RGB Elite 140mm RGB PWM Fan — White",
        "image": "/site-assets/restored-6e5dac84585b7671.webp",
        "price": 5490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "2c712bdc181b",
        "title": "Corsair RS120 ARGB 120mm PWM Fan — Quiet, High Airflow",
        "image": "/site-assets/restored-81f596e9559018c8.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "df7a229eb295",
        "title": "Corsair RS120 ARGB 120mm PWM Fans - Triple Pack, High Airflow",
        "image": "/site-assets/restored-e99c5ee6fc8ae50a.webp",
        "price": 4990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "28087c5ee444",
        "title": "Corsair RS120-R ARGB 120mm Reverse Fans - 3 Pack",
        "image": "/site-assets/restored-0662f7d2ec134b9a.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "8562ab99a8b6",
        "title": "Corsair RS140 MAX 140mm PWM Fan — 1,600 RPM, Airguide",
        "image": "/site-assets/restored-f9642005df2b7b2f.webp",
        "price": 7490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "02b3e853b0c5",
        "title": "DeepCool FD12 ARGB WH 3in1 Cooling Fans — Quiet, Vivid Lighting",
        "image": "/site-assets/restored-aa14bac4f70a4a1a.webp",
        "price": 5990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "7a965a3f628f",
        "title": "Deepcool FD14-WH ARGB 3-in-1 Pack — White High-Airflow Fans",
        "image": "/site-assets/restored-b47812ff0219c128.webp",
        "price": 7490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d6df0dc9b8a5",
        "title": "DeepCool FL12R WH 3IN1 White RGB Case Fan — Quiet, Optimized Cooling",
        "image": "/site-assets/restored-bd489e23f2df4066.webp",
        "price": 10490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "d9a848d424f1",
        "title": "Antec Vision 120R ARGB Reverse Fans 3-Pack - Black",
        "image": "/site-assets/restored-5eb31ce2bb298e61.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f886e0ad26fe",
        "title": "ASUS ProArt PF120 PWM 120mm Case Fan, Daisy Chain (Black)",
        "image": "/site-assets/restored-771007b829d71577.webp",
        "price": 4990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "15c42cf13ee0",
        "title": "ASUS TUF Gaming TR120 120mm ARGB Reverse Fan Triple Pack",
        "image": "/site-assets/restored-a853513120f1e7dd.webp",
        "price": 8990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "9a684f8ee035",
        "title": "ASUS TUF TR120 ARGB Fan Triple Pack White 28mm",
        "image": "/site-assets/restored-89bf1758518671b2.webp",
        "price": 8990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "70c62ca75c1c",
        "title": "Cooler Master MF120 Halo White Edition 120mm RGB Fan",
        "image": "/site-assets/restored-455d7ef1763d68f0.webp",
        "price": 2490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "f4e0a78618a1",
        "title": "Gamdias NOTUS M1-1201 30mm Slim Case Fan - Cableless Daisy Chain",
        "image": "/site-assets/restored-3419ce57618ff2e2.webp",
        "price": 1490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "6e9428ed297f",
        "title": "Gamdias NOTUS M1-1201 ARGB 30mm White Case Fan",
        "image": "/site-assets/restored-650d08cb531ae1db.webp",
        "price": 1990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "77c513b8a32c",
        "title": "Gamdias NOTUS-M1-1203 Case Fan 3-Pack, Black",
        "image": "/site-assets/restored-97bf2b94ca9bd043.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "0dc1529c0f77",
        "title": "Antec CONNECT 120 REVERSE ARGB 120mm Fan with Reverse Airflow Design, Pack of 3 — White",
        "image": "/site-assets/restored-e3601767b6e9e33d.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "37bcb485e003",
        "title": "Antec PRIZM ARGB 5+C Fan with Dual LED Ring Design, 5-Pack, 120mm — Black",
        "image": "/site-assets/restored-1286d52c41ba9199.webp",
        "price": 9490,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "23e9ce890955",
        "title": "Arctic P14 PRO ARGB 140mm Case Fan — Black",
        "image": "/site-assets/restored-f5a6038db9ee288c.webp",
        "price": 2990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "e968441313d0",
        "title": "Arctic P14 PRO REVERSE ARGB Reverse Flow 140mm Case Fan Triple Pack — Black",
        "image": "/site-assets/restored-e9ddb621f6ffb5a1.webp",
        "price": 6990,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      },
      {
        "id": "72a80978f8ba",
        "title": "Gamdias Aeolus P2-1203U 3x Fan Pack",
        "image": "/site-assets/restored-9514f352a7ff2565.webp",
        "price": 6000,
        "availability": "Por encomenda · 7 a 11 dias",
        "inStock": false
      }
    ]
  }
];
