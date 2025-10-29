export const NAIRA_DENOMINATIONS = [5, 10, 20, 50, 100, 200, 500, 1000] as const;

export type NairaDenomination = typeof NAIRA_DENOMINATIONS[number];

export interface SecurityFeature {
  name: string;
  description: string;
  checkMethod: string;
}

export const SECURITY_FEATURES: Record<NairaDenomination, SecurityFeature[]> = {
  5: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "G-Switch Transparent Window", description: "Color-changing transparent window", checkMethod: "transparency" },
    { name: "Shadow Image", description: "Faint image visible when held to light", checkMethod: "watermark" },
    { name: "Tactile Marks", description: "Raised dots for visually impaired", checkMethod: "texture" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  10: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "G-Switch Transparent Window", description: "Color-changing transparent window", checkMethod: "transparency" },
    { name: "Shadow Image", description: "Faint image visible when held to light", checkMethod: "watermark" },
    { name: "Tactile Marks", description: "Raised dots for visually impaired", checkMethod: "texture" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  20: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "G-Switch Transparent Window", description: "Color-changing transparent window", checkMethod: "transparency" },
    { name: "Shadow Image", description: "Faint image visible when held to light", checkMethod: "watermark" },
    { name: "Tactile Marks", description: "Raised dots for visually impaired", checkMethod: "texture" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  50: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "G-Switch Transparent Window", description: "Color-changing transparent window", checkMethod: "transparency" },
    { name: "Shadow Image", description: "Faint image visible when held to light", checkMethod: "watermark" },
    { name: "Tactile Marks", description: "Raised dots for visually impaired", checkMethod: "texture" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  100: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "Electrotype Watermark", description: "Multi-tone watermark visible when held to light", checkMethod: "watermark" },
    { name: "Security Thread", description: "Embedded thread with microprinting", checkMethod: "thread" },
    { name: "OVMI", description: "Optical Variable Magnetic Ink", checkMethod: "color_shift" },
    { name: "Tactile Marks", description: "Raised dots for visually impaired", checkMethod: "texture" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  200: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "Electrotype Watermark", description: "Multi-tone watermark visible when held to light", checkMethod: "watermark" },
    { name: "Security Thread", description: "Embedded thread with microprinting", checkMethod: "thread" },
    { name: "OVI", description: "Color-shifting ink", checkMethod: "color_shift" },
    { name: "Lift-Twin", description: "Latent image: Eagle & 200", checkMethod: "latent_image" },
    { name: "Gold/Silver Patch", description: "Metallic security patch", checkMethod: "metallic" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  500: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "Electrotype Watermark", description: "Multi-tone watermark visible when held to light", checkMethod: "watermark" },
    { name: "Security Thread", description: "Embedded thread with microprinting", checkMethod: "thread" },
    { name: "OVI", description: "Color-shifting ink", checkMethod: "color_shift" },
    { name: "Lift-Twin", description: "Latent image: Eagle & 500", checkMethod: "latent_image" },
    { name: "Gold/Silver Patch", description: "Metallic security patch", checkMethod: "metallic" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
  1000: [
    { name: "Intaglio Raised Print", description: "Raised printing that can be felt", checkMethod: "texture" },
    { name: "Electrotype Watermark", description: "Multi-tone watermark visible when held to light", checkMethod: "watermark" },
    { name: "Security Thread", description: "Embedded thread with microprinting", checkMethod: "thread" },
    { name: "OVI", description: "Color-shifting ink", checkMethod: "color_shift" },
    { name: "Kinegram/Holographic Patch", description: "Holographic security element", checkMethod: "hologram" },
    { name: "Serial Number", description: "Unique identification number", checkMethod: "ocr" },
  ],
};

export const DENOMINATION_COLORS: Record<NairaDenomination, string> = {
  5: "#8B4513",
  10: "#800080",
  20: "#008000",
  50: "#0000FF",
  100: "#FF0000",
  200: "#FFA500",
  500: "#FFD700",
  1000: "#4B0082",
};