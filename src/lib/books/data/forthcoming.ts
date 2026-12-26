import { CategorySlug } from '@/types';

export interface ForthcomingTitle {
  id: string;
  title: string;
  subtitle?: string;
  /** Primary author / source, shown first in the credits block. */
  author?: string;
  credits?: { role: string; name: string }[];
  /** A short opening quote or line, set apart above the blurb. */
  epigraph?: string;
  /** Longer blurb for the title's own page. Paragraphs separated by blank lines. */
  description?: string;
  /** Genre the title will belong to once published. */
  category?: CategorySlug;
  /** Front-cover image. When set, the tile shows the cover instead of the generated card. */
  coverImage?: string;
  /** Per-title meta description for the detail page's <head>. */
  metaDescription?: string;
}

export const forthcoming: ForthcomingTitle[] = [
  {
    id: 'enlivened-hearts',
    title: 'Enlivened Hearts',
    subtitle: 'Prophet Muhammad: From the Traditions of the Ahl al-Bayt',
    category: 'quran-islam',
    coverImage: '/images/book-covers/enlivened-hearts.jpg',
    description:
      `At Uhud, wounded in the face, the Prophet caught his own blood and flung it upward, and not one drop came back to earth, lest punishment fall upon the world. Urged to curse his enemies, he prayed instead, “O God, guide my people, for they do not know.” This is Enlivened Hearts: the life of the Prophet Muhammad as the traditions of his household, the Ahl al-Bayt, remember it.` +
      `\n\n` +
      `Its author, Muhammad Bāqir al-Majlisī (1627–1699), was Shaykh al-Islam of Safavid Isfahān. This adaptation of the second volume of his Hayāt al-Qulūb draws on James L. Merrick’s translation of 1850 and Syed Athar Husain S. H. Rizvi’s complete translation, from which much that Merrick omitted is restored.` +
      `\n\n` +
      `It runs from the light of Muhammad before creation to Ghadīr Khumm and his last morning. Through wonder and hardship walks a man who knew love, grief, exile, betrayal, sacrifice and forgiveness, yet was so wholly turned towards God, so attuned to the Highest Will, that the world itself answered him.` +
      `\n\n` +
      `Al-Majlisī did not call it the life of minds; he called it Ḥayāt al-Qulūb — that which brings hearts to life. May it open your heart to the Life of all Hearts, who changed our world forever.`,
    credits: [{ role: 'Adapted & edited by', name: 'Leyya Kalla' }],
  },
  {
    id: 'biography-imam-ali',
    title: 'Imam ʿAlī',
    subtitle: 'A Selection from His Life and Character',
    author: 'Dr Sayyid Ayad al-Ḥasanī',
    category: 'quran-islam',
    coverImage: '/images/book-covers/biography-imam-ali.jpg',
    epigraph: `“I am less than what you say, and more than what you think.”`,
    description:
      `More has been written about Imam ʿAlī than about any figure of Islam save the Prophet himself. This book sets out to know the man. Here is the boy who carried food to the Prophet in the Cave of Ḥirāʾ; the warrior who, when his fallen enemy spat in his face at the Trench, paused until his anger on his own behalf had cooled; the caliph who walked the market of Kūfa in plain cloth, urging full measure; and the husband who said of Fāṭima, “Whenever I looked at her, my cares and sorrows fell away.”` +
      `\n\n` +
      `Part One tells his life, from his birth inside the Kaʿba to the dawn prayer in Kūfa at which he was struck down. Part Two gathers his own words: the Covenant to Mālik al-Ashtar, which reminds a governor that every subject is “either a brother to you in religion, or your like in creation”; the testament to his son al-Ḥasan; sermons, sayings and judgements; and poems attributed to him.` +
      `\n\n` +
      `Selected by Shaykh Fadhlalla Haeri, translated by Mohammed Alsalman and edited in modern English, it is the companion to The Twelve Imams.`,
    credits: [
      { role: 'Selected by', name: 'Shaykh Fadhlalla Haeri' },
      { role: 'Translated by', name: 'Mohammed Alsalman' },
      { role: 'Edited by', name: 'Leyya Kalla' },
    ],
  },
  {
    id: 'biography-twelve-imams',
    title: 'The Twelve Imams',
    subtitle: 'A Selection from Their Lives',
    author: 'Shaykh Fadhlalla Haeri',
    category: 'quran-islam',
    coverImage: '/images/book-covers/biography-twelve-imams.jpg',
    epigraph: `Twelve lives, one line of guidance: from ʿAlī, born inside the Kaʿba, to the awaited Mahdī.`,
    description:
      `The Twelve Imams is drawn from the Kitāb al-Irshād of al-Shaykh al-Mufīd (d. 413 AH / 1022 CE), among the earliest and most trusted lives of the Imams. Abridged by Shaykh Fadhlalla Haeri and set in clear modern English, it sets aside the chains of transmission but keeps the eyewitnesses, so the reader stands where they stood.` +
      `\n\n` +
      `The geese cry out at dawn as ʿAlī steps into his courtyard on the morning he is struck: “Leave them — they are wailing mourners.” On the road to Iraq the poet al-Farazdaq tells al-Ḥusayn that “the hearts of the people are with you, but their swords are against you.” A boy of nine, al-Jawād, leaves the judge Yaḥyā ibn Aktham stammering before the caliph. Al-Riḍā walks barefoot through Marw to the ʿĪd prayer, and the city is shaken with weeping.` +
      `\n\n` +
      `Between the narratives, the Imams speak for themselves in sermons, prayers and counsels.` +
      `\n\n` +
      `A short and inviting way into the lives of the Imams, and the companion to Imam ʿAlī.`,
    credits: [
      { role: 'Translated by', name: 'Hadeer Allam' },
      { role: 'Edited by', name: 'Leyya Kalla' },
    ],
  },
  {
    id: 'bahr-al-madid-allusions',
    title: 'al-Baḥr al-Madīd: The Allusions',
    subtitle: 'The Forty-Two Sūra Collection · Volume One',
    author: 'Aḥmad ibn ʿAjība',
    category: 'irfan-sufism',
    metaDescription:
      `al-Baḥr al-Madīd: The Allusions — Ibn ʿAjība's Sufi allusions on forty-two sūras of the Qurʾān, in English. Forthcoming from Quintessence Publishing.`,
    description:
      `For every passage of the Qurʾān he explained, Aḥmad ibn ʿAjība gave two readings: first the outward sense, then an ishāra, an allusion to what the verse says to the heart of the traveller on the path. This volume gathers those allusions from forty-two sūras into a single book of spiritual guidance.` +
      `\n\n` +
      `The sūras, in the order of the muṣḥaf: al-Fātiḥa (1), al-Tawba (9), Hūd (11), al-Naḥl (16), al-Isrāʾ (17), al-Kahf (18), al-Nūr (24), al-Shuʿarāʾ (26), al-Naml (27), al-Qaṣaṣ (28), al-ʿAnkabūt (29), al-Sajda (32), Yā Sīn (36), al-Ṣāffāt (37), Ṣād (38), Fuṣṣilat (41), al-Dukhān (44), al-Aḥqāf (46), Qāf (50), al-Ṭūr (52), al-Najm (53), al-Qamar (54), al-Raḥmān (55), al-Wāqiʿa (56), al-Ḥadīd (57), al-Jumuʿa (62), al-Munāfiqūn (63), al-Mulk (67), al-Muddaththir (74), al-Qiyāma (75), al-Insān (76), al-Nabaʾ (78), al-Burūj (85), al-Aʿlā (87), al-Ghāshiya (88), al-Balad (90), al-Ḍuḥā (93), al-Sharḥ (94), al-Qadr (97), al-Ikhlāṣ (112), al-Falaq (113), and al-Nās (114).` +
      `\n\n` +
      `Ibn ʿAjība (1747–1809) was a Moroccan scholar and a master of the Shādhilī–Darqāwī path. His commentary, al-Baḥr al-Madīd ("The Vast Ocean"), is one of the great Sufi readings of the Qurʾān. This edition presents its Allusions section by section, with the Qurʾānic verses in Arabic and English, notes on the figures he cites, and a glossary.` +
      `\n\n` +
      `Here the stories of the prophets become a map of the soul, and the flood becomes a call: "O earth of the soul, swallow thy water." Ibn ʿAjība draws on the Ḥikam of Ibn ʿAṭāʾ Allāh, on al-Qushayrī and al-Wartajībī, and on the sayings of his own Shādhilī masters.` +
      `\n\n` +
      `The book is practical as well as contemplative. Its themes are courtesy with God, companionship with His friends, poverty and remembrance, and the passage from knowledge to witnessing.` +
      `\n\n` +
      `This is the first English translation of Ibn ʿAjība's Allusions gathered across these forty-two sūras, most of which appear in English for the first time — a master's reading of the Qurʾān as a guide for the heart.`,
    credits: [
      { role: 'Translated by', name: 'Hadeer Allam' },
      { role: 'Edited by', name: 'Leyya Kalla' },
    ],
  },
  {
    id: 'arais-al-bayan-brides',
    title: 'ʿArāʾis al-Bayān: The Brides of Elucidation',
    subtitle: 'The Forty-Two Sūra Collection',
    author: 'Rūzbahān al-Baqlī al-Shīrāzī',
    category: 'irfan-sufism',
    metaDescription:
      `ʿArāʾis al-Bayān: The Brides of Elucidation — Rūzbahān al-Baqlī's Sufi commentary on forty-two sūras of the Qurʾān, in English. Forthcoming from Quintessence Publishing.`,
    description:
      `Rūzbahān al-Baqlī called his commentary “The Brides of Elucidation”, for the hidden meanings of the Qurʾān are like brides, unveiled only to those who love them. This volume gathers his commentary on forty-two sūras, from al-Fātiḥa to al-Nās.` +
      `\n\n` +
      `The sūras, in the order of the muṣḥaf: al-Fātiḥa (1), al-Tawba (9), Hūd (11), al-Naḥl (16), al-Isrāʾ (17), al-Kahf (18), al-Nūr (24), al-Shuʿarāʾ (26), al-Naml (27), al-Qaṣaṣ (28), al-ʿAnkabūt (29), al-Sajda (32), Yā Sīn (36), al-Ṣāffāt (37), Ṣād (38), Fuṣṣilat (41), al-Dukhān (44), al-Aḥqāf (46), Qāf (50), al-Ṭūr (52), al-Najm (53), al-Qamar (54), al-Raḥmān (55), al-Wāqiʿa (56), al-Ḥadīd (57), al-Jumuʿa (62), al-Munāfiqūn (63), al-Mulk (67), al-Muddaththir (74), al-Qiyāma (75), al-Insān (76), al-Nabaʾ (78), al-Burūj (85), al-Aʿlā (87), al-Ghāshiya (88), al-Balad (90), al-Ḍuḥā (93), al-Sharḥ (94), al-Qadr (97), al-Ikhlāṣ (112), al-Falaq (113), and al-Nās (114).` +
      `\n\n` +
      `Rūzbahān (d. 606/1209) was a Persian Sufi master of Shiraz. He writes from vision, in dense and ecstatic language, and sets beside his own words the sayings of the early masters: Ibn ʿAṭāʾ, Sahl al-Tustarī, Jaʿfar al-Ṣādiq, al-Junayd and al-Ḥallāj. Each section gives the Qurʾānic Arabic and an English translation of the verses, followed by the commentary, with notes and a glossary.` +
      `\n\n` +
      `In these pages the breast of the gnostic is the niche of the Light Verse, and his heart is its glass. The sleepers of the Cave rest in the gardens of God’s holiness. Noah is told to build the ark, but not to rely upon it.` +
      `\n\n` +
      `The same forty-two sūras appear in al-Baḥr al-Madīd: The Allusions, so that Rūzbahān and Ibn ʿAjība may be read side by side.` +
      `\n\n` +
      `A master of love on the Book of God, now in English.`,
    credits: [{ role: 'Edited by', name: 'Leyya Kalla' }],
  },
  {
    id: 'the-utmost-elucidation',
    title: 'The Utmost Elucidation',
    subtitle: 'In the Discernment of Time',
    author: 'Dāwūd al-Qayṣarī',
    category: 'irfan-sufism',
    metaDescription:
      `The Utmost Elucidation — Dāwūd al-Qayṣarī's Sufi treatise on the metaphysics of time (dahr, ḥudūth dahrī, the cosmic days), in a facing-page Arabic–English edition. Forthcoming from Quintessence Publishing.`,
    description:
      `Everything that exists passes through time, yet few books dare to ask what time is. In this short treatise Dāwūd al-Qayṣarī does — bringing the full metaphysics of the school of Ibn ʿArabī to bear on the oldest question in philosophy.` +
      `\n\n` +
      `Qayṣarī (d. 751/1350) was the foremost early commentator on Ibn ʿArabī's Fuṣūṣ al-Ḥikam and a key link in the line that runs from al-Qūnawī through al-Kāshānī. Read from within the tradition of the Ahl al-Bayt, his Nihāyat al-Bayān sets out, in four short chapters, what time is, whether it is beginningless and endless, how it divides, and the great "days" of the Qurʾān.` +
      `\n\n` +
      `At its heart is a quiet revolution: that the world is preceded not in time but in perpetuity — origination in the aeon, ḥudūth dahrī — set down here some three centuries before the idea became famous in the school of Mīr Dāmād. And dahr, Qayṣarī reminds us, is a Name of God: "Revile not dahr, for dahr is God."` +
      `\n\n` +
      `From the instant to the aeon, he reads time as the measure of the persistence of existence, and follows it out to the cosmic days — where a single day may be a thousand years, or fifty thousand, or the blink of an eye.` +
      `\n\n` +
      `This edition presents the treatise for the first time with the Arabic text and a fresh, readable English translation on facing pages. A classic of ʿirfān on the metaphysics of time, now in English.`,
    credits: [
      { role: 'Translated by', name: 'Hadeer Allam' },
      { role: 'Edited by', name: 'Leyya Kalla' },
    ],
  },
  {
    id: 'dawning-lights-of-certitude',
    title: 'The Dawning Lights of Certitude',
    subtitle: 'On the Secrets of the Commander of the Faithful',
    author: 'Al-Ḥāfeẓ Rajab al-Bursī',
    category: 'irfan-sufism',
    description:
      `Some books describe the world; a few try to read it. The Dawning Lights of Certitude is one of the few — a visionary masterwork of Shīʿī gnosis that reads creation out of the letters of the Arabic alphabet, and sets ʿAlī ibn Abī Ṭālib (peace be upon him) at its axis.` +
      `\n\n` +
      `Written in early-fifteenth-century Ḥilla by al-Ḥāfiẓ Rajab al-Barsī — jurist, traditionist, and master of the science of letters — it has drawn and scandalized readers for six hundred years. Composed as a defense, at the risk of its author’s name, it now reaches English readers complete, with an introduction, a glossary, and a guide to its fourteen parts.` +
      `\n\n` +
      `Here the alif is the first created light and the point beneath the bāʾ the secret of origination; the Greatest Name lies hidden in the opening sūra; and the Commander of the Faithful speaks in sermons of cosmic grandeur. Through it all runs one claim — that the letters, the Names, the cosmos, and the Imams are a single unveiling of the One.` +
      `\n\n` +
      `Maximalist yet self-aware, it guards its own edge, recording the Imams’ own disavowal of those who would make them lords. It asks not for assent but for attention — look where it points, and see what dawns.` +
      `\n\n` +
      `A luminous, long-contested classic of Islamic gnosis, gathered and framed for the English reader at last.`,
    credits: [
      { role: 'Translated by', name: 'Hadeer Allam' },
      { role: 'Edited by', name: 'Leyya Kalla' },
    ],
  },
  {
    id: 'the-unlockings',
    title: 'The Unlockings',
    subtitle: 'Keys to the Secrets of the Bezels of Wisdom',
    author: 'Ṣadr al-Dīn al-Qūnawī',
    category: 'irfan-sufism',
    metaDescription:
      `The Unlockings (al-Fukūk) — Ṣadr al-Dīn al-Qūnawī's keys to the secrets of each bezel of Ibn al-ʿArabī's Fuṣūṣ al-Ḥikam. The seminal reading of the Fuṣūṣ, in English for the first time. Forthcoming from Quintessence Publishing.`,
    description:
      `Every later commentary on Ibn al-ʿArabī's Fuṣūṣ al-Ḥikam traces back to one source: the man who received the book from its author's own hands.` +
      `\n\n` +
      `Ṣadr al-Dīn al-Qūnawī (d. 673/1274) was Ibn al-ʿArabī's foremost disciple, closest companion and stepson — the channel through whom the whole school of waḥdat al-wujūd passed to the Persian-speaking world. His Kitāb al-Fukūk is the first and most authoritative word on the Fuṣūṣ, and it stands behind every great commentary that followed, from al-Jandī and al-Kāshānī to al-Qayṣarī.` +
      `\n\n` +
      `Yet al-Fukūk — "the unlockings" — is not a running commentary. It is a ring of keys. For each of the twenty-seven bezels it turns a single lock: the governing secret of that chapter, the reason that particular wisdom is joined to that particular prophet. Where the long commentaries explain, al-Fukūk reveals the hinge on which each explanation turns.` +
      `\n\n` +
      `Concise, demanding and luminous, it is the seed of the entire commentarial tradition and the closest reading we have to Ibn al-ʿArabī's own intent.` +
      `\n\n` +
      `Read from within the tradition of the Ahl al-Bayt, it is presented here in English for the first time — the master-key to the most influential book of Islamic mysticism.`,
    credits: [{ role: 'Edited by', name: 'Leyya Kalla' }],
  },
  {
    id: 'bezels-of-wisdom-commentary',
    title: 'Commentary on the Bezels of Wisdom',
    subtitle: 'Maṭlaʿ Khuṣūṣ al-Kalim',
    author: 'Dāwūd al-Qayṣarī',
    category: 'irfan-sufism',
    metaDescription:
      `Commentary on the Bezels of Wisdom (Maṭlaʿ Khuṣūṣ al-Kalim) — Dāwūd al-Qayṣarī's systematic commentary on Ibn al-ʿArabī's Fuṣūṣ al-Ḥikam, the standard teaching text of ʿirfān, its body brought into English. Forthcoming from Quintessence Publishing.`,
    description:
      `The Fuṣūṣ al-Ḥikam is the most influential — and most difficult — book of Islamic mysticism. For seven centuries, readers seeking to enter it have reached for one commentary above all.` +
      `\n\n` +
      `Dāwūd al-Qayṣarī (d. 751/1350) gathered the insights of his predecessors — al-Qūnawī, al-Jandī, al-Kāshānī — into the complete and systematic exposition of Ibn al-ʿArabī's masterwork. His Maṭlaʿ Khuṣūṣ al-Kalim became, and remains, the standard teaching text of theoretical ʿirfān, studied in the seminaries to this day.` +
      `\n\n` +
      `It opens with a celebrated prolegomena that lays out the whole metaphysics of the school — being and its unfolding, the divine names, the fixed entities, the Perfect Human, prophethood and sainthood — and then moves, phrase by phrase, through all twenty-seven bezels, from Adam to Muhammad.` +
      `\n\n` +
      `Mukhtar Ali's Horizons of Being brought the prolegomena into English. This edition carries the work forward into the body of the commentary itself — Qayṣarī's phrase-by-phrase reading of all twenty-seven bezels — the natural companion to the prolegomena, and the completion of it.` +
      `\n\n` +
      `Read from within the tradition of the Ahl al-Bayt, it is presented here in a fresh, modern English translation, pitched for today's reader: the key that unlocks the Fuṣūṣ, now in English.`,
    credits: [{ role: 'Edited by', name: 'Leyya Kalla' }],
  },
  {
    id: 'compendium-of-secrets',
    title: 'Compendium of Secrets',
    subtitle: 'The Sum of Secrets and the Source of Lights',
    author: 'Sayyid Ḥaydar al-Āmulī',
    category: 'irfan-sufism',
    metaDescription:
      `Compendium of Secrets (Jāmiʿ al-Asrār wa-Manbaʿ al-Anwār) — Sayyid Ḥaydar al-Āmulī's summa reconciling Twelver Shiʿism with the ʿirfān of Ibn al-ʿArabī. The foundational text of Shiʿi mysticism, in its first complete English translation. Forthcoming from Quintessence Publishing.`,
    description:
      `Can a Shiʿi be a Sufi, and a Sufi a Shiʿi? One book answered yes so completely that it founded a tradition.` +
      `\n\n` +
      `Sayyid Ḥaydar al-Āmulī (d. after 787/1385) was the great synthesiser of Shiʿi spirituality — a sayyid of the Ahl al-Bayt who entered the school of Ibn al-ʿArabī and never saw a contradiction. His Jāmiʿ al-Asrār wa-Manbaʿ al-Anwār is his masterwork: not a commentary but a summa, a single vast architecture of the inner sciences.` +
      `\n\n` +
      `It reconciles the Law, the Path and the Reality — sharīʿa, ṭarīqa, ḥaqīqa — as one undivided way, and it marries Twelver Shiʿism to the metaphysics of divine oneness, arguing that the true believer, the true knower and the true friend of God are one. At its heart stands walāya, sainthood, with the Imams as its living locus and seal.` +
      `\n\n` +
      `Ranging across tawḥīd, the divine names, prophethood and the Perfect Human, it is the foundational text of the Shiʿi reading of ʿirfān — known in the West until now chiefly through Henry Corbin's French edition.` +
      `\n\n` +
      `Presented here in its first complete English translation, it opens the tradition's great meeting-place of Shiʿism and Sufism to the English reader.`,
    credits: [{ role: 'Edited by', name: 'Leyya Kalla' }],
  },
];
