// SKU master: machine compatibility, roll width, print colours, handle type.
// Descriptions refreshed from the QuickBase Plant 9000 export.
// Machine lists widened from what actually ran, per the weekly planning sheet (01-12-2026).

export const SKUS = [
  {
    "sap_code": "33441",
    "description": "MONOPRIX SAC PAPIER LAD FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 1090,
    "gsm": 90,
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
    "weekly_usage_cartons": 257
  },
  {
    "sap_code": "33901",
    "description": "SAC KRAFT BRUN AMBIANT VIERGE FSC2",
    "customer": "Leclerc Drive",
    "roll_width_mm": 1110,
    "gsm": 90,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003697",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-4",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-4",
      "MC-2",
      "MC-3",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 1424,
    "weekly_usage_cartons": 329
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 410
  },
  {
    "sap_code": "35131",
    "description": "MONOPRIX - SAC KRAFT ALI FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 870,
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
    "weekly_usage_cartons": 956
  },
  {
    "sap_code": "35227",
    "description": "PROMOD - SAC PAPIER KRAFT GM FSC2",
    "customer": "Promod",
    "roll_width_mm": 1190,
    "gsm": 100,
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
    "weekly_usage_cartons": 183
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
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-4",
      "MC-5"
    ],
    "monthly_requirement_cartons": 200,
    "weekly_usage_cartons": 46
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
    "weekly_usage_cartons": 183
  },
  {
    "sap_code": "35627",
    "description": "CARREFOUR - SAC DE CAISSE PAPIER FSC2",
    "customer": "Carrefour France",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-1",
      "MC-4",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 14660,
    "weekly_usage_cartons": 3383
  },
  {
    "sap_code": "35644",
    "description": "CARREFOUR - BOLSA PAPEL FSC2",
    "customer": "Carrefour Spain",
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
      "MC-NL1",
      "MC-5",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 287,
    "weekly_usage_cartons": 66
  },
  {
    "sap_code": "35680",
    "description": "CFR BELGIUM - SAC PAPIER DE CAISSE FSC2",
    "customer": "Carrefour Belgium",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003696",
    "carton_sap_code": "1003530",
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-1",
      "MC-5",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 2904,
    "weekly_usage_cartons": 670
  },
  {
    "sap_code": "35718",
    "description": "ALDI BR KRAFT BAG INT. FLAT HANDLES FSC2",
    "customer": "ALDI",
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
      "MC-4",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 4700,
    "weekly_usage_cartons": 1085
  },
  {
    "sap_code": "35720",
    "description": "SAC KRAFT FRESH PM FD3A FSC2",
    "customer": "Bagheera",
    "roll_width_mm": 1090,
    "gsm": 90,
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 903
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
    "weekly_usage_cartons": 457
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
    "weekly_usage_cartons": 366
  },
  {
    "sap_code": "35858",
    "description": "MAISON DU MONDE - MM FSC2",
    "customer": "Maison du Monde",
    "roll_width_mm": 1010,
    "gsm": 80,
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 81
  },
  {
    "sap_code": "36020",
    "description": "CÉLIO - SAC MM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1050,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "36028",
    "description": "TLJ SAC KRAFT 20L PETIT CASINO FSC2",
    "customer": "PETIT CASINO",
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
      "MC-5",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 48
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
    "weekly_usage_cartons": 98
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
    "weekly_usage_cartons": 46
  },
  {
    "sap_code": "36749",
    "description": "320x155x390LA FOURCHE BROWN CARRIER PEFC",
    "customer": "La Fourche",
    "roll_width_mm": 980,
    "gsm": 150,
    "bags_per_carton": 150,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": "1003998",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 792,
    "weekly_usage_cartons": 183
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
    "weekly_usage_cartons": 1154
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
    "weekly_usage_cartons": 76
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 0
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
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 1320,
    "weekly_usage_cartons": 305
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
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 2752,
    "weekly_usage_cartons": 635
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
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 1320,
    "weekly_usage_cartons": 305
  },
  {
    "sap_code": "37091",
    "description": "MONOPRIX SAC KRAFT LA CANTINE FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 710,
    "gsm": 80,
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
    "weekly_usage_cartons": 0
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
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5",
      "MC-3"
    ],
    "monthly_requirement_cartons": 800,
    "weekly_usage_cartons": 185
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
    "weekly_usage_cartons": 177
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37216",
    "description": "BOUL DU MARCHE - SAC A POIGNEES FSC2",
    "customer": "Boulangerie du Marché",
    "roll_width_mm": 990,
    "gsm": 70,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37231",
    "description": "SAC BOX FOR TWO - SUSHI SHOP",
    "customer": "Sushi Shop",
    "roll_width_mm": 1110,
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
    "weekly_usage_cartons": 0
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
    "sap_code": "37247",
    "description": "SAC VAE 12LB GRAND -FSC2",
    "customer": "Burger King",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37248",
    "description": "SAC DELIVERY BK 2025  - FSC2",
    "customer": "Burger King",
    "roll_width_mm": 1000,
    "gsm": 75,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": "1004605",
    "carton_sap_code": "1004428",
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1",
      "MC-2"
    ],
    "monthly_requirement_cartons": 333,
    "weekly_usage_cartons": 77
  },
  {
    "sap_code": "37344",
    "description": "REFECTORY - SAC OP CHEF FSC2",
    "customer": "Refectory",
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
      "MC-3"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37382",
    "description": "SAC KRAFT U CAISSE VENTE X 250 FSC2",
    "customer": "System-U",
    "roll_width_mm": 990,
    "gsm": 85,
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
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37394",
    "description": "INTERMARCHE - SAC DÉMARCHE FSC2",
    "customer": "Intermarché",
    "roll_width_mm": 1030,
    "gsm": 85,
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37448",
    "description": "LIDL SOS BAG 320X160X390 BAG FSC2",
    "customer": "LIDL",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 125,
    "print_colors": 5,
    "handle_type": "FLAT",
    "paper_sap_code": "1003714",
    "carton_sap_code": "1004774",
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 5300,
    "weekly_usage_cartons": 1221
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 0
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37509",
    "description": "SAC KRAFT PAUL FR (250) 35789 FSC2",
    "customer": "Paul",
    "roll_width_mm": 710,
    "gsm": 70,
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
    "weekly_usage_cartons": 538
  },
  {
    "sap_code": "37561",
    "description": "SAC PAPIER CADEAU FRANPRIX FSC2",
    "customer": "Franprix",
    "roll_width_mm": 990,
    "gsm": 90,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37585",
    "description": "SAC PAPIER KRAFT MANDARINE MFP FSC2",
    "customer": "Mandarine MFP",
    "roll_width_mm": 990,
    "gsm": 90,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37626",
    "description": "MCD FR 15412033 BAG B FSC5",
    "customer": "McDonald's France",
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
    "sap_code": "37628",
    "description": "MCD FR 15762090 BAG C FSC5",
    "customer": "McDonald's France",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37640",
    "description": "INTERMARCH - SAC APPLI FSC 2",
    "customer": "Intermarché",
    "roll_width_mm": 1030,
    "gsm": 85,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37908",
    "description": "MCD DE 13229686 BAG B FSC5",
    "customer": "McDonald's Germany",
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
    "sap_code": "37909",
    "description": "MCD DE 15849204 BAG C FSC5",
    "customer": "McDonald's Germany",
    "roll_width_mm": 690,
    "gsm": 50,
    "bags_per_carton": 1000,
    "print_colors": 1,
    "handle_type": "SQR BOTTOM",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-SH-C",
    "primary_machine_only": true,
    "compatible_machines": [
      "MC-SH-C"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37189",
    "description": "CARREFOUR - BOLSA PAPEL FSC2",
    "customer": "Carrefour Spain",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": null,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37285",
    "description": "SAC KRAFT COURSES U DRIVE X250 FSC2",
    "customer": "System-U",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-2",
      "MC-3",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37522",
    "description": "MONOPRIX - SAC KRAFT ALI FSC2",
    "customer": "Monoprix",
    "roll_width_mm": 870,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-2",
      "MC-3",
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-6",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37907",
    "description": "LIDL SOS 320x160x390 BAG FSC2",
    "customer": "LIDL",
    "roll_width_mm": 990,
    "gsm": 80,
    "bags_per_carton": 125,
    "print_colors": 5,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2",
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-3",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-3",
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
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
    "weekly_usage_cartons": 0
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
    "paper_sap_code": null,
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
    "weekly_usage_cartons": 0
  },
  {
    "sap_code": "37649",
    "description": "CELIO - SAC GM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1250,
    "gsm": 100,
    "bags_per_carton": 125,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37393 Intersport GM"
  },
  {
    "sap_code": "37650",
    "description": "CELIO - SAC MM FSC2",
    "customer": "Célio",
    "roll_width_mm": 1050,
    "gsm": 85,
    "bags_per_carton": 175,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "36020 Célio MM"
  },
  {
    "sap_code": "37651",
    "description": "CELIO - SAC PM FSC2",
    "customer": "Célio",
    "roll_width_mm": 790,
    "gsm": 85,
    "bags_per_carton": 200,
    "print_colors": 2,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35780 Kiabi petit"
  },
  {
    "sap_code": "37680",
    "description": "BLACKSTORE - SAC PM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 790,
    "gsm": 85,
    "bags_per_carton": 300,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35780 Kiabi petit"
  },
  {
    "sap_code": "37681",
    "description": "BLACKSTORE - SAC MM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 910,
    "gsm": 90,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37392 Intersport MM"
  },
  {
    "sap_code": "37682",
    "description": "BLACKSTORE - SAC GM FSC2",
    "customer": "Blackstore",
    "roll_width_mm": 1250,
    "gsm": 100,
    "bags_per_carton": 150,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37393 Intersport GM"
  },
  {
    "sap_code": "37731",
    "description": "SAC KRAFT F AND L DRIVE FSC2",
    "customer": "",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "37285 U Drive"
  },
  {
    "sap_code": "37756",
    "description": "SAC CABAS PERMANENT 2026 FSC2",
    "customer": "",
    "roll_width_mm": 990,
    "gsm": 85,
    "bags_per_carton": 250,
    "print_colors": 2,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2",
      "MC-5",
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "assumed_from": "35426 Naturalia permanent"
  },
  {
    "sap_code": "37227",
    "description": "SELFRIDGES MED KRAFT BAG FSC2",
    "customer": "Selfridges",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37413",
    "description": "350X150X395 GO PUFF PAPER BAG 2025",
    "customer": "Gopuff",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL1",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL1"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37512",
    "description": "KIABI - PETIT SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37513",
    "description": "KIABI - MOYEN SAC PAPIER KRAFT BRUN FSC2",
    "customer": "Kiabi",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37714",
    "description": "SAC CABAS ETE 2026 FSC2",
    "customer": "",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37794",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 1 FSC2",
    "customer": "Carrefour",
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
      "MC-4",
      "MC-1",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37795",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 2 FSC2",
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
      "MC-1",
      "MC-2",
      "MC-4"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37796",
    "description": "CARREFOUR SAC 50 ANS - DESIGN 3 FSC2",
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
      "MC-1",
      "MC-NL1",
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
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
      "MC-2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37872",
    "description": "KRISPY KREME SOS BAG 2026 FSC2",
    "customer": "Krispy Kreme",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "37884",
    "description": "MPX - SAC KRAFT GRAND MODELE 2026 FSC2",
    "customer": "Monoprix",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "TWISTED",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-6",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-6"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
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
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 250,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-5",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-5"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  },
  {
    "sap_code": "38071",
    "description": "SAC PAPIER CADEAU FRANPRIX FSC2",
    "customer": "Franprix",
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
    "sap_code": "38083",
    "description": "TESCO PAPER SEPARATION BAG SAMPLE",
    "customer": "Tesco",
    "roll_width_mm": null,
    "gsm": null,
    "bags_per_carton": 200,
    "print_colors": 1,
    "handle_type": "FLAT",
    "paper_sap_code": null,
    "carton_sap_code": null,
    "primary_machine": "MC-NL2",
    "primary_machine_only": false,
    "compatible_machines": [
      "MC-NL2"
    ],
    "monthly_requirement_cartons": 0,
    "weekly_usage_cartons": 0,
    "machines_from": "Weekly planning sheet 01-12-2026"
  }
];
