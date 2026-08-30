export interface FamilyConfig {
  familyTitle: string;
  familySubtitle: string;
  establishedYear: number | string;
  originCity: string;
  generationTerms: string[];
  contactPrivacy: boolean;
  adminPin: string;
}

export const defaultFamilyConfig: FamilyConfig = {
  familyTitle: "Keluarga Besar [Nama Trah / Kakek]",
  familySubtitle: "Merekam jejak silsilah, merawat memori leluhur, & menjaga simpul silaturahmi",
  establishedYear: 1948,
  originCity: "[Kota / Daerah Asal Asli Trah]",
  generationTerms: [
    "Generasi 1 (Sesepuh / Simbah)",
    "Generasi 2 (Anak & Menantu)",
    "Generasi 3 (Cucu)",
    "Generasi 4 (Cicit)",
    "Generasi 5 (Canggah)"
  ],
  contactPrivacy: false,
  adminPin: "1945"
};
