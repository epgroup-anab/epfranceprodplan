// SKU master: machine compatibility, sizes, roll width, print colours, handle type, paper.
// Descriptions refreshed from the QuickBase Plant 9000 export.
// Machine lists widened from what actually ran, per the weekly planning sheet (01-12-2026).
// Sizes, roll width, gsm, print colours, handle and paper from the Product Specification
// Sheet as on 07.12.2026 ("actual details" where filled in); its run-on and alternate
// machines were added to each machine list, run-on machine first.

export const SKUS = [
  {
    "sap_code": "33441",
    "description": "MONOPRIX SAC PAPIER LAD FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 1112,
    "weekly_usage_cartons": 257,
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 21,
    "bag_height_cm": 35,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-2",
      "MC-3"
    ]
  },
  {
    "sap_code": "33901",
    "description": "SAC KRAFT BRUN AMBIANT VIERGE FSC2",
    "customer": "Leclerc Drive",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-1",
      "MC-3",
      "MC-4",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 1424,
    "weekly_usage_cartons": 329,
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 21,
    "bag_height_cm": 38,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-2",
      "MC-1",
      "MC-3",
      "MC-4",
      "MC-5"
    ]
  },
  {
    "sap_code": "34038",
    "description": "SAC KRAFT BRUN DOUBLE PAROI RECYCLE FSC2",
    "customer": "Internal/MTO",
    "roll_width_mm": 990,
    "gsm": 70,
    "bags_per_carton": 175,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 45,
    "cutting_length_cm": 56,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "34162",
    "description": "SAC KRAFT BRUN HYPER FSC2 LECLERC",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL1"
    ],
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "34394",
    "description": "MONOPRIX - SAC KRAFT GRAND MODELE FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 1070,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004061",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 1776,
    "weekly_usage_cartons": 410,
    "paper_description": "PURE KRAFT 85 GSM 1070MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 37,
    "bag_gusset_cm": 15,
    "bag_height_cm": 33.5,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "34670",
    "description": "CASINO SAC KRAFT 20L CORSICA FSC5 (NEW SAP CODE-36860)",
    "customer": "Sherpa",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL2",
      "MC-NL1"
    ],
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "35131",
    "description": "MONOPRIX - SAC KRAFT ALI FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 890,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004506",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 4144,
    "weekly_usage_cartons": 956,
    "paper_description": "PURE KRAFT 85 GSM 870 MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 28,
    "bag_gusset_cm": 14,
    "bag_height_cm": 38,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-2",
      "MC-3"
    ]
  },
  {
    "sap_code": "35183",
    "description": "SAC PAPIER KRAFT MANDARINE MFP FSC2 (NEW SAP CODE-36900)",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-5",
      "MC-3"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "35227",
    "description": "PROMOD - SAC PAPIER KRAFT GM FSC2",
    "customer": "Promod",
    "roll_width_mm": 1190,
    "gsm": 110,
    "bags_per_carton": 150,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004369",
    "carton_sap_code": "1004308",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 792,
    "weekly_usage_cartons": 183,
    "paper_description": "REC BROWNKRAFT NH ECOF 110GSM1190MM FSC5",
    "gsm_range": "110",
    "bag_width_cm": 44,
    "bag_gusset_cm": 14,
    "bag_height_cm": 40,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "35408",
    "description": "CASINO SAC PAPIER SHERPA 20L FSC2",
    "customer": "Sherpa",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-2",
      "MC-3",
      "MC-4",
      "MC-5"
    ],
    "monthly_requirement_cartons": 200,
    "weekly_usage_cartons": 46,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL1",
      "MC-4"
    ]
  },
  {
    "sap_code": "35426",
    "description": "NATURALIA SAC PAPIER PERMANENT FSC2",
    "customer": "Naturalia",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-2",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 792,
    "weekly_usage_cartons": 183,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL2",
      "MC-NL1",
      "MC-NL2"
    ]
  },
  {
    "sap_code": "35627",
    "description": "CARREFOUR - SAC DE CAISSE PAPIER FSC2",
    "customer": "Carrefour France",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-1",
      "MC-3",
      "MC-4",
      "MC-5",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 14660,
    "weekly_usage_cartons": 3383,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 33,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-1",
      "MC-4",
      "MC-5",
      "MC-3",
      "MC-NL2",
      "MC-NL1"
    ]
  },
  {
    "sap_code": "35644",
    "description": "CARREFOUR - BOLSA PAPEL FSC2",
    "customer": "Carrefour Spain",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 287,
    "weekly_usage_cartons": 66,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 34,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-5",
      "MC-NL2"
    ]
  },
  {
    "sap_code": "35680",
    "description": "CFR BELGIUM - SAC PAPIER DE CAISSE FSC2",
    "customer": "Carrefour Belgium",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-1",
      "MC-3",
      "MC-4",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 2904,
    "weekly_usage_cartons": 670,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 34,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-5",
      "MC-3",
      "MC-1",
      "MC-4",
      "MC-NL1"
    ]
  },
  {
    "sap_code": "35718",
    "description": "ALDI BR KRAFT BAG INT. FLAT HANDLES FSC2",
    "customer": "ALDI",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-2",
      "MC-4",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 4700,
    "weekly_usage_cartons": 1085,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 38,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL1",
      "MC-NL2",
      "MC-4"
    ]
  },
  {
    "sap_code": "35719",
    "description": "SAC KRAFT BRUN HYPER FSC2",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL1",
      "MC-NL2"
    ],
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "35720",
    "description": "SAC KRAFT FRESH PM FD3A FSC2",
    "customer": "Bagheera",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 21,
    "bag_height_cm": 37,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "35775",
    "description": "SAC PAPIER KRAFT SNACKING MFP FSC2(22+12x30) (NEW SAP CODE-36896)",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1004232",
    "roll_width_mm": 720,
    "gsm": 85,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 38,
    "spec_machines": [
      "MC-5"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "35778",
    "description": "SAC VAE A POIGNEES INT - BK FSC2",
    "customer": "Burger King",
    "roll_width_mm": 1030,
    "gsm": 75,
    "bags_per_carton": 250,
    "print_colors": 4,
    "handle_type": "FLAT",
    "paper_sap_code": "1003988",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 3912,
    "weekly_usage_cartons": 903,
    "paper_description": "RECYCLED BROWN KRAFT 75GSM 1030MM FSC5",
    "gsm_range": "75",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "35780",
    "description": "KIABI - PETIT SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": 790,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004016",
    "carton_sap_code": "1004289",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 1980,
    "weekly_usage_cartons": 457,
    "paper_description": "RECYCLED BROWN KRAFT 80GSM 790MM FSC5",
    "gsm_range": "80",
    "bag_width_cm": 27,
    "bag_gusset_cm": 11,
    "bag_height_cm": 31.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "35781",
    "description": "KIABI MOYEN SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": 1220,
    "gsm": 100,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004017",
    "carton_sap_code": "1004308",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 1584,
    "weekly_usage_cartons": 366,
    "paper_description": "RECYCLED BROWN KRAFT 100GSM 1220MM FSC5",
    "gsm_range": "100",
    "bag_width_cm": 44.5,
    "bag_gusset_cm": 15,
    "bag_height_cm": 34,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "35842",
    "description": "MORRISON PAPER BAG CARRIER",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 980,
    "gsm": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003998",
    "paper_description": "FIBREFORM BROWN 150GSM 980MM PEFC",
    "gsm_range": "150",
    "bag_width_cm": 32,
    "bag_gusset_cm": 15.5,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-4"
    ],
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "35858",
    "description": "MAISON DU MONDE - MM FSC2",
    "customer": "Maison du Monde",
    "roll_width_mm": 1010,
    "gsm": 85,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004507",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85 GSM 1010 MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 35,
    "bag_gusset_cm": 14,
    "bag_height_cm": 40.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "35867",
    "description": "KRISPY KREME SOS BAG FSC2",
    "customer": "Krispy Kreme",
    "roll_width_mm": 1340,
    "gsm": 110,
    "bags_per_carton": 125,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004758",
    "carton_sap_code": "1004813",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BLEACHED KRAFT 110 GSM 1340MM FSC MIX",
    "gsm_range": "110",
    "bag_width_cm": 40.2,
    "bag_gusset_cm": 25.5,
    "bag_height_cm": 45,
    "cutting_length_cm": 60,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "35981",
    "description": "CARREFOUR ITALIA - BORSA ALLA CASSA FSC2",
    "customer": "Carrefour Italy",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 350,
    "weekly_usage_cartons": 81,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 34,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "36019",
    "description": "CÉLIO - SAC PM FSC2",
    "customer": "Célio",
    "bags_per_carton": 250,
    "carton_sap_code": null,
    "roll_width_mm": 710,
    "gsm": 85,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30,
    "cutting_length_cm": 39,
    "spec_machines": [
      "MC-3"
    ],
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36020",
    "description": "CÉLIO - SAC MM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 175,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1003697",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 40,
    "bag_gusset_cm": 15,
    "bag_height_cm": 45,
    "cutting_length_cm": 56,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "36028",
    "description": "TLJ SAC KRAFT 20L PETIT CASINO FSC2",
    "customer": "PETIT CASINO",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-2",
      "MC-3",
      "MC-5",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL2",
      "MC-NL1"
    ]
  },
  {
    "sap_code": "36029",
    "description": "TLJ SAC KRAFT 20L CASINO SHOP FSC2",
    "customer": "Casino Shop",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 208,
    "weekly_usage_cartons": 48,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3",
      "MC-5",
      "MC-2"
    ]
  },
  {
    "sap_code": "36030",
    "description": "TLJ SAC KRAFT 20L SPAR FSC2",
    "customer": "SPAR",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 424,
    "weekly_usage_cartons": 98,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3",
      "MC-5",
      "MC-2"
    ]
  },
  {
    "sap_code": "36033",
    "description": "TLJ SAC KRAFT 20L VIVAL FSC2",
    "customer": "VIVAL (Casino Group)",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2"
    ],
    "monthly_requirement_cartons": 200,
    "weekly_usage_cartons": 46,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3",
      "MC-2"
    ]
  },
  {
    "sap_code": "36034",
    "description": "TLJ SAC KRAFT 20L PDTS CASINO FSC2 (32+16x39)",
    "customer": "PETIT CASINO",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL1",
      "MC-5",
      "MC-NL2"
    ],
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36077",
    "description": "MORRISONS BROWN PAPER BAG - WALES PEFC",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 980,
    "gsm": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003998",
    "paper_description": "FIBREFORM BROWN 150GSM 980MM PEFC",
    "gsm_range": "150",
    "bag_width_cm": 32,
    "bag_gusset_cm": 15.5,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-4"
    ],
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36078",
    "description": "MORRISONS PAPER CARRIER - SCOTLAND PEFC",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 980,
    "gsm": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003998",
    "paper_description": "FIBREFORM BROWN 150GSM 980MM PEFC",
    "gsm_range": "150",
    "bag_width_cm": 32,
    "bag_gusset_cm": 15.5,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-4"
    ],
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36079",
    "description": "MORRISONS PAPER BAG - UK PEFC",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 980,
    "gsm": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003998",
    "paper_description": "FIBREFORM BROWN 150GSM 980MM PEFC",
    "gsm_range": "150",
    "bag_width_cm": 32,
    "bag_gusset_cm": 15.5,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3",
      "MC-4"
    ],
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36131",
    "description": "MORRISONS TAKEAWAY BAG 320X155X390 (NEW SAP CODE-37522)",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 980,
    "gsm": 90,
    "print_colors": 0,
    "handle_type": "FLAT",
    "paper_sap_code": "1004286",
    "paper_description": "PURE KRAFT 90 GSM 980MM FSC3",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL2",
      "MC-4"
    ],
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36716",
    "description": "CARREFOUR SAC PAPIER DRIVE FSC2",
    "customer": "Carrefour France",
    "bags_per_carton": 100,
    "carton_sap_code": "1004361",
    "roll_width_mm": 1150,
    "gsm": 150,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003833",
    "paper_description": "FIBREFORM 3D PAPER 150GSM 1150MM FSC3",
    "gsm_range": "150",
    "bag_width_cm": 32,
    "bag_gusset_cm": 22,
    "bag_height_cm": 35,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-3"
    ],
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36743",
    "description": "SAC PAPIER CADEAU FRANPRIX FSC2 (32+16X38",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL2"
    ],
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36749",
    "description": "320x155x390LA FOURCHE BROWN CARRIER PEFC",
    "customer": "La Fourche",
    "roll_width_mm": 980,
    "gsm": 125,
    "bags_per_carton": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004730",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 792,
    "weekly_usage_cartons": 183,
    "paper_description": "FIBREFORM BROWN 125 GSM 980MM PEFC",
    "gsm_range": "125",
    "bag_width_cm": 32,
    "bag_gusset_cm": 15.5,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3",
      "MC-2",
      "MC-4"
    ]
  },
  {
    "sap_code": "36770",
    "description": "REFECTORY - SAC NOEL FSC2 (26+17+26)",
    "customer": "Refectory",
    "bags_per_carton": 225,
    "carton_sap_code": "1004376",
    "roll_width_mm": 890,
    "gsm": 70,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004359",
    "paper_description": "PURE KRAFT 70 GSM 890MM PAPER FSC3",
    "gsm_range": "70",
    "bag_width_cm": 26,
    "bag_gusset_cm": 17,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36784",
    "description": "INTERMARCHE - SAC BON SENS FSC 2",
    "customer": "Intermarché",
    "roll_width_mm": 1030,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004374",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-1",
      "MC-3"
    ],
    "monthly_requirement_cartons": 5000,
    "weekly_usage_cartons": 1154,
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 32,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4",
      "MC-1",
      "MC-3"
    ]
  },
  {
    "sap_code": "36794",
    "description": "NETTO - SAC DE CAISSE FSC2",
    "customer": "NETTO",
    "roll_width_mm": 1030,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004374",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 328,
    "weekly_usage_cartons": 76,
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 32,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "36860",
    "description": "AUCHAN - SAC KRAFT 20L CORSICA FSC2",
    "customer": "Auchan/Casino Corsica",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-NL2"
    ]
  },
  {
    "sap_code": "36890",
    "description": "MORR TAKEAWAY BAG PTD 320+155X390 FSC2",
    "customer": "Morrisons",
    "roll_width_mm": 980,
    "gsm": 90,
    "bags_per_carton": 300,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004286",
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 90 GSM 980MM FSC3",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL2",
      "MC-4"
    ]
  },
  {
    "sap_code": "36896",
    "description": "250 PAPIER KRAFT SNACKING MFP FSC2",
    "customer": "Mandarine MFP (Snacking)",
    "roll_width_mm": 710,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 1320,
    "weekly_usage_cartons": 305,
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5",
      "MC-3",
      "MC-2"
    ]
  },
  {
    "sap_code": "36900",
    "description": "SAC PAPIER KRAFT MANDARINE MFP FSC2",
    "customer": "Mandarine MFP",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 2752,
    "weekly_usage_cartons": 635,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-5",
      "MC-3",
      "MC-NL1",
      "MC-2"
    ]
  },
  {
    "sap_code": "36920",
    "description": "MFP SAC KRAFT RENFORCE FSC2",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": null,
    "roll_width_mm": 1150,
    "gsm": 150,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004438",
    "paper_description": "FF PAPER 150GSM 1150MM FSC3 PTD FRANPRIX",
    "gsm_range": "150",
    "bag_width_cm": 39,
    "bag_gusset_cm": 16,
    "bag_height_cm": 32,
    "cutting_length_cm": 43,
    "spec_machines": [
      "MC-4"
    ],
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "36961",
    "description": "SAC KRAFT PAUL F1 - 27100",
    "customer": "Boulangerie Paul",
    "roll_width_mm": 710,
    "gsm": 70,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003439",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 1320,
    "weekly_usage_cartons": 305,
    "paper_description": "RECYCLED BROWN KRAFT 70GSM 710MM FSC5",
    "gsm_range": "70",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37043",
    "description": "SAC PM ATF FSC2 SMALL twisted handle",
    "customer": "Leclerc Drive",
    "bags_per_carton": 300,
    "carton_sap_code": "1003530",
    "roll_width_mm": 750,
    "gsm": 100,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "NEW SAP-1",
    "paper_description": null,
    "gsm_range": "90",
    "bag_width_cm": 24,
    "bag_gusset_cm": 12,
    "bag_height_cm": 32,
    "cutting_length_cm": 41,
    "spec_machines": [
      "MC-6"
    ],
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37049",
    "description": "SAC MM ATF FSC2 Medium twisted handle",
    "customer": "Leclerc Drive",
    "bags_per_carton": 200,
    "carton_sap_code": "1003530",
    "roll_width_mm": 1110,
    "gsm": 90,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004567",
    "paper_description": "BLEACHED KRAFT 100 GSM 1110MM FSC MIX",
    "gsm_range": "100",
    "bag_width_cm": 40,
    "bag_gusset_cm": 14,
    "bag_height_cm": 31,
    "cutting_length_cm": 41,
    "spec_machines": [
      "MC-6"
    ],
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37091",
    "description": "MONOPRIX SAC KRAFT LA CANTINE FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 710,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 31,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37105",
    "description": "SAC KRAFT PM SUSHI SHOP",
    "customer": "Sushi Shop",
    "roll_width_mm": 750,
    "gsm": 80,
    "bags_per_carton": 400,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004490",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3",
      "MC-5"
    ],
    "monthly_requirement_cartons": 800,
    "weekly_usage_cartons": 185,
    "paper_description": "RECYCLED BROWN KRAFT 80 GSM 750MM FSC5",
    "gsm_range": "80",
    "bag_width_cm": 24,
    "bag_gusset_cm": 12,
    "bag_height_cm": 28,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-2",
      "MC-3"
    ]
  },
  {
    "sap_code": "37106",
    "description": "SAC KRAFT GM SUSHI SHOP",
    "customer": "Sushi Shop",
    "roll_width_mm": 990,
    "gsm": 90,
    "bags_per_carton": 300,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003622",
    "carton_sap_code": "1004522",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2"
    ],
    "monthly_requirement_cartons": 768,
    "weekly_usage_cartons": 177,
    "paper_description": "RECYCLED BROWN KRAFT 90GSM 990MM FSC5",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 27,
    "cutting_length_cm": 38,
    "spec_machines": [
      "MC-5",
      "MC-2"
    ]
  },
  {
    "sap_code": "37152",
    "description": "LA TARTE TROPEZIENNE",
    "customer": "La Tarte Tropézienne",
    "roll_width_mm": 910,
    "gsm": 80,
    "bags_per_carton": 200,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004106",
    "carton_sap_code": "1004523",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "NATURAL WKL BRIGHT 80GSMX910 MM FSCMIX",
    "gsm_range": "80",
    "bag_width_cm": 28,
    "bag_gusset_cm": 16,
    "bag_height_cm": 29,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37189",
    "description": "CARREFOUR - BOLSA PAPEL FSC2",
    "customer": "Carrefour Spain",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-1",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 34,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-NL1"
    ]
  },
  {
    "sap_code": "37216",
    "description": "BOUL DU MARCHE - SAC A POIGNEES FSC2",
    "customer": "Boulangerie du Marché",
    "roll_width_mm": 990,
    "gsm": 89,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 29,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-NL1"
    ]
  },
  {
    "sap_code": "37227",
    "description": "SELFRIDGES MED KRAFT BAG FSC2",
    "customer": "Selfridges",
    "roll_width_mm": 780,
    "gsm": 100,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004137",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "YELLOW PAPER SELFRIDGE 100 GSM 780MM",
    "gsm_range": "100",
    "bag_width_cm": 25.5,
    "bag_gusset_cm": 12,
    "bag_height_cm": 35.5,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37228",
    "description": "PK1007ABC SELFRIDGES LGE KRAFT BAG FSC2 (BLACK TH, YELLOW PATCH)",
    "customer": "",
    "bags_per_carton": 150,
    "carton_sap_code": "1004663",
    "roll_width_mm": 1230,
    "gsm": 110,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004831",
    "paper_description": "YELLOW SELFRIDGES FSC3 110GSM 1230MM",
    "gsm_range": null,
    "bag_width_cm": 45,
    "bag_gusset_cm": 15,
    "bag_height_cm": 47,
    "cutting_length_cm": 56,
    "spec_machines": [
      "MC-6"
    ],
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37230",
    "description": "LA TARTE TROPEZIENNE70 ANS",
    "customer": "La Tarte Tropézienne",
    "bags_per_carton": 200,
    "carton_sap_code": "1004523",
    "roll_width_mm": 910,
    "gsm": 80,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004106",
    "paper_description": "NATURAL WKL BRIGHT 80GSMX910 MM FSCMIX",
    "gsm_range": "80",
    "bag_width_cm": 28,
    "bag_gusset_cm": 16,
    "bag_height_cm": 29,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37231",
    "description": "SAC BOX FOR TWO - SUSHI SHOP",
    "customer": "Sushi Shop",
    "roll_width_mm": 1100,
    "gsm": 90,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004578",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BROWN KRAFT RECYCLED 90GSMX1110 MM FSC5",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 22,
    "bag_height_cm": 27,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37245",
    "description": "SAC VAE 4LB petit -FSC2",
    "customer": "Burger King",
    "roll_width_mm": 620,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-SH-B",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-B"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37246",
    "description": "SAC VAE 8LB MOYEN -FSC2",
    "customer": "Burger King",
    "roll_width_mm": 620,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004602",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-B",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-B"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BROWN RECYCLED KRAFT 630MM-50GSM FSC5",
    "gsm_range": "50",
    "bag_width_cm": 18,
    "bag_gusset_cm": 12.1,
    "bag_height_cm": 29,
    "cutting_length_cm": 35.5,
    "spec_machines": [
      "MC-SH-B"
    ]
  },
  {
    "sap_code": "37247",
    "description": "SAC VAE 12LB GRAND -FSC2",
    "customer": "Burger King",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004603",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BROWN RECYCLED KRAFT 700MM-50GSM FSC5",
    "gsm_range": "50",
    "bag_width_cm": 21.5,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-SH-C"
    ]
  },
  {
    "sap_code": "37248",
    "description": "SAC DELIVERY BK 2025  - FSC2",
    "customer": "Burger King",
    "roll_width_mm": 1030,
    "gsm": 70,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004605",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 333,
    "weekly_usage_cartons": 77,
    "paper_description": "BROWN RECYCLED KRAFT 1000MM-75GSM FSC5",
    "gsm_range": "75",
    "bag_width_cm": 30.5,
    "bag_gusset_cm": 18,
    "bag_height_cm": 44,
    "cutting_length_cm": 55,
    "spec_machines": [
      "MC-2"
    ]
  },
  {
    "sap_code": "37261",
    "description": "INTERMARCHÉ - SACWANTY FSC 2",
    "customer": "",
    "bags_per_carton": 250,
    "carton_sap_code": "1004428",
    "roll_width_mm": 1030,
    "gsm": 80,
    "print_colors": 4,
    "handle_type": "FLAT",
    "paper_sap_code": "1004374",
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 32,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-5",
      "MC-4"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37285",
    "description": "SAC KRAFT COURSES U DRIVE X250 FSC2",
    "customer": "System-U",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": null,
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-2",
      "MC-3",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 21,
    "bag_height_cm": 36.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37344",
    "description": "REFECTORY - SAC OP CHEF FSC2",
    "customer": "Refectory",
    "roll_width_mm": 890,
    "gsm": 70,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004359",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 70 GSM 890MM PAPER FSC3",
    "gsm_range": "70",
    "bag_width_cm": 26,
    "bag_gusset_cm": 17,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37382",
    "description": "SAC KRAFT U CAISSE VENTE X 250 FSC2",
    "customer": "System-U",
    "roll_width_mm": 990,
    "gsm": 90,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-2",
      "MC-NL2"
    ]
  },
  {
    "sap_code": "37392",
    "description": "INTERSPORT - SAC MM FSC2",
    "customer": "Intersport",
    "roll_width_mm": 910,
    "gsm": 90,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004492",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 90 GSM 910 MM FSC5",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 12,
    "bag_height_cm": 41,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37393",
    "description": "INTERSPORT - SAC GM FSC2",
    "customer": "Intersport",
    "roll_width_mm": 1250,
    "gsm": 100,
    "bags_per_carton": 150,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004653",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 100GSM 1250 MM FSC5",
    "gsm_range": "100",
    "bag_width_cm": 45,
    "bag_gusset_cm": 16,
    "bag_height_cm": 49,
    "cutting_length_cm": 60,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37394",
    "description": "INTERMARCHE - SAC DÉMARCHE FSC2",
    "customer": "Intermarché",
    "roll_width_mm": 1030,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004374",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 32,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37400",
    "description": "SAC KRAFT ISOTHERME X 175 FSC2",
    "customer": "Internal/MTO",
    "roll_width_mm": 990,
    "gsm": 70,
    "bags_per_carton": 175,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003897",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 70GSM 990MM FSC5",
    "gsm_range": "70",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 45.5,
    "cutting_length_cm": 56.5,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37412",
    "description": "TOTE BAG 320X160X225MM FSC2",
    "customer": "",
    "bags_per_carton": 250,
    "carton_sap_code": "1004428",
    "roll_width_mm": 990,
    "gsm": 90,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003748",
    "paper_description": "BROWN VIRGIN KRAFT 90 GSM 1060M ECOM",
    "gsm_range": "90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 23,
    "cutting_length_cm": 34,
    "spec_machines": [
      "MC-NL1"
    ],
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37413",
    "description": "350X150X395 GO PUFF PAPER BAG 2025",
    "customer": "Gopuff",
    "roll_width_mm": 1030,
    "gsm": 110,
    "bags_per_carton": 200,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004081",
    "carton_sap_code": null,
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 110 GSM 1030MM FSC3",
    "gsm_range": "110",
    "bag_width_cm": 35,
    "bag_gusset_cm": 15,
    "bag_height_cm": 40,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL1"
    ]
  },
  {
    "sap_code": "37448",
    "description": "LIDL SOS BAG 320X160X390 BAG FSC2",
    "customer": "LIDL",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 125,
    "print_colors": 5,
    "handle_type": "FLAT",
    "paper_sap_code": "1003714",
    "carton_sap_code": "1004774",
    "primary_machine": "MC-1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-1",
      "MC-2",
      "MC-3",
      "MC-5"
    ],
    "monthly_requirement_cartons": 5300,
    "weekly_usage_cartons": 1221,
    "paper_description": "PURE KRAFT 80 GSM 990MM FSC3",
    "gsm_range": "80",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 40,
    "cutting_length_cm": 51,
    "spec_machines": [
      "MC-1"
    ]
  },
  {
    "sap_code": "37451",
    "description": "MPX SAC PAPIER KRAFT SNACKING FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 710,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-3"
    ]
  },
  {
    "sap_code": "37455",
    "description": "SAC VAE BLANC DUO MYSTERE FSC2",
    "customer": "Burger King",
    "roll_width_mm": 1030,
    "gsm": 70,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004664",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BLEACHED KRAFT 70 GSM 1030MM FSC MIX",
    "gsm_range": "70",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37496",
    "description": "REFECTORY SAC NOEL 2025 FSC2",
    "customer": "Refectory",
    "bags_per_carton": 250,
    "carton_sap_code": "1004376",
    "roll_width_mm": 890,
    "gsm": 70,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004359",
    "paper_description": "PURE KRAFT 70 GSM 890MM PAPER FSC3",
    "gsm_range": "70",
    "bag_width_cm": 26,
    "bag_gusset_cm": 17,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37507",
    "description": "SAC KRAFT PAUL LE CAFE (250) 35787 FSC2",
    "customer": "Paul",
    "roll_width_mm": 710,
    "gsm": 70,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003439",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3",
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 70GSM 710MM FSC5",
    "gsm_range": "70",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-2"
    ]
  },
  {
    "sap_code": "37509",
    "description": "SAC KRAFT PAUL FR (250) 35789 FSC2",
    "customer": "Paul",
    "roll_width_mm": 710,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003439",
    "carton_sap_code": "1004232",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 2333,
    "weekly_usage_cartons": 538,
    "paper_description": "RECYCLED BROWN KRAFT 70GSM 710MM FSC5",
    "gsm_range": "70",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-3"
    ]
  },
  {
    "sap_code": "37510",
    "description": "SAC PM QR CODE SUSHISHOP",
    "customer": "Leclerc Drive",
    "bags_per_carton": 400,
    "carton_sap_code": "1004428",
    "roll_width_mm": 750,
    "gsm": 80,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004490",
    "paper_description": "RECYCLED BROWN KRAFT 80 GSM 750MM FSC5",
    "gsm_range": "80",
    "bag_width_cm": 24,
    "bag_gusset_cm": 12,
    "bag_height_cm": 28,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-2"
    ],
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37512",
    "description": "KIABI - PETIT SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": 790,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004016",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "RECYCLED BROWN KRAFT 80GSM 790MM FSC5",
    "gsm_range": "80",
    "bag_width_cm": 27,
    "bag_gusset_cm": 11,
    "bag_height_cm": 31.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37513",
    "description": "KIABI - MOYEN SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": 1220,
    "gsm": 100,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004017",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "RECYCLED BROWN KRAFT 100GSM 1220MM FSC5",
    "gsm_range": "100",
    "bag_width_cm": 44.5,
    "bag_gusset_cm": 15,
    "bag_height_cm": 34,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37522",
    "description": "MONOPRIX - SAC KRAFT ALI FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 870,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004506",
    "carton_sap_code": null,
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85 GSM 870 MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 28,
    "bag_gusset_cm": 14,
    "bag_height_cm": 38,
    "cutting_length_cm": 48,
    "spec_machines": [
      "MC-2"
    ]
  },
  {
    "sap_code": "37561",
    "description": "SAC PAPIER CADEAU FRANPRIX FSC2",
    "customer": "Franprix",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-NL1"
    ]
  },
  {
    "sap_code": "37585",
    "description": "SAC PAPIER KRAFT MANDARINE MFP FSC2",
    "customer": "Mandarine MFP",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3"
    ]
  },
  {
    "sap_code": "37609",
    "description": "CARREFOUR ITALIA - BORSA ALLA CASSA FSC2(OLD SAP CODE-35981)",
    "customer": "Carrefour France",
    "bags_per_carton": 250,
    "carton_sap_code": "1003530",
    "roll_width_mm": 990,
    "gsm": 85,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 34,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-NL1"
    ],
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37611",
    "description": "SAC PAPIER KRAFT SNACKING MFP FSC2",
    "customer": "Franprix",
    "roll_width_mm": 710,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 3,
    "handle_type": "FLAT",
    "paper_sap_code": "1004553",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80GSM 710 MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 22,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-5",
      "MC-3",
      "MC-2"
    ]
  },
  {
    "sap_code": "37626",
    "description": "MCD FR 15412033 BAG B FSC5",
    "customer": "McDonald's France",
    "roll_width_mm": 620,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 2,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1003613",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-B",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-B"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 50GSM 620MM FSC5",
    "gsm_range": "50",
    "bag_width_cm": 18,
    "bag_gusset_cm": 12.1,
    "bag_height_cm": 29,
    "cutting_length_cm": 35.5,
    "spec_machines": [
      "MC-SH-B"
    ]
  },
  {
    "sap_code": "37628",
    "description": "MCD FR 15762090 BAG C FSC5",
    "customer": "McDonald's France",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 2,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004700",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "MG BROWNKRAFT 50GSM 690MM BAGS FSC5 K90",
    "gsm_range": "50",
    "bag_width_cm": 21.5,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-SH-C"
    ]
  },
  {
    "sap_code": "37640",
    "description": "INTERMARCH - SAC APPLI FSC 2",
    "customer": "Intermarché",
    "roll_width_mm": 1030,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004374",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 32,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37646",
    "description": "SAC VAE BLANC -BURGER MYSTERE FSC2",
    "customer": "Leclerc Drive",
    "bags_per_carton": 250,
    "carton_sap_code": "1004232",
    "roll_width_mm": 1030,
    "gsm": 70,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004664",
    "paper_description": "BLEACHED KRAFT 70 GSM 1030MM FSC MIX",
    "gsm_range": "70",
    "bag_width_cm": 32,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ],
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "spec sheet 07.12.2026"
  },
  {
    "sap_code": "37649",
    "description": "CELIO - SAC GM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1270,
    "gsm": 120,
    "bags_per_carton": 125,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "NEW SAP-1",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37393 Intersport GM",
    "paper_description": "RECYCLED BROWN KRAFT 120GSM 1270MM FSC2",
    "gsm_range": "120",
    "bag_width_cm": 45,
    "bag_gusset_cm": 17,
    "bag_height_cm": 49,
    "cutting_length_cm": 60,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37650",
    "description": "CELIO - SAC MM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1150,
    "gsm": 95,
    "bags_per_carton": 175,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "NEW SAP-3",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "36020 Célio MM",
    "paper_description": "RECYCLED BROWN KRAFT 100GSM 1130MM FSC2",
    "gsm_range": "100",
    "bag_width_cm": 40,
    "bag_gusset_cm": 15,
    "bag_height_cm": 45.5,
    "cutting_length_cm": 56,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37651",
    "description": "CELIO - SAC PM FSC2",
    "customer": "Célio",
    "roll_width_mm": 790,
    "gsm": 90,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": "NEW SAP-2",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35780 Kiabi petit",
    "paper_description": "RECYCLED BROWN KRAFT 90GSM 790MM FSC2",
    "gsm_range": "90",
    "bag_width_cm": 26,
    "bag_gusset_cm": 12,
    "bag_height_cm": 32,
    "cutting_length_cm": 41,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37667",
    "description": "SAC DELIVERY BK 2026 - FSC2",
    "customer": "Burger King",
    "roll_width_mm": 1000,
    "gsm": 75,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004605",
    "carton_sap_code": null,
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3",
      "MC-6",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "BROWN RECYCLED KRAFT 1000MM-75GSM FSC5",
    "gsm_range": "75",
    "bag_width_cm": 30.5,
    "bag_gusset_cm": 18,
    "bag_height_cm": 44,
    "cutting_length_cm": 55,
    "spec_machines": [
      "MC-2"
    ]
  },
  {
    "sap_code": "37680",
    "description": "BLACKSTORE - SAC PM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 730,
    "gsm": 90,
    "bags_per_carton": 300,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004800",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35780 Kiabi petit",
    "paper_description": "BLEACHED KRAFT 90 GSM 730MM FSC MIX",
    "gsm_range": "90",
    "bag_width_cm": 23,
    "bag_gusset_cm": 12,
    "bag_height_cm": 32.8,
    "cutting_length_cm": 40,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37681",
    "description": "BLACKSTORE - SAC MM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 910,
    "gsm": 100,
    "bags_per_carton": 200,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004100",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37392 Intersport MM",
    "paper_description": "NATURAL WKL BRIGHT 100GSMX910 MM FSCMIX",
    "gsm_range": "100",
    "bag_width_cm": 32,
    "bag_gusset_cm": 12,
    "bag_height_cm": 41.3,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37682",
    "description": "BLACKSTORE - SAC GM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 1250,
    "gsm": 110,
    "bags_per_carton": 150,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004789",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37393 Intersport GM",
    "paper_description": "BLEACHED KRAFT 110 GSM 1250MM FSC MIX",
    "gsm_range": "110",
    "bag_width_cm": 45,
    "bag_gusset_cm": 16,
    "bag_height_cm": 49,
    "cutting_length_cm": 60,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37714",
    "description": "SAC CABAS ETE 2026 FSC2",
    "customer": "",
    "roll_width_mm": 910,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1004106",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "NATURAL WKL BRIGHT 80GSMX910 MM FSCMIX",
    "gsm_range": "80",
    "bag_width_cm": 26,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37731",
    "description": "SAC KRAFT F AND L DRIVE FSC2",
    "customer": "",
    "roll_width_mm": 1090,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-4",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37285 U Drive",
    "paper_description": "PURE KRAFT 85GSM 1090MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 21,
    "bag_height_cm": 38,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-3"
    ]
  },
  {
    "sap_code": "37756",
    "description": "SAC CABAS PERMANENT 2026 FSC2",
    "customer": "",
    "roll_width_mm": 910,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004106",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35426 Naturalia permanent",
    "paper_description": "NATURAL WKL BRIGHT 80GSMX910 MM FSCMIX",
    "gsm_range": "80",
    "bag_width_cm": 26,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37794",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 1 FSC2",
    "customer": "Carrefour",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-1",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 35,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37795",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 2 FSC2",
    "customer": "Carrefour",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-1",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 33,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37796",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 3 FSC2",
    "customer": "Carrefour",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-1",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 33,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-4"
    ]
  },
  {
    "sap_code": "37797",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 4 FSC2",
    "customer": "Carrefour",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37858",
    "description": "MCD DE 05565435 BAG LRG HANDLED FSC5",
    "customer": "McDonald's",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1005013",
    "carton_sap_code": null,
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "RECYCLED BROWN KRAFT 80GSM 990MM FSC5 KT",
    "gsm_range": "80",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 35,
    "cutting_length_cm": 45,
    "spec_machines": [
      "MC-2"
    ]
  },
  {
    "sap_code": "37872",
    "description": "KRISPY KREME SOS BAG 2026 FSC2",
    "customer": "Krispy Kreme",
    "roll_width_mm": 1340,
    "gsm": 110,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004758",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "BLEACHED KRAFT 110 GSM 1340MM FSC MIX",
    "gsm_range": "110",
    "bag_width_cm": 40.2,
    "bag_gusset_cm": 25.5,
    "bag_height_cm": 45,
    "cutting_length_cm": 60,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37884",
    "description": "MPX - SAC KRAFT GRAND MODELE 2026 FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 1070,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": "1004061",
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 85 GSM 1070MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 37,
    "bag_gusset_cm": 15,
    "bag_height_cm": 33.5,
    "cutting_length_cm": 44,
    "spec_machines": [
      "MC-6"
    ]
  },
  {
    "sap_code": "37907",
    "description": "LIDL SOS 320x160x390 BAG FSC2",
    "customer": "LIDL",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 125,
    "print_colors": 4,
    "handle_type": "FLAT",
    "paper_sap_code": "1003714",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-2",
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80 GSM 990MM FSC3",
    "gsm_range": "80",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "37908",
    "description": "MCD DE 13229686 BAG B FSC5",
    "customer": "McDonald's Germany",
    "roll_width_mm": 620,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 2,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1003613",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-B",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-B"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "RECYCLED BROWN KRAFT 50GSM 620MM FSC5",
    "gsm_range": "50",
    "bag_width_cm": 18,
    "bag_gusset_cm": 12.1,
    "bag_height_cm": 29,
    "cutting_length_cm": 35.5,
    "spec_machines": [
      "MC-SH-B"
    ]
  },
  {
    "sap_code": "37909",
    "description": "MCD DE 15849204 BAG C FSC5",
    "customer": "McDonald's Germany",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 2,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004700",
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "MG BROWNKRAFT 50GSM 690MM BAGS FSC5 K90",
    "gsm_range": "50",
    "bag_width_cm": 21.5,
    "bag_gusset_cm": 12,
    "bag_height_cm": 30.5,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-SH-C"
    ]
  },
  {
    "sap_code": "37934",
    "description": "INTERMARCHE - SAC (NEW CODE)",
    "customer": "Intermarché",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37941",
    "description": "TLJ SAC KRAFT 20L VIVAL FSC2 2C",
    "customer": "VIVAL (Casino Group)",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": []
  },
  {
    "sap_code": "37942",
    "description": "TLJ SAC KRAFT 20L CASINO FSC2 1C",
    "customer": "Casino",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-4",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39.5,
    "cutting_length_cm": 50,
    "spec_machines": []
  },
  {
    "sap_code": "37978",
    "description": "CFR BELGIUM - SAC PAPIER DE CAISSE FSC2",
    "customer": "Carrefour Belgium",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003714",
    "carton_sap_code": null,
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-1",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "paper_description": "PURE KRAFT 80 GSM 990MM FSC3",
    "gsm_range": "80/85/90",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 35,
    "cutting_length_cm": 45,
    "spec_machines": [
      "MC-NL1"
    ]
  },
  {
    "sap_code": "37980",
    "description": "CFR BELGIUM - SAC PAPIER DE CAISSE (NEW CODE)",
    "customer": "Carrefour",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "38000",
    "description": "LF - SAC CABAS HIVER 2026 FSC2",
    "customer": "",
    "roll_width_mm": 910,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1004106",
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "NATURAL WKL BRIGHT 80GSMX910 MM FSCMIX",
    "bag_width_cm": 26,
    "bag_gusset_cm": 18,
    "bag_height_cm": 26,
    "cutting_length_cm": 37,
    "spec_machines": [
      "MC-5"
    ]
  },
  {
    "sap_code": "38071",
    "description": "SAC PAPIER CADEAU FRANPRIX FSC2",
    "customer": "Franprix",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": null,
    "primary_machine": "MC-1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 85GSM 990MM FSC3",
    "bag_width_cm": 32,
    "bag_gusset_cm": 16,
    "bag_height_cm": 39,
    "cutting_length_cm": 50,
    "spec_machines": [
      "MC-1"
    ]
  },
  {
    "sap_code": "38083",
    "description": "TESCO PAPER SEPARATION BAG SAMPLE",
    "customer": "Tesco",
    "roll_width_mm": 1030,
    "gsm": 85,
    "bags_per_carton": 200,
    "print_colors": 0,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004374",
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026",
    "paper_description": "PURE KRAFT 80GSM 1030MM PAPER FSC3",
    "bag_width_cm": 34.5,
    "bag_gusset_cm": 15,
    "bag_height_cm": 21.5,
    "cutting_length_cm": 33,
    "spec_machines": [
      "MC-NL2"
    ]
  }
];
