// Clasificación Internacional de Niza (OMPI), que usa el INPI para el registro de marcas en Argentina.
// Títulos abreviados de cada clase: 1 a 34 son productos, 35 a 45 son servicios.
// Lo usan la página /clases-de-niza, el selector de clases del registro online y llms.txt.

export type NiceClass = { n: number; es: string; en: string }

export const NICE_CLASSES: NiceClass[] = [
  {
    n: 1,
    es: "Productos químicos para la industria, la ciencia y la agricultura; abonos; composiciones extintoras; adhesivos industriales.",
    en: "Chemicals for industry, science and agriculture; fertilisers; fire extinguishing compositions; industrial adhesives.",
  },
  {
    n: 2,
    es: "Pinturas, barnices y lacas; colorantes y tintes; tintas de impresión; productos contra la herrumbre y el deterioro de la madera.",
    en: "Paints, varnishes and lacquers; colorants and dyes; printing inks; preservatives against rust and wood deterioration.",
  },
  {
    n: 3,
    es: "Cosméticos y preparaciones de tocador no medicinales; perfumería y aceites esenciales; dentífricos no medicinales; productos de limpieza y blanqueo.",
    en: "Non-medicated cosmetics and toiletries; perfumery and essential oils; non-medicated dentifrices; cleaning and bleaching preparations.",
  },
  {
    n: 4,
    es: "Aceites y grasas para uso industrial, ceras; lubricantes; combustibles; velas y mechas de iluminación.",
    en: "Industrial oils and greases, wax; lubricants; fuels; candles and wicks for lighting.",
  },
  {
    n: 5,
    es: "Productos farmacéuticos y veterinarios; productos higiénicos para la medicina; alimentos dietéticos y suplementos alimenticios; desinfectantes.",
    en: "Pharmaceutical and veterinary preparations; sanitary preparations for medical purposes; dietetic food and dietary supplements; disinfectants.",
  },
  {
    n: 6,
    es: "Metales comunes y sus aleaciones; materiales de construcción metálicos; artículos de ferretería metálicos; cajas de caudales.",
    en: "Common metals and their alloys; metal building materials; metal hardware; safes.",
  },
  {
    n: 7,
    es: "Máquinas, máquinas herramientas y herramientas eléctricas; motores (excepto para vehículos terrestres); instrumentos agrícolas no manuales.",
    en: "Machines, machine tools and power-operated tools; motors and engines (except for land vehicles); agricultural implements other than hand-operated.",
  },
  {
    n: 8,
    es: "Herramientas e instrumentos de mano; artículos de cuchillería, tenedores y cucharas; armas blancas; maquinillas de afeitar.",
    en: "Hand tools and implements; cutlery; side arms (except firearms); razors.",
  },
  {
    n: 9,
    es: "Aparatos e instrumentos científicos, ópticos, de medición y de grabación; computadoras y software; teléfonos y dispositivos electrónicos; anteojos; extintores.",
    en: "Scientific, optical, measuring and recording apparatus; computers and software; phones and electronic devices; eyewear; fire extinguishers.",
  },
  {
    n: 10,
    es: "Aparatos e instrumentos médicos, quirúrgicos, odontológicos y veterinarios; miembros artificiales; artículos ortopédicos; material de sutura.",
    en: "Medical, surgical, dental and veterinary apparatus; artificial limbs; orthopaedic articles; suture materials.",
  },
  {
    n: 11,
    es: "Aparatos de alumbrado, calefacción, refrigeración, cocción, secado, ventilación, distribución de agua y sanitarios.",
    en: "Apparatus for lighting, heating, cooling, cooking, drying, ventilating, water supply and sanitary purposes.",
  },
  {
    n: 12,
    es: "Vehículos; aparatos de locomoción terrestre, aérea o acuática.",
    en: "Vehicles; apparatus for locomotion by land, air or water.",
  },
  {
    n: 13,
    es: "Armas de fuego; municiones y proyectiles; explosivos; fuegos artificiales.",
    en: "Firearms; ammunition and projectiles; explosives; fireworks.",
  },
  {
    n: 14,
    es: "Metales preciosos y sus aleaciones; joyería y piedras preciosas; relojería e instrumentos cronométricos.",
    en: "Precious metals and their alloys; jewellery and precious stones; horological and chronometric instruments.",
  },
  {
    n: 15,
    es: "Instrumentos musicales; atriles y soportes para instrumentos musicales; batutas.",
    en: "Musical instruments; music stands and stands for musical instruments; conductors' batons.",
  },
  {
    n: 16,
    es: "Papel y cartón; productos de imprenta; artículos de papelería y de oficina; material de encuadernación; fotografías; material de dibujo y para artistas; material de embalaje de plástico.",
    en: "Paper and cardboard; printed matter; stationery and office requisites; bookbinding material; photographs; drawing and artists' materials; plastic packaging materials.",
  },
  {
    n: 17,
    es: "Caucho, goma, amianto y mica en bruto o semielaborados; plásticos y resinas semielaborados; materiales para calafatear, estopar y aislar; tubos flexibles no metálicos.",
    en: "Unprocessed and semi-processed rubber, gum, asbestos and mica; semi-processed plastics and resins; packing, stopping and insulating materials; flexible non-metal pipes.",
  },
  {
    n: 18,
    es: "Cuero y cuero de imitación; equipaje y bolsos de transporte; paraguas y sombrillas; bastones; artículos de guarnicionería, collares y ropa para animales.",
    en: "Leather and imitation leather; luggage and carrying bags; umbrellas and parasols; walking sticks; saddlery, collars and clothing for animals.",
  },
  {
    n: 19,
    es: "Materiales de construcción no metálicos; tubos rígidos no metálicos para la construcción; asfalto, pez, alquitrán y betún; construcciones transportables y monumentos no metálicos.",
    en: "Non-metallic building materials; non-metallic rigid pipes for building; asphalt, pitch, tar and bitumen; non-metallic transportable buildings and monuments.",
  },
  {
    n: 20,
    es: "Muebles, espejos y marcos; contenedores no metálicos de almacenamiento o transporte; hueso, cuerno, ballena o nácar en bruto o semielaborados.",
    en: "Furniture, mirrors and picture frames; non-metallic containers for storage or transport; unworked or semi-worked bone, horn, whalebone or mother-of-pearl.",
  },
  {
    n: 21,
    es: "Utensilios y recipientes para uso doméstico y culinario; utensilios de cocina y vajilla; peines, esponjas y cepillos; artículos de limpieza; vidrio en bruto o semielaborado; cristalería, porcelana y loza.",
    en: "Household and kitchen utensils and containers; cookware and tableware; combs, sponges and brushes; cleaning articles; unworked or semi-worked glass; glassware, porcelain and earthenware.",
  },
  {
    n: 22,
    es: "Cuerdas y cordeles; redes; tiendas de campaña y lonas; toldos; velas de navegación; sacos para el transporte; materiales de acolchado; fibras textiles en bruto.",
    en: "Ropes and string; nets; tents and tarpaulins; awnings; sails; sacks for transport; padding and stuffing materials; raw fibrous textile materials.",
  },
  {
    n: 23,
    es: "Hilos para uso textil.",
    en: "Yarns and threads for textile use.",
  },
  {
    n: 24,
    es: "Tejidos y sus sucedáneos; ropa de hogar; cortinas de materias textiles o plásticas.",
    en: "Textiles and substitutes for textiles; household linen; curtains of textile or plastic.",
  },
  {
    n: 25,
    es: "Prendas de vestir, calzado y artículos de sombrerería.",
    en: "Clothing, footwear and headwear.",
  },
  {
    n: 26,
    es: "Encajes, cordones y bordados; cintas y lazos de mercería; botones, ganchos, alfileres y agujas; flores artificiales; adornos para el cabello; cabello postizo.",
    en: "Lace, braid and embroidery; haberdashery ribbons and bows; buttons, hooks, pins and needles; artificial flowers; hair decorations; false hair.",
  },
  {
    n: 27,
    es: "Alfombras, felpudos, esteras, linóleo y otros revestimientos de suelos; tapices murales no textiles.",
    en: "Carpets, rugs, mats, linoleum and other floor coverings; non-textile wall hangings.",
  },
  {
    n: 28,
    es: "Juegos y juguetes; aparatos de videojuegos; artículos de gimnasia y deporte; adornos para árboles de Navidad.",
    en: "Games and toys; video game apparatus; gymnastic and sporting articles; decorations for Christmas trees.",
  },
  {
    n: 29,
    es: "Carne, pescado, aves y caza; frutas y verduras en conserva, congeladas, secas y cocidas; jaleas y mermeladas; huevos; leche, quesos y otros productos lácteos; aceites y grasas comestibles.",
    en: "Meat, fish, poultry and game; preserved, frozen, dried and cooked fruits and vegetables; jellies and jams; eggs; milk, cheese and other dairy products; edible oils and fats.",
  },
  {
    n: 30,
    es: "Café, té y cacao; arroz y pastas; harinas y cereales; pan, pastelería y confitería; chocolate; helados; azúcar y miel; levadura; sal, condimentos y especias; salsas.",
    en: "Coffee, tea and cocoa; rice and pasta; flour and cereals; bread, pastries and confectionery; chocolate; ice cream; sugar and honey; yeast; salt, seasonings and spices; sauces.",
  },
  {
    n: 31,
    es: "Productos agrícolas, acuícolas, hortícolas y forestales sin procesar; granos y semillas; frutas y verduras frescas; plantas y flores naturales; animales vivos; alimentos para animales; malta.",
    en: "Unprocessed agricultural, aquacultural, horticultural and forestry products; grains and seeds; fresh fruits and vegetables; natural plants and flowers; live animals; animal foodstuffs; malt.",
  },
  {
    n: 32,
    es: "Cervezas; bebidas sin alcohol; aguas minerales; bebidas a base de frutas y jugos; jarabes y otras preparaciones para elaborar bebidas.",
    en: "Beers; non-alcoholic beverages; mineral waters; fruit beverages and juices; syrups and other preparations for making beverages.",
  },
  {
    n: 33,
    es: "Bebidas alcohólicas, excepto cervezas; preparaciones alcohólicas para elaborar bebidas.",
    en: "Alcoholic beverages, except beers; alcoholic preparations for making beverages.",
  },
  {
    n: 34,
    es: "Tabaco y sucedáneos; cigarrillos y cigarros; cigarrillos electrónicos y vaporizadores; artículos para fumadores; fósforos.",
    en: "Tobacco and tobacco substitutes; cigarettes and cigars; electronic cigarettes and vaporizers; smokers' articles; matches.",
  },
  {
    n: 35,
    es: "Publicidad; gestión, organización y administración de negocios comerciales; trabajos de oficina.",
    en: "Advertising; business management, organisation and administration; office functions.",
  },
  {
    n: 36,
    es: "Servicios financieros, monetarios y bancarios; seguros; negocios inmobiliarios.",
    en: "Financial, monetary and banking services; insurance services; real estate affairs.",
  },
  {
    n: 37,
    es: "Servicios de construcción; servicios de instalación y reparación; extracción minera y perforación de gas y petróleo.",
    en: "Construction services; installation and repair services; mining extraction, oil and gas drilling.",
  },
  {
    n: 38,
    es: "Servicios de telecomunicaciones.",
    en: "Telecommunications services.",
  },
  {
    n: 39,
    es: "Transporte; embalaje y almacenamiento de mercancías; organización de viajes.",
    en: "Transport; packaging and storage of goods; travel arrangement.",
  },
  {
    n: 40,
    es: "Tratamiento de materiales; reciclaje de residuos; purificación del aire y tratamiento del agua; servicios de impresión; conservación de alimentos y bebidas.",
    en: "Treatment of materials; recycling of waste; air purification and water treatment; printing services; food and drink preservation.",
  },
  {
    n: 41,
    es: "Educación; formación; servicios de entretenimiento; actividades deportivas y culturales.",
    en: "Education; training; entertainment; sporting and cultural activities.",
  },
  {
    n: 42,
    es: "Servicios científicos y tecnológicos; investigación y diseño industrial; control de calidad y autenticación; diseño y desarrollo de hardware y software.",
    en: "Scientific and technological services; industrial research and design; quality control and authentication; design and development of computer hardware and software.",
  },
  {
    n: 43,
    es: "Servicios de restauración (alimentación); hospedaje temporal.",
    en: "Services for providing food and drink; temporary accommodation.",
  },
  {
    n: 44,
    es: "Servicios médicos y veterinarios; tratamientos de higiene y de belleza para personas o animales; servicios de agricultura, acuicultura, horticultura y silvicultura.",
    en: "Medical and veterinary services; hygienic and beauty care for people or animals; agriculture, aquaculture, horticulture and forestry services.",
  },
  {
    n: 45,
    es: "Servicios jurídicos; servicios de seguridad para la protección de bienes y personas; servicios personales y sociales prestados por terceros.",
    en: "Legal services; security services for the protection of property and individuals; personal and social services rendered by others.",
  },
]
