import accounting from "./accounting.js";
import commerceEconomics from "./commerce_economics.js";
import biologyHumanFood from "./biology_human_food.js";
import chemistry from "./chemistry.js";
import physics from "./physics.js";
import mathematics from "./mathematics.js";
import geographyGeology from "./geography_geology.js";
import computingIct from "./computing_ict.js";
import languagesLiterature from "./languages_literature.js";
import humanitiesLogic from "./humanities_logic.js";

export const ALL_NOTES = [
  ...accounting,
  ...commerceEconomics,
  ...biologyHumanFood,
  ...chemistry,
  ...physics,
  ...mathematics,
  ...geographyGeology,
  ...computingIct,
  ...languagesLiterature,
  ...humanitiesLogic,
];

export default ALL_NOTES;

