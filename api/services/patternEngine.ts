import type {
  MeasurementData,
  PatternParams,
  GradingRule,
  PostureCorrection,
  StyleType,
} from '../../shared/types.js';

export type SizeGrade = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export const SIZE_GRADES: Record<SizeGrade, number> = {
  S: -2,
  M: 0,
  L: 2,
  XL: 4,
  XXL: 6,
};

export interface GradingIncrements {
  chestCircumference: number;
  waistCircumference: number;
  shoulderWidth: number;
  jacketLength: number;
  sleeveLength: number;
  neckCircumference: number;
}

export const GRADING_INCREMENTS: GradingIncrements = {
  chestCircumference: 2.0,
  waistCircumference: 1.5,
  shoulderWidth: 0.6,
  jacketLength: 1.0,
  sleeveLength: 0.8,
  neckCircumference: 0.5,
};

export function calculatePostureCorrection(
  measurement: MeasurementData,
): PostureCorrection {
  let shoulderAdjust = 0;
  let chestAdjust = 0;
  let backAdjust = 0;
  let bellyAdjust = 0;
  const descriptions: string[] = [];

  switch (measurement.shoulderType) {
    case 'sloping':
      shoulderAdjust += 1.5;
      descriptions.push('溜肩修正');
      break;
    case 'square':
      shoulderAdjust -= 1.0;
      descriptions.push('端肩修正');
      break;
    case 'forward':
      shoulderAdjust += 0.5;
      chestAdjust += 0.5;
      backAdjust -= 0.3;
      descriptions.push('前倾肩修正');
      break;
    default:
      break;
  }

  switch (measurement.chestType) {
    case 'prominent':
      chestAdjust += 1.0;
      backAdjust -= 0.5;
      bellyAdjust -= 0.3;
      descriptions.push('挺胸修正');
      break;
    case 'flat':
      chestAdjust -= 0.5;
      descriptions.push('平胸修正');
      break;
    default:
      break;
  }

  switch (measurement.backType) {
    case 'hunched':
      chestAdjust -= 0.5;
      backAdjust += 1.0;
      descriptions.push('驼背修正');
      break;
    case 'flat':
      backAdjust -= 0.5;
      descriptions.push('平背修正');
      break;
    default:
      break;
  }

  switch (measurement.bellyType) {
    case 'prominent':
      chestAdjust -= 0.3;
      backAdjust -= 0.3;
      bellyAdjust += 1.5;
      descriptions.push('凸肚修正');
      break;
    case 'flat':
      bellyAdjust -= 0.5;
      descriptions.push('平腹修正');
      break;
    default:
      break;
  }

  return {
    shoulderAdjust: Number(shoulderAdjust.toFixed(2)),
    chestAdjust: Number(chestAdjust.toFixed(2)),
    backAdjust: Number(backAdjust.toFixed(2)),
    bellyAdjust: Number(bellyAdjust.toFixed(2)),
    description: descriptions.length > 0 ? descriptions.join('、') : '正常体型',
  };
}

export function generateBasePatternParams(
  measurement: MeasurementData,
  styleType: StyleType,
): PatternParams {
  const isSuit = styleType === 'suit';
  const postureCorrection = calculatePostureCorrection(measurement);

  const backWidth = measurement.acrossBack * 0.5 + (isSuit ? 0.5 : 0.3);
  const frontWidth = measurement.acrossFront * 0.5 + (isSuit ? 0.5 : 0.3);
  const armholeWidth = (measurement.chestCircumference / 4) * (isSuit ? 0.42 : 0.38);
  const neckWidth = measurement.neckCircumference / 3.14 - (isSuit ? 0.5 : 0.3);
  const shoulderAngle = measurement.shoulderSlope + postureCorrection.shoulderAdjust;
  const dartSize =
    ((measurement.chestCircumference - measurement.waistCircumference) / 2) *
    (isSuit ? 0.3 : 0.25);

  const gradingRules = generateGradingRules(measurement, styleType);

  return {
    backWidth: Number(backWidth.toFixed(2)),
    frontWidth: Number(frontWidth.toFixed(2)),
    armholeWidth: Number(armholeWidth.toFixed(2)),
    neckWidth: Number(neckWidth.toFixed(2)),
    shoulderAngle: Number(shoulderAngle.toFixed(2)),
    dartSize: Number(dartSize.toFixed(2)),
    dartPosition: isSuit ? 'waist' : 'chest',
    sideSeamAllowance: isSuit ? 1.5 : 1.2,
    shoulderSeamAllowance: isSuit ? 1.2 : 1.0,
    hemAllowance: isSuit ? 3.0 : 2.5,
    gradingRules,
    postureCorrection,
  };
}

export function generateGradingRules(
  measurement: MeasurementData,
  styleType: StyleType,
): GradingRule[] {
  const isSuit = styleType === 'suit';
  const rules: GradingRule[] = [];

  const sizeGrades: SizeGrade[] = ['S', 'M', 'L', 'XL', 'XXL'];

  const baseChest = measurement.chestCircumference;
  const chestIncrements = sizeGrades.map((size) => ({
    sizeDiff: SIZE_GRADES[size],
    increment: Number((baseChest + GRADING_INCREMENTS.chestCircumference * (SIZE_GRADES[size] / 2)).toFixed(2)),
  }));
  rules.push({
    dimension: 'chestCircumference',
    baseValue: baseChest,
    increments: chestIncrements.map((item) => ({
      sizeDiff: item.sizeDiff,
      increment: Number((item.increment - baseChest).toFixed(2)),
    })),
  });

  const baseWaist = measurement.waistCircumference;
  rules.push({
    dimension: 'waistCircumference',
    baseValue: baseWaist,
    increments: sizeGrades.map((size) => ({
      sizeDiff: SIZE_GRADES[size],
      increment: Number(
        (GRADING_INCREMENTS.waistCircumference * (SIZE_GRADES[size] / 2)).toFixed(2),
      ),
    })),
  });

  const baseShoulder = measurement.shoulderWidth;
  rules.push({
    dimension: 'shoulderWidth',
    baseValue: baseShoulder,
    increments: sizeGrades.map((size) => ({
      sizeDiff: SIZE_GRADES[size],
      increment: Number(
        (GRADING_INCREMENTS.shoulderWidth * (SIZE_GRADES[size] / 2)).toFixed(2),
      ),
    })),
  });

  const baseLength = isSuit
    ? measurement.backLength
    : (measurement.shirtLength ?? measurement.backLength);
  rules.push({
    dimension: isSuit ? 'jacketLength' : 'shirtLength',
    baseValue: baseLength,
    increments: sizeGrades.map((size) => ({
      sizeDiff: SIZE_GRADES[size],
      increment: Number(
        (GRADING_INCREMENTS.jacketLength * (SIZE_GRADES[size] / 2)).toFixed(2),
      ),
    })),
  });

  const baseSleeve = measurement.armLength;
  rules.push({
    dimension: 'sleeveLength',
    baseValue: baseSleeve,
    increments: sizeGrades.map((size) => ({
      sizeDiff: SIZE_GRADES[size],
      increment: Number(
        (GRADING_INCREMENTS.sleeveLength * (SIZE_GRADES[size] / 2)).toFixed(2),
      ),
    })),
  });

  const baseNeck = measurement.neckCircumference;
  rules.push({
    dimension: 'neckCircumference',
    baseValue: baseNeck,
    increments: sizeGrades.map((size) => ({
      sizeDiff: SIZE_GRADES[size],
      increment: Number(
        (GRADING_INCREMENTS.neckCircumference * (SIZE_GRADES[size] / 2)).toFixed(2),
      ),
    })),
  });

  return rules;
}

export function generateGradingResult(
  params: PatternParams,
  sizeGrade: SizeGrade,
): Record<string, number> {
  const result: Record<string, number> = {};

  for (const rule of params.gradingRules) {
    const increment = rule.increments.find(
      (inc) => inc.sizeDiff === SIZE_GRADES[sizeGrade],
    );
    if (increment) {
      result[rule.dimension] = Number(
        (rule.baseValue + increment.increment).toFixed(2),
      );
    }
  }

  result.grade = SIZE_GRADES[sizeGrade];
  result.sizeGrade = sizeGrade as unknown as number;

  return result;
}

export interface PatternGenerationResult {
  params: PatternParams;
  gradingResults: Record<SizeGrade, Record<string, number>>;
}

export function generatePattern(
  measurement: MeasurementData,
  styleType: StyleType,
): PatternGenerationResult {
  const params = generateBasePatternParams(measurement, styleType);

  const sizeGrades: SizeGrade[] = ['S', 'M', 'L', 'XL', 'XXL'];
  const gradingResults = {} as Record<SizeGrade, Record<string, number>>;

  for (const size of sizeGrades) {
    gradingResults[size] = generateGradingResult(params, size);
  }

  return {
    params,
    gradingResults,
  };
}
