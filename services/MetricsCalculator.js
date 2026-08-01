export const bmi=(weightKg,heightCm)=>weightKg>0&&heightCm>0?weightKg/Math.pow(heightCm/100,2):null;
export const waistToHeight=(waistCm,heightCm)=>waistCm>0&&heightCm>0?waistCm/heightCm:null;
export const homaIr=(glucoseMgDl,insulinMuL)=>glucoseMgDl>0&&insulinMuL>0?(glucoseMgDl*insulinMuL)/405:null;
