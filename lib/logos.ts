const entries: [string, string, number, number][] = [
  ["43", "IKEA", 93, 39], ["30", "Carter's", 95, 21], ["1-1", "Slazenger", 100, 25], ["8", "Türk Eğitim Vakfı", 52, 48], ["24", "Civil", 90, 35],
  ["26", "Panço", 98, 32], ["4", "Ramsey", 90, 13], ["6", "Kip", 90, 26], ["28", "Saat&Saat", 89, 19], ["27", "İKSV", 85, 42],
  ["23", "İstanbul Kent Üniversitesi", 95, 38], ["othello", "Othello", 120, 27], ["penelope", "Penelope", 82, 44], ["kemal-tanca", "Kemal Tanca", 120, 26],
  ["mocassini", "Mocassini", 120, 21], ["46", "Süvari", 86, 24], ["38", "Gürmen Group", 51, 42], ["41", "Inveon", 100, 16], ["37", "Turatel", 92, 26],
  ["44", "Alışgidiş", 97, 27], ["19", "Voltify", 90, 35], ["17", "Sadal", 98, 23], ["31", "S-line", 99, 29], ["18", "Sendapex", 100, 28],
  ["14", "İTK", 36, 50], ["25", "İTK Spor Kulübü", 96, 37], ["7", "Manta Outdoor", 44, 47], ["32", "Setmina", 100, 22], ["39", "Exquise", 84, 13],
  ["5", "Miny Center", 92, 19], ["3", "e-Light", 74, 31], ["11", "Mucit Panda", 99, 26], ["12", "Markam SMS", 92, 17], ["13", "B2B Spor", 97, 22],
  ["15", "Sporpark", 86, 42], ["backbond", "Back & Bond", 103, 35], ["mayas", "Maya's Professional", 120, 30], ["45", "Maya Textile", 93, 31],
  ["40", "Gönderi", 92, 32], ["42", "Ino", 63, 25], ["35", "ELT 21", 54, 47], ["10", "İstanbul İnsani Yardım Derneği", 82, 16], ["22", "Isabel Abbey", 77, 46],
  ["2", "İKSV Tiyatro", 99, 29], ["36", "İKSV Film", 87, 42], ["34", "İKSV Caz", 99, 34], ["16", "İKSV Müzik", 93, 39], ["29", "İKSV Tasarım", 100, 28],
  ["9", "Salon İKSV", 54, 48], ["20", "İstanbul Kent Üniversitesi Diş Hastanesi", 100, 30], ["21", "İstanbul Kent Üniversitesi Kütüphanesi", 85, 42],
  ["33", "İstanbul Kent Üniversitesi AR-GE Ofisi", 100, 31],
];

export const LOGOS = entries.map(([file, name, width, height]) => ({ src: `/logolar/${file}.webp`, name, width, height }));
