// Step 1: Assessed BOE Data
const assessedData = {
  40325141031: {
    boe_no: "40325141031",
    status: "Assessed",
    pdf_date: "07/03/2025 17:55:31",
    amount: "3,013.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425194368: {
    boe_no: "40425194368",
    status: "Assessed",
    pdf_date: "04/04/2025 17:30:23",
    amount: "1,411.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425194359: {
    boe_no: "40425194359",
    status: "Assessed",
    pdf_date: "04/04/2025 16:35:12",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425209752: {
    boe_no: "40425209752",
    status: "Assessed",
    pdf_date: "10/04/2025 16:27:12",
    amount: "808.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425209871: {
    boe_no: "40425209871",
    status: "Assessed",
    pdf_date: "10/04/2025 16:12:27",
    amount: "821.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210423: {
    boe_no: "40425210423",
    status: "Assessed",
    pdf_date: "11/04/2025 16:01",
    amount: "3,938.15 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210430: {
    boe_no: "40425210430",
    status: "Assessed",
    pdf_date: "11/04/2025 16:09",
    amount: "3,877.92 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210446: {
    boe_no: "40425210446",
    status: "Assessed",
    pdf_date: "11/04/2025 16:18",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210451: {
    boe_no: "40425210451",
    status: "Assessed",
    pdf_date: "11/04/2025 16:22",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210465: {
    boe_no: "40425210465",
    status: "Assessed",
    pdf_date: "11/04/2025 16:29",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210474: {
    boe_no: "40425210474",
    status: "Assessed",
    pdf_date: "11/04/2025 16:31",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425210419: {
    boe_no: "40425210419",
    status: "Assessed",
    pdf_date: "11/04/2025 15:36",
    amount: "1,411.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425213688: {
    boe_no: "40425213688",
    status: "Assessed",
    pdf_date: "12/04/2025 18:13",
    amount: "1,020.66 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425213802: {
    boe_no: "40425213802",
    status: "Assessed",
    pdf_date: "12/04/2025 17:27",
    amount: "485.35 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425219087: {
    boe_no: "40425219087",
    status: "Assessed",
    pdf_date: "15/04/25  16:21",
    amount: "612.11 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425217209: {
    boe_no: "40425217209",
    status: "Assessed",
    pdf_date: "16/04/25 15:36",
    amount: "1,679.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425231695: {
    boe_no: "40425231695",
    status: "Assessed",
    pdf_date: "22/04/25 15:57:12",
    amount: "610.11 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425233827: {
    boe_no: "40425233827",
    status: "Assessed",
    pdf_date: "24/04/25 15:28:32",
    amount: "922.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425233816: {
    boe_no: "40425233816",
    status: "Assessed",
    pdf_date: "24/04/25 15:22:12",
    amount: "780.23 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236429: {
    boe_no: "40425236429",
    status: "Assessed",
    pdf_date: "25/04/2025 16:01:02",
    amount: "3,938.15 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236435: {
    boe_no: "40425236435",
    status: "Assessed",
    pdf_date: "25/04/2025 16:09:10",
    amount: "3,876.92 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236478: {
    boe_no: "40425236478",
    status: "Assessed",
    pdf_date: "25/04/2025 16:18:12",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236491: {
    boe_no: "40425236491",
    status: "Assessed",
    pdf_date: "25/04/2025 16:23:25",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236506: {
    boe_no: "40425236506",
    status: "Assessed",
    pdf_date: "25/04/2025 16:30:12",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236552: {
    boe_no: "40425236552",
    status: "Assessed",
    pdf_date: "25/04/2025 16:59:43",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236489: {
    boe_no: "40425236489",
    status: "Assessed",
    pdf_date: "25/04/2025 17:11:20",
    amount: "2,070.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425236453: {
    boe_no: "40425236453",
    status: "Assessed",
    pdf_date: "25/04/2025 17:53:35",
    amount: "922.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425247619: {
    boe_no: "40425247619",
    status: "Assessed",
    pdf_date: "29/04/2025 16:13:32",
    amount: "1,070.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425248613: {
    boe_no: "40425248613",
    status: "Assessed",
    pdf_date: "30/04/2025 15:02:23",
    amount: "1,532.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425248658: {
    boe_no: "40425263738",
    status: "Assessed",
    pdf_date: "07/05/2025 15:14:38",
    amount: "2,401.70 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425252880: {
    boe_no: "40425252880",
    status: "Assessed",
    pdf_date: "01/05/2025 14:13:12",
    amount: "1,243.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525251034: {
    boe_no: "40425263721",
    status: "Assessed",
    pdf_date: "07/05/2025 15:39:10",
    amount: "1,560.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525251048: {
    boe_no: "40525251048",
    status: "Assessed",
    pdf_date: "02/05/2025 16:09:18",
    amount: "3,876.92 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525251093: {
    boe_no: "40525251093",
    status: "Assessed",
    pdf_date: "02/05/2025 16:21:47",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525251079: {
    boe_no: "40525251079",
    status: "Assessed",
    pdf_date: "02/05/2025 16:18:07",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425262913: {
    boe_no: "40425262913",
    status: "Assessed",
    pdf_date: "06/05/2025 15:42:09",
    amount: "816.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425262792: {
    boe_no: "40525279669",
    status: "Assessed",
    pdf_date: "13/05/2025 17:13:31",
    amount: "1,201.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40425262928: {
    boe_no: "40425262928",
    status: "Assessed",
    pdf_date: "06/05/2025 18:00:12",
    amount: "904.23 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525263781: {
    boe_no: "40525263781",
    status: "Assessed",
    pdf_date: "07/05/2025 19:27:49",
    amount: "485.35 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525263863: {
    boe_no: "40525263863",
    status: "Assessed",
    pdf_date: "08/05/25 15:13:14",
    amount: "1,090.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525263836: {
    boe_no: "40525263836",
    status: "Assessed",
    pdf_date: "08/05/25 15:41:10",
    amount: "731.26 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525272195: {
    boe_no: "40525272195",
    status: "Assessed",
    pdf_date: "09/05/2025 15:39:21",
    amount: "3,876.92 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525272208: {
    boe_no: "40525272208",
    status: "Assessed",
    pdf_date: "09/05/2025 16:12:01",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525272241: {
    boe_no: " 40525272241",
    status: "Assessed",
    pdf_date: "09/05/2025 16:23:45",
    amount: "3,447.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525288362: {
    boe_no: "40525288362",
    status: "Assessed",
    pdf_date: "16/05/25 17:41:42",
    amount: "1,660.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287907: {
    boe_no: "40525287907",
    status: "Assessed",
    pdf_date: "16/05/2025 15:39:02",
    amount: "2,102.45 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287912: {
    boe_no: "40525287912",
    status: "Assessed",
    pdf_date: "16/05/2025 15:41:12",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287929: {
    boe_no: "40525287929",
    status: "Assessed",
    pdf_date: "16/05/2025 16:01:10",
    amount: "3,926.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287951: {
    boe_no: "40525287951",
    status: "Assessed",
    pdf_date: "16/05/2025 16:19:09",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287966: {
    boe_no: "40525287966",
    status: "Assessed",
    pdf_date: "16/05/2025 16:23:13",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287971: {
    boe_no: "40525287971",
    status: "Assessed",
    pdf_date: "16/05/2025 16:30:39",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287980: {
    boe_no: "40525287980",
    status: "Assessed",
    pdf_date: "16/05/2025 16:35:52",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525287906: {
    boe_no: "40525287906",
    status: "Assessed",
    pdf_date: "16/05/25 15:39:12",
    amount: "2,102.45 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525297093: {
    boe_no: "40525297093",
    status: "Assessed",
    pdf_date: "20/05/25 17:39:09",
    amount: "1,208.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525297088: {
    boe_no: "40525297088",
    status: "Assessed",
    pdf_date: "20/05/2025 17:13:43",
    amount: "1,009.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525299638: {
    boe_no: "40525316835",
    status: "Assessed",
    pdf_date: "28/05/25 16:01:09",
    amount: "2,306.54 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525299679: {
    boe_no: "40525316819",
    status: "Assessed",
    pdf_date: "28/05/25 15:59:45",
    amount: "1,502.87 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525303956: {
    boe_no: "40525303956",
    status: "Assessed",
    pdf_date: "22/05/25 15:18:19",
    amount: "1,020.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525303993: {
    boe_no: "40525303993",
    status: "Assessed",
    pdf_date: "22/05/25 17:53:01",
    amount: "1,211.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525306527: {
    boe_no: "40525306527",
    status: "Assessed",
    pdf_date: "23/05/25 17:13:08",
    amount: "2,310.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525305671: {
    boe_no: "40525305671",
    status: "Assessed",
    pdf_date: "23/05/2025 16:19:02",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525305637: {
    boe_no: "40525305637",
    status: "Assessed",
    pdf_date: "23/05/2025 16:01:07",
    amount: "3,926.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525305648: {
    boe_no: " 40525305648",
    status: "Assessed",
    pdf_date: "23/05/2025 15:41:34",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525305618: {
    boe_no: " 40525305618",
    status: "Assessed",
    pdf_date: "23/05/25 15:46:12",
    amount: "1,108.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525305623: {
    boe_no: " 40525305623",
    status: "Assessed",
    pdf_date: "23/05/25 16:01:10",
    amount: "1,402.77 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525306729: {
    boe_no: "40525306729",
    status: "Assessed",
    pdf_date: "24/05/25 15:49:11",
    amount: "1,257.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525306751: {
    boe_no: " 40525306751",
    status: "Assessed",
    pdf_date: "24/05/25 15:51:01",
    amount: "670.78 GHS GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525306701: {
    boe_no: "40525306701",
    status: "Assessed",
    pdf_date: "24/05/25 15:31:04",
    amount: "1,402.77 GHS GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525306713: {
    boe_no: "40525306713",
    status: "Assessed",
    pdf_date: "24/05/25 15:46:41",
    amount: "1,108.43 GHS GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525316849: {
    boe_no: "40525316849",
    status: "Assessed",
    pdf_date: "28/05/25 16:19:11",
    amount: "1,260.55 GHS GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525323761: {
    boe_no: " 40525323761",
    status: "Assessed",
    pdf_date: "30/05/2025 16:19:11",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525323726: {
    boe_no: "40525323726",
    status: "Assessed",
    pdf_date: "30/05/2025 16:01:16",
    amount: "3,926.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525323734: {
    boe_no: "40525323734",
    status: "Assessed",
    pdf_date: "30/05/2025 15:41:26",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525323712: {
    boe_no: "40525323712",
    status: "Assessed",
    pdf_date: "30/05/2025 15:28:09",
    amount: "1,905.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525325826: {
    boe_no: "40525325826",
    status: "Assessed",
    pdf_date: "31/05/2025 16:13:09",
    amount: "1,102.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40525325761: {
    boe_no: "40525325761",
    status: "Assessed",
    pdf_date: "31/05/2025 15:03:59",
    amount: "1,050.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625331218: {
    boe_no: "40625331218",
    status: "Assessed",
    pdf_date: "03/06/2025 15:36:09",
    amount: "1,045.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625331239: {
    boe_no: "40625331239",
    status: "Assessed",
    pdf_date: "03/06/2025 15:51:09",
    amount: "925.85 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625331257: {
    boe_no: "40625331257",
    status: "Assessed",
    pdf_date: "03/06/2025 16:02:01",
    amount: "1,105.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625331619: {
    boe_no: "40625331619",
    status: "Assessed",
    pdf_date: "03/06/2025 17:50:07",
    amount: "954.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625332247: {
    boe_no: "40625332247",
    status: "Assessed",
    pdf_date: "04/06/2025 16:11:01",
    amount: "2,649.19 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625332190: {
    boe_no: "40625332190",
    status: "Assessed",
    pdf_date: "04/06/2025 16:02:52",
    amount: "2,220.49 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625342518: {
    boe_no: " 40625342518",
    status: "Assessed",
    pdf_date: "10/06/2025 15:36:52",
    amount: "932.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625342527: {
    boe_no: "40625342527",
    status: "Assessed",
    pdf_date: "10/06/2025 15:49:18",
    amount: "1,257.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625343602: {
    boe_no: "40625343602",
    status: "Assessed",
    pdf_date: "11/06/2025 15:39:11",
    amount: "1,440.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625345156: {
    boe_no: "40625345156",
    status: "Assessed",
    pdf_date: "12/06/2025 16:01:21",
    amount: "1,149.07 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625345145: {
    boe_no: "40625345145",
    status: "Assessed",
    pdf_date: "12/06/2025 15:51:01",
    amount: "1,117.83 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625345137: {
    boe_no: "40625345137",
    status: "Assessed",
    pdf_date: "12/06/2025 15:43:08",
    amount: "2,043.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625345128: {
    boe_no: "40625345128",
    status: "Assessed",
    pdf_date: "12/06/2025 15:43:17",
    amount: "2,043.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625369407: {
    boe_no: "40625369407",
    status: "Assessed",
    pdf_date: "20/06/2025 15:39:23",
    amount: "1,854.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625369435: {
    boe_no: "40625369435",
    status: "Assessed",
    pdf_date: "20/06/2025 15:46:13",
    amount: "721.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625369478: {
    boe_no: "40625369478",
    status: "Assessed",
    pdf_date: "20/06/2025 15:59:09",
    amount: "1,257.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625374209: {
    boe_no: "40625374209",
    status: "Assessed",
    pdf_date: "24/06/2025 17:50:09",
    amount: "921.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625378838: {
    boe_no: "40625378838",
    status: "Assessed",
    pdf_date: "24/06/2025 19:18:44",
    amount: "867.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40625379217: {
    boe_no: "40625379217",
    status: "Assessed",
    pdf_date: "25/06/2025 15:39:24",
    amount: "1,854.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725395908: {
    boe_no: "40725395908",
    status: "Assessed",
    pdf_date: "01/07/2025 16:01:24",
    amount: "1,149.07 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725395937: {
    boe_no: "40725395937",
    status: "Assessed",
    pdf_date: "01/07/2025 16:12:21",
    amount: "828.13 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725395986: {
    boe_no: "40725395986",
    status: "Assessed",
    pdf_date: "01/07/2025 16:02:31",
    amount: "1,314.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725403617: {
    boe_no: "40725403617",
    status: "Assessed",
    pdf_date: "03/07/2025 17:37:11",
    amount: "2,025.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405521: {
    boe_no: "40725405521",
    status: "Assessed",
    pdf_date: "04/07/2025 17:01:11",
    amount: "714.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405516: {
    boe_no: "40725405516",
    status: "Assessed",
    pdf_date: "04/07/2025 16:30:09",
    amount: "1,061.65 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405167: {
    boe_no: "40725405167",
    status: "Assessed",
    pdf_date: "04/07/2025 17:15:29",
    amount: "3,926.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405159: {
    boe_no: "40725405159",
    status: "Assessed",
    pdf_date: "04/07/2025 16:55:09",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405146: {
    boe_no: "40725405146",
    status: "Assessed",
    pdf_date: "04/07/2025 16:41:09",
    amount: "3,435.93 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405135: {
    boe_no: "40725405135",
    status: "Assessed",
    pdf_date: "04/07/2025 16:35:59",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405127: {
    boe_no: "40725405127",
    status: "Assessed",
    pdf_date: "04/07/2025 16:15:19",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725405108: {
    boe_no: "40725405108",
    status: "Assessed",
    pdf_date: "04/07/2025 16:09:55",
    amount: "3,850.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725409689: {
    boe_no: "40725409689",
    status: "Assessed",
    pdf_date: "05/07/2025 16:08:35",
    amount: "1,109.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725409612: {
    boe_no: "40725409612",
    status: "Assessed",
    pdf_date: "05/07/2025 15:23:37",
    amount: "1,109.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725409638: {
    boe_no: "40725409638",
    status: "Assessed",
    pdf_date: "05/07/2025 15:49:02",
    amount: "1,307.05 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725409661: {
    boe_no: "40725409661",
    status: "Assessed",
    pdf_date: "05/07/2025 16:01:03",
    amount: "1,109.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725408713: {
    boe_no: "40725408713",
    status: "Assessed",
    pdf_date: "08/07/2025 15:13:05",
    amount: "1,821.18 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40725408746: {
    boe_no: "40725408746",
    status: "Assessed",
    pdf_date: "08/07/2025 16:00:35",
    amount: "1,219.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  50725408759: {
    boe_no: "40725408759",
    status: "Assessed",
    pdf_date: "08/07/2025 16:12:38",
    amount: "89,219.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825492317: {
    boe_no: "40825492317",
    status: "Assessed",
    pdf_date: "08/08/2025 16:13:24",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825492347: {
    boe_no: "40825492347",
    status: "Assessed",
    pdf_date: "08/08/2025 16:41:05",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825492336: {
    boe_no: "40825492336",
    status: "Assessed",
    pdf_date: "08/08/2025 16:28:55",
    amount: "4,374.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825503426: {
    boe_no: "40825503426",
    status: "Assessed",
    pdf_date: "15/08/2025 16:13:55",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825503437: {
    boe_no: "40825503437",
    status: "Assessed",
    pdf_date: "15/08/2025 16:28:23",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825503469: {
    boe_no: "40825503469",
    status: "Assessed",
    pdf_date: "15/08/2025 16:41:03",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825526518: {
    boe_no: "40825526518",
    status: "Assessed",
    pdf_date: "22/08/2025 16:13:21",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825526583: {
    boe_no: "40825526583",
    status: "Assessed",
    pdf_date: "22/08/2025 16:41:37",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40825526549: {
    boe_no: "40825526549",
    status: "Assessed",
    pdf_date: "22/08/2025 16:28:12",
    amount: "4,374.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925563586: {
    boe_no: "40925563586",
    status: "Assessed",
    pdf_date: "05/09/2025 16:28:12",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925563579: {
    boe_no: "40925563579",
    status: "Assessed",
    pdf_date: "05/09/2025 16:41:37",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925563527: {
    boe_no: "40925563527",
    status: "Assessed",
    pdf_date: "05/09/2025 16:13:21",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925579154: {
    boe_no: "40925579154",
    status: "Assessed",
    pdf_date: "12/09/2025 16:41:37",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925579139: {
    boe_no: "40925579139",
    status: "Assessed",
    pdf_date: "12/09/2025 16:28:12",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925579126: {
    boe_no: "40925579126",
    status: "Assessed",
    pdf_date: "12/09/2025 16:13:21",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615915: {
    boe_no: "40925615915",
    status: "Assessed",
    pdf_date: "26/09/2025 18:16:32",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615895: {
    boe_no: "40925615895",
    status: "Assessed",
    pdf_date: "26/09/2025 17:48:07",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615878: {
    boe_no: "40925615878",
    status: "Assessed",
    pdf_date: "26/09/2025 17:31:22",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615801: {
    boe_no: "40925615801",
    status: "Assessed",
    pdf_date: "26/09/2025 16:41:57",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615817: {
    boe_no: "40925615817",
    status: "Assessed",
    pdf_date: "26/09/2025 16:13:02",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40925615759: {
    boe_no: "40925615759",
    status: "Assessed",
    pdf_date: "26/09/2025 16:33:58",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025632675: {
    boe_no: "41025632675",
    status: "Assessed",
    pdf_date: "03/10/2025 17:33:10",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025632614: {
    boe_no: "41025632614",
    status: "Assessed",
    pdf_date: "03/10/2025 17:48:07",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025632639: {
    boe_no: "41025632639",
    status: "Assessed",
    pdf_date: "10/10/2025 16:04:58",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650326: {
    boe_no: "41025650326",
    status: "Assessed",
    pdf_date: "10/10/2025 16:04:58",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650398: {
    boe_no: "41025650398",
    status: "Assessed",
    pdf_date: "10/10/2025 17:31:22",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650311: {
    boe_no: "41025650311",
    status: "Assessed",
    pdf_date: "10/10/2025 17:35:23",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650360: {
    boe_no: "41025650360",
    status: "Assessed",
    pdf_date: "10/10/2025 16:38:04",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650383: {
    boe_no: "41025650383",
    status: "Assessed",
    pdf_date: "10/10/2025 17:01:52",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650345: {
    boe_no: "41025650345",
    status: "Assessed",
    pdf_date: "10/10/2025 16:16:02",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025650346: {
    boe_no: "41025650346",
    status: "Assessed",
    pdf_date: "24/10/2025 17:32:22",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025688194: {
    boe_no: "41025688194",
    status: "Assessed",
    pdf_date: "24/10/2025 17:32:22",
    amount: "4,375.74 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025688137: {
    boe_no: "41025688137",
    status: "Assessed",
    pdf_date: "24/10/2025 16:16:10",
    amount: "4,291.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025688102: {
    boe_no: "41025688102",
    status: "Assessed",
    pdf_date: "24/10/2025 15:48:23",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025688151: {
    boe_no: "41025688151",
    status: "Assessed",
    pdf_date: "24/10/2025 16:38:50",
    amount: "4,005.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025705148: {
    boe_no: "41025705148",
    status: "Assessed",
    pdf_date: "31/10/2025 17:38:50",
    amount: "4,998.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025705103: {
    boe_no: "41025705103",
    status: "Assessed",
    pdf_date: "31/10/2025 17:21:58",
    amount: "5,102.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41025705167: {
    boe_no: "41025705167",
    status: "Assessed",
    pdf_date: "31/10/2025 18:01:10",
    amount: "5,091.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125725259: {
    boe_no: "41125725259",
    status: "Assessed",
    pdf_date: "07/11/2025 17:38:50",
    amount: "4,998.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125725231: {
    boe_no: "41125725231",
    status: "Assessed",
    pdf_date: "07/11/2025 17:21:58",
    amount: "5,102.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125725286: {
    boe_no: "41125725286",
    status: "Assessed",
    pdf_date: "07/11/2025 18:01:10",
    amount: "5,091.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125744672: {
    boe_no: "41125744672",
    status: "Assessed",
    pdf_date: "14/11/2025 18:01:10",
    amount: "5,091.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125744607: {
    boe_no: "41125744607",
    status: "Assessed",
    pdf_date: "14/11/2025 17:21:58",
    amount: "5,102.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41125744653: {
    boe_no: "41125744653",
    status: "Assessed",
    pdf_date: "14/11/2025 17:38:52",
    amount: "4,998.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225805048: {
    boe_no: "41225805048",
    status: "Assessed",
    pdf_date: "06/12/2025 17:38:10",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225805072: {
    boe_no: " 41225805072",
    status: "Assessed",
    pdf_date: "06/12/2025 17:51:09",
    amount: "6,880.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225805013: {
    boe_no: "41225805013",
    status: "Assessed",
    pdf_date: "06/12/2025 16:01:46",
    amount: "6,389.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225805171: {
    boe_no: "41225805171",
    status: "Assessed",
    pdf_date: "06/12/2025 18:19:33",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225805146: {
    boe_no: "41225805146",
    status: "Assessed",
    pdf_date: "06/12/2025 18:14:16",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842171: {
    boe_no: "41225842171",
    status: "Assessed",
    pdf_date: "19/12/2025 14:19:09",
    amount: "4,007.79 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842305: {
    boe_no: "41225842305",
    status: "Assessed",
    pdf_date: "19/12/2025 15:23:59",
    amount: "3,012.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842368: {
    boe_no: "41225842368",
    status: "Assessed",
    pdf_date: "19/12/2025 17:51:09",
    amount: "6,880.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842291: {
    boe_no: "41225842291",
    status: "Assessed",
    pdf_date: "19/12/2025 17:38:10",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842347: {
    boe_no: "41225842347",
    status: "Assessed",
    pdf_date: "19/12/2025 16:01:46",
    amount: "6,389.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842429: {
    boe_no: "41225842429",
    status: "Assessed",
    pdf_date: "19/12/2025 18:14:16",
    amount: "6,383.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225842455: {
    boe_no: " 41225842455",
    status: "Assessed",
    pdf_date: "19/12/2025 18:19:33",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225849756: {
    boe_no: "41225849756",
    status: "Assessed",
    pdf_date: "20/12/2025 15:19:59",
    amount: "3,012.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225849784: {
    boe_no: "41225849784",
    status: "Assessed",
    pdf_date: "20/12/2025 15:43:11",
    amount: "1,992.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225855961: {
    boe_no: "41225855961",
    status: "Assessed",
    pdf_date: "23/12/2025 13:43:53",
    amount: "3,012.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225856032: {
    boe_no: "41225856032",
    status: "Assessed",
    pdf_date: "23/12/2025 14:12:32",
    amount: "2,003.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225855946: {
    boe_no: "41225855946",
    status: "Assessed",
    pdf_date: "23/12/2025 13:21:07",
    amount: "3,012.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225864773: {
    boe_no: "41225864773",
    status: "Assessed",
    pdf_date: "27/12/2025 14:35:07",
    amount: "4,008.61 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225864790: {
    boe_no: "41225864790",
    status: "Assessed",
    pdf_date: "27/12/2025 15:03:57",
    amount: "3,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225864735: {
    boe_no: "41225864735",
    status: "Assessed",
    pdf_date: "27/12/2025 14:12:31",
    amount: "2,018.06 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225870572: {
    boe_no: "41225870572",
    status: "Assessed",
    pdf_date: "30/12/2025 15:16:07",
    amount: "4,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225870561: {
    boe_no: "41225870561",
    status: "Assessed",
    pdf_date: "30/12/2025 15:02:45",
    amount: "2,018.06 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41225870538: {
    boe_no: "41225870538",
    status: "Assessed",
    pdf_date: "30/12/2025 16:11:30",
    amount: "3,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126002315: {
    boe_no: "40126002315",
    status: "Assessed",
    pdf_date: "03/01/2026 14:01:22",
    amount: "3,025.03 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126002395: {
    boe_no: "40126002395",
    status: "Assessed",
    pdf_date: "03/01/2026 14:45:45",
    amount: "2,018.06 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126002341: {
    boe_no: " 40126002341",
    status: "Assessed",
    pdf_date: "03/01/2026 14:16:50",
    amount: "3,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126019268: {
    boe_no: "40126019268",
    status: "Assessed",
    pdf_date: "09/01/2026 14:16:50",
    amount: "4,008.61 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126019417: {
    boe_no: "40126019417",
    status: "Assessed",
    pdf_date: "09/01/2026 20:16:50",
    amount: "6,389.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126019436: {
    boe_no: "40126019436",
    status: "Assessed",
    pdf_date: "09/01/2026 20:03:11",
    amount: "6,389.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126019481: {
    boe_no: "40126019481",
    status: "Assessed",
    pdf_date: "09/01/2026 19:52:04",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126019455: {
    boe_no: "40126019455",
    status: "Assessed",
    pdf_date: "09/01/2026 19:30:52",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126020984: {
    boe_no: "40126020984",
    status: "Assessed",
    pdf_date: "10/01/2026 14:59:04",
    amount: "3,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126061753: {
    boe_no: "40126061753",
    status: "Assessed",
    pdf_date: "23/01/2026 17:36:52",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126061782: {
    boe_no: "40126061782",
    status: "Assessed",
    pdf_date: "23/01/2026 18:19:11",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126061796: {
    boe_no: "40126061796",
    status: "Assessed",
    pdf_date: "23/01/2026 18:34:50",
    amount: "6,389,89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126074739: {
    boe_no: "40126074739",
    status: "Assessed",
    pdf_date: "28/01/2026 15:59:50",
    amount: "2,460.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126082091: {
    boe_no: "40126082091",
    status: "Assessed",
    pdf_date: "30/01/2026 18:34:50",
    amount: "6,389,89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126082072: {
    boe_no: "40126082072",
    status: "Assessed",
    pdf_date: "30/01/2026 18:19:11",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126082053: {
    boe_no: " 40126082053",
    status: "Assessed",
    pdf_date: "30/01/2026 17:36:52",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40126082117: {
    boe_no: "40126082117",
    status: "Assessed",
    pdf_date: "30/01/2026 19:41:33",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226092718: {
    boe_no: "40226092718",
    status: "Assessed",
    pdf_date: "04/02/2026 14:59:33",
    amount: "2,460.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226101269: {
    boe_no: "40226101269",
    status: "Assessed",
    pdf_date: "06/02/2026 19:41:33",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226101218: {
    boe_no: "40226101218",
    status: "Assessed",
    pdf_date: "06/02/2026 17:36:52",
    amount: "10,030.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226101236: {
    boe_no: "40226101236",
    status: "Assessed",
    pdf_date: "06/02/2026 18:19:11",
    amount: "6,383.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226101250: {
    boe_no: "40226101250",
    status: "Assessed",
    pdf_date: "06/02/2026 18:34:50",
    amount: "6,389.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226112959: {
    boe_no: "40226112959",
    status: "Assessed",
    pdf_date: "11/02/2026 15:07:33",
    amount: "2,424.38 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226120375: {
    boe_no: "40226120375",
    status: "Assessed",
    pdf_date: "13/02/2026 19:22:33",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226120311: {
    boe_no: "40226120311",
    status: "Assessed",
    pdf_date: "13/02/2026 17:21:52",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226120329: {
    boe_no: "40226120329",
    status: "Assessed",
    pdf_date: "13/02/2026 17:43:11",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226120368: {
    boe_no: "40226120368",
    status: "Assessed",
    pdf_date: "13/02/2026 18:17:50",
    amount: "6,376.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226120338: {
    boe_no: "40226120338",
    status: "Assessed",
    pdf_date: "13/02/2026 19:22:30",
    amount: "3,321.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139406: {
    boe_no: "40226139406",
    status: "Assessed",
    pdf_date: "20/02/2026 15:16:33",
    amount: "2,489.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139418: {
    boe_no: "40226139418",
    status: "Assessed",
    pdf_date: "20/02/2026 15:59:09",
    amount: "3,025.43 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139435: {
    boe_no: "40226139435",
    status: "Assessed",
    pdf_date: "20/02/2026 17:43:31",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139450: {
    boe_no: "40226139450",
    status: "Assessed",
    pdf_date: "20/02/2026 17:43:31",
    amount: "6,376.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139463: {
    boe_no: "40226139463",
    status: "Assessed",
    pdf_date: "20/02/2026 19:22:11",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226139429: {
    boe_no: "40226139429",
    status: "Assessed",
    pdf_date: "20/02/2026 17:21:37",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40226141386: {
    boe_no: "40226141386",
    status: "Assessed",
    pdf_date: "21/02/2026 14:59:37",
    amount: "3,276.66 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326176218: {
    boe_no: "40326176218",
    status: "Assessed",
    pdf_date: "06/03/2026 17:21:37",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326176237: {
    boe_no: "40326176237",
    status: "Assessed",
    pdf_date: "06/03/2026 17:43:31",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326177109: {
    boe_no: "40326177109",
    status: "Assessed",
    pdf_date: "07/03/2026 14:16:47",
    amount: "2,489.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326192956: {
    boe_no: "40326192956",
    status: "Assessed",
    pdf_date: "12/03/2026 14:16:47",
    amount: "2,489.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326197235: {
    boe_no: "40326197235",
    status: "Assessed",
    pdf_date: "13/03/2026 17:21:37",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326197286: {
    boe_no: "40326197286",
    status: "Assessed",
    pdf_date: "13/03/2026 17:43:31",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326199325: {
    boe_no: "40326199325",
    status: "Assessed",
    pdf_date: "14/03/2026 14:07:47",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326199361: {
    boe_no: "40326199361",
    status: "Assessed",
    pdf_date: "14/03/2026 14:23:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326202598: {
    boe_no: "40326202598",
    status: "Assessed",
    pdf_date: "16/03/2026 14:39:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326209481: {
    boe_no: "40326209481",
    status: "Assessed",
    pdf_date: "18/03/2026 15:16:17",
    amount: "2,424.36 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233215: {
    boe_no: "40326233215",
    status: "Assessed",
    pdf_date: "27/03/2026 16:21:37",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233285: {
    boe_no: "40326233285",
    status: "Assessed",
    pdf_date: "27/03/2026 17:13:31",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233350: {
    boe_no: "40326233350",
    status: "Assessed",
    pdf_date: "27/03/2026 18:17:09",
    amount: "6,376.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233269: {
    boe_no: "40326233269",
    status: "Assessed",
    pdf_date: "27/03/2026 16:52:23",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233314: {
    boe_no: "40326233314",
    status: "Assessed",
    pdf_date: "27/03/2026 17:38:41",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326233247: {
    boe_no: "40326233247",
    status: "Assessed",
    pdf_date: "27/03/2026 16:36:59",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40326234519: {
    boe_no: "40326234519",
    status: "Assessed",
    pdf_date: "28/03/2026 14:07:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426245516: {
    boe_no: "40426245516",
    status: "Assessed",
    pdf_date: "01/04/2026 14:59:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426251328: {
    boe_no: "40426251328",
    status: "Assessed",
    pdf_date: "02/04/2026 15:39:07",
    amount: "3,226.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426261289: {
    boe_no: "40426261289",
    status: "Assessed",
    pdf_date: "08/04/2026 15:49:07",
    amount: "3,227.12 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426268251: {
    boe_no: "40426268251",
    status: "Assessed",
    pdf_date: "10/04/2026 18:22:36",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426268203: {
    boe_no: "40426268203",
    status: "Assessed",
    pdf_date: "10/04/2026 17:21:08",
    amount: "6,369.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426268284: {
    boe_no: "40426268284",
    status: "Assessed",
    pdf_date: "10/04/2026 19:04:59",
    amount: "10,016.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426268227: {
    boe_no: "40426268227",
    status: "Assessed",
    pdf_date: "10/04/2026 18:01:21",
    amount: "6,376.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426271439: {
    boe_no: "40426271439",
    status: "Assessed",
    pdf_date: "11/04/2026 14:07:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426285713: {
    boe_no: "40426285713",
    status: "Assessed",
    pdf_date: "16/04/2026 15:19:17",
    amount: "3,226.76 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426288136: {
    boe_no: "40426288136",
    status: "Assessed",
    pdf_date: "17/04/2026 18:22:36",
    amount: "10,109.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426288169: {
    boe_no: "40426288169",
    status: "Assessed",
    pdf_date: "17/04/2026 19:04:59",
    amount: "10,109.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426288129: {
    boe_no: "40426288129",
    status: "Assessed",
    pdf_date: "17/04/2026 18:01:21",
    amount: "6,416.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426288101: {
    boe_no: "40426288101",
    status: "Assessed",
    pdf_date: "17/04/2026 17:21:08",
    amount: "6,407.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426301639: {
    boe_no: "40426301639",
    status: "Assessed",
    pdf_date: "22/04/2026 17:19:17",
    amount: "2,478.33 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426309072: {
    boe_no: "40426309072",
    status: "Assessed",
    pdf_date: "24/04/2026 18:22:36",
    amount: "10,109.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  440426309039: {
    boe_no: "40426309039",
    status: "Assessed",
    pdf_date: "24/04/2026 18:01:21",
    amount: "6,416.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40426310918: {
    boe_no: "40426310918",
    status: "Assessed",
    pdf_date: "25/04/2026 14:31:17",
    amount: "2,050.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526326879: {
    boe_no: "40526326879",
    status: "Assessed",
    pdf_date: "01/05/2026 18:27:36",
    amount: "10,109.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526326813: {
    boe_no: "40526326813",
    status: "Assessed",
    pdf_date: "01/05/2026 17:33:08",
    amount: "6,407.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526326898: {
    boe_no: "40526326898",
    status: "Assessed",
    pdf_date: "01/05/2026 19:11:59",
    amount: "10,109.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526326836: {
    boe_no: "40526326836",
    status: "Assessed",
    pdf_date: "01/05/2026 18:05:08",
    amount: "6,416.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526327699: {
    boe_no: "40526327699",
    status: "Assessed",
    pdf_date: "02/05/2026 15:31:17",
    amount: "2,030.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526338671: {
    boe_no: "40526338671",
    status: "Assessed",
    pdf_date: "06/05/2026 16:07:17",
    amount: "3,226.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526348327: {
    boe_no: "40526348327",
    status: "Assessed",
    pdf_date: "09/05/2026 15:17:17",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526348311: {
    boe_no: "40526348311",
    status: "Assessed",
    pdf_date: "09/05/2026 15:09:00",
    amount: "1,630.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526367974: {
    boe_no: "40526367974",
    status: "Assessed",
    pdf_date: "15/05/2026 18:55:31",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526368013: {
    boe_no: "40526368013",
    status: "Assessed",
    pdf_date: "15/05/2026 19:13:01",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526367996: {
    boe_no: "40526367996",
    status: "Assessed",
    pdf_date: "15/05/2026 19:03:47",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526367903: {
    boe_no: "40526367903",
    status: "Assessed",
    pdf_date: "15/05/2026 18:01:12",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526367917: {
    boe_no: "40526367917",
    status: "Assessed",
    pdf_date: "15/05/2026 18:17:56",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526367945: {
    boe_no: "40526367945",
    status: "Assessed",
    pdf_date: "15/05/2026 19:13:31",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526369971: {
    boe_no: "40526369971",
    status: "Assessed",
    pdf_date: "16/05/2026 16:22:07",
    amount: "2,447.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526369926: {
    boe_no: "40526369926",
    status: "Assessed",
    pdf_date: "16/05/2026 16:10:59",
    amount: "4,000.24 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526380811: {
    boe_no: "40526380811",
    status: "Assessed",
    pdf_date: "20/05/2026 15:46:59",
    amount: "2,493.81 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526384861: {
    boe_no: "40526384861",
    status: "Assessed",
    pdf_date: "21/05/2026 15:17:29",
    amount: "1,630.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526390608: {
    boe_no: "40526390608",
    status: "Assessed",
    pdf_date: "23/05/2026 15:11:29",
    amount: "3,226.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526390646: {
    boe_no: "40526390646",
    status: "Assessed",
    pdf_date: "23/05/2026 15:17:56",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526390624: {
    boe_no: "40526390624",
    status: "Assessed",
    pdf_date: "23/05/2026 15:01:12",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526390689: {
    boe_no: "40526390689",
    status: "Assessed",
    pdf_date: "23/05/2026 16:06:08",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40526390671: {
    boe_no: "40526390671",
    status: "Assessed",
    pdf_date: "23/05/2026 15:55:31",
    amount: "6,729.30 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425456: {
    boe_no: "40626425456",
    status: "Assessed",
    pdf_date: "05/06/2026 16:47:56",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425417: {
    boe_no: "40626425417",
    status: "Assessed",
    pdf_date: "05/06/2026 15:01:06",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425479: {
    boe_no: "40626425479",
    status: "Assessed",
    pdf_date: "05/06/2026 17:53:22",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425498: {
    boe_no: "40626425498",
    status: "Assessed",
    pdf_date: "05/06/2026 17:55:30",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425512: {
    boe_no: "40626425512",
    status: "Assessed",
    pdf_date: "05/06/2026 19:26:41",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626425563: {
    boe_no: "40626425563",
    status: "Assessed",
    pdf_date: "05/06/2026 19:33:29",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626427118: {
    boe_no: "40626427118",
    status: "Assessed",
    pdf_date: "06/06/2026 15:18:29",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626427194: {
    boe_no: "40626427194",
    status: "Assessed",
    pdf_date: "06/06/2026 15:53:01",
    amount: "3,226.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626427185: {
    boe_no: "40626427185",
    status: "Assessed",
    pdf_date: "06/06/2026 15:47:28",
    amount: "1,630.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626437758: {
    boe_no: "40626437758",
    status: "Assessed",
    pdf_date: "10/06/2026 16:13:28",
    amount: "3,226.78 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626437709: {
    boe_no: "40626437709",
    status: "Assessed",
    pdf_date: "10/06/2026 15:18:02",
    amount: "2,493.81 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445453: {
    boe_no: "40626445453",
    status: "Assessed",
    pdf_date: "12/06/2026 17:43:56",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445429: {
    boe_no: "40626445429",
    status: "Assessed",
    pdf_date: "12/06/2026 16:45:56",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445418: {
    boe_no: "40626445418",
    status: "Assessed",
    pdf_date: "12/06/2026 15:01:39",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445495: {
    boe_no: "40626445495",
    status: "Assessed",
    pdf_date: "12/06/2026 19:26:47",
    amount: "6,727.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445471: {
    boe_no: "40626445471",
    status: "Assessed",
    pdf_date: "12/06/2026 15:55:09",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626445512: {
    boe_no: "40626445512",
    status: "Assessed",
    pdf_date: "12/06/2026 19:33:19",
    amount: "6,627.22 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626457911: {
    boe_no: "40626457911",
    status: "Assessed",
    pdf_date: "17/06/2026 16:47:19",
    amount: "4,005.11 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463924: {
    boe_no: "40626463924",
    status: "Assessed",
    pdf_date: "19/06/2026 16:47:56",
    amount: "11,408.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463959: {
    boe_no: "40626463959",
    status: "Assessed",
    pdf_date: "19/06/2026 17:55:09",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463911: {
    boe_no: "40626463911",
    status: "Assessed",
    pdf_date: "19/06/2026 15:01:39",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463990: {
    boe_no: "40626463990",
    status: "Assessed",
    pdf_date: "19/06/2026 19:33:19",
    amount: "6,627.22 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463938: {
    boe_no: "40626463938",
    status: "Assessed",
    pdf_date: "19/06/2026 17:43:56",
    amount: "11,378.48 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626463978: {
    boe_no: "40626463978",
    status: "Assessed",
    pdf_date: "19/06/2026 19:26:47",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626466891: {
    boe_no: "40626466891",
    status: "Assessed",
    pdf_date: "20/06/2026 16:32:16",
    amount: "4,053.37 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626484179: {
    boe_no: "40626484179",
    status: "Assessed",
    pdf_date: "26/06/2026 16:47:56",
    amount: "11,508.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626484236: {
    boe_no: "40626484236",
    status: "Assessed",
    pdf_date: "26/06/2026 17:55:09",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626484202: {
    boe_no: "40626484202",
    status: "Assessed",
    pdf_date: "26/06/2026 15:01:39",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626485234: {
    boe_no: "40626485234",
    status: "Assessed",
    pdf_date: "26/06/2026 21:31:19",
    amount: "6,993.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626484281: {
    boe_no: "40626484281",
    status: "Assessed",
    pdf_date: "26/06/2026 19:26:47",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626485217: {
    boe_no: "40626485217",
    status: "Assessed",
    pdf_date: "26/06/2026 21:18:56",
    amount: "11,671.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40626485913: {
    boe_no: "40626485913",
    status: "Assessed",
    pdf_date: "27/06/2026 15:58:26",
    amount: "4,083.76 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726492695: {
    boe_no: "40726492695",
    status: "Assessed",
    pdf_date: "01/07/2026 15:22:26",
    amount: "3,266.32 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500189: {
    boe_no: "40703500189",
    status: "Assessed",
    pdf_date: "03/07/2026 18:26:47",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500319: {
    boe_no: "40703500319",
    status: "Assessed",
    pdf_date: "03/07/2026 16:18:56",
    amount: "11,671.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500202: {
    boe_no: "40703500202",
    status: "Assessed",
    pdf_date: "03/07/2026 19:31:19",
    amount: "6,933.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500173: {
    boe_no: "40703500173",
    status: "Assessed",
    pdf_date: "03/07/2026 17:05:09",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500128: {
    boe_no: "40703500128",
    status: "Assessed",
    pdf_date: "03/07/2026 15:47:56",
    amount: "11,508.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40703500107: {
    boe_no: "40703500107",
    status: "Assessed",
    pdf_date: "03/07/2026 15:01:39",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726501109: {
    boe_no: "40726501109",
    status: "Assessed",
    pdf_date: "04/07/2026 15:13:23",
    amount: "3,237.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726512205: {
    boe_no: "40726512205",
    status: "Assessed",
    pdf_date: "08/07/2026 16:12:19",
    amount: "3,251.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726522147: {
    boe_no: "40726522147",
    status: "Assessed",
    pdf_date: "11/07/2026 15:47:09",
    amount: "1,638.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726522169: {
    boe_no: "40726522169",
    status: "Assessed",
    pdf_date: "11/07/2026 15:50:59",
    amount: "1,608.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726532892: {
    boe_no: "40726532892",
    status: "Assessed",
    pdf_date: "15/07/2026 16:47:49",
    amount: "3,400.32 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726532846: {
    boe_no: "40726532846",
    status: "Assessed",
    pdf_date: "15/07/2026 16:32:00",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726563057: {
    boe_no: " 40726563057",
    status: "Assessed",
    pdf_date: "24/07/2026 16:18:56",
    amount: "11,671.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726543267: {
    boe_no: " 40726543267",
    status: "Assessed",
    pdf_date: "18/07/2026 16:12:03",
    amount: "3,251.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726563158: {
    boe_no: "40726563158",
    status: "Assessed",
    pdf_date: "24/07/2026 19:31:19",
    amount: "6,933.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726562934: {
    boe_no: "40726562934",
    status: "Assessed",
    pdf_date: "24/07/2026 15:01:39",
    amount: "11,346.73 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726563093: {
    boe_no: "40726563093",
    status: "Assessed",
    pdf_date: "24/07/2026 17:05:09",
    amount: "6,729.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726565196: {
    boe_no: "40726565196",
    status: "Assessed",
    pdf_date: "25/07/2026 16:03:19",
    amount: "3,251.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726583568: {
    boe_no: "40726583568",
    status: "Assessed",
    pdf_date: "31/07/2026 18:26:56",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726583618: {
    boe_no: "40726583618",
    status: "Assessed",
    pdf_date: "31/07/2026 17:05:11",
    amount: "6,627.21 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726583592: {
    boe_no: "40726583592",
    status: "Assessed",
    pdf_date: "31/07/2026 15:47:07",
    amount: "11,508.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40726585982: {
    boe_no: "40726585982",
    status: "Assessed",
    pdf_date: "01/08/2026 16:01:17",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826606685: {
    boe_no: "40826606685",
    status: "Assessed",
    pdf_date: "08/08/2026 15:18:07",
    amount: "3,258.76 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826606748: {
    boe_no: "40826606748",
    status: "Assessed",
    pdf_date: "08/08/2026 16:17:32",
    amount: "1,630 46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826606713: {
    boe_no: "40826606713",
    status: "Assessed",
    pdf_date: "08/08/2026 16:08:00",
    amount: "3,310.42 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826604827: {
    boe_no: "40826604827",
    status: "Assessed",
    pdf_date: "07/08/2026 15:08:07",
    amount: "11,357.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826604894: {
    boe_no: "40826604894",
    status: "Assessed",
    pdf_date: "07/08/2026 18:33:42",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826604851: {
    boe_no: "40826604851",
    status: "Assessed",
    pdf_date: "07/08/2026 16:32:09",
    amount: "11,532.47 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826604879: {
    boe_no: "40826604879",
    status: "Assessed",
    pdf_date: "07/08/2026 17:11:22",
    amount: "6,737.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826617937: {
    boe_no: "40826617937",
    status: "Assessed",
    pdf_date: "12/08/2026 16:18:22",
    amount: "4,040.39 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826624831: {
    boe_no: "40826624831",
    status: "Assessed",
    pdf_date: "14/08/2026 18:33:42",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826624769: {
    boe_no: "40826624769",
    status: "Assessed",
    pdf_date: "14/08/2026 16:42:11",
    amount: "11,532.47 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826624738: {
    boe_no: "40826624738",
    status: "Assessed",
    pdf_date: "14/08/2026 15:28:17",
    amount: "11,357.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826624803: {
    boe_no: "40826624803",
    status: "Assessed",
    pdf_date: "14/08/2026 17:11:36",
    amount: "6,737.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826638407: {
    boe_no: "40826638407",
    status: "Assessed",
    pdf_date: "19/08/2026 16:48:22",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826638431: {
    boe_no: "40826638431",
    status: "Assessed",
    pdf_date: "19/08/2026 17:02:37",
    amount: "2,400.88 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826646327: {
    boe_no: "40826646327",
    status: "Assessed",
    pdf_date: "21/08/2026 15:58:17",
    amount: "3,258.76 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826648459: {
    boe_no: "40826648459",
    status: "Assessed",
    pdf_date: "22/08/2026 16:48:11",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826646402: {
    boe_no: "40826646402",
    status: "Assessed",
    pdf_date: "21/08/2026 15:08:33",
    amount: "11,357.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826646458: {
    boe_no: "40826646458",
    status: "Assessed",
    pdf_date: "21/08/2026 17:11:36",
    amount: "6,737.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826646439: {
    boe_no: "40826646439",
    status: "Assessed",
    pdf_date: "21/08/2026 16:32:19",
    amount: "11,532.47 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826646471: {
    boe_no: "40826646471",
    status: "Assessed",
    pdf_date: "21/08/2026 18:33:01",
    amount: "6,648.537 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826668977: {
    boe_no: "40826668977",
    status: "Assessed",
    pdf_date: "29/08/2026 16:01:11",
    amount: "2,453.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826669315: {
    boe_no: "40826669315",
    status: "Assessed",
    pdf_date: "29/08/2026 15:41:19",
    amount: "3,258.76 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667195: {
    boe_no: "40826667195",
    status: "Assessed",
    pdf_date: "28/08/2026 17:11:36",
    amount: "6,737.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667268: {
    boe_no: "40826667268",
    status: "Assessed",
    pdf_date: "28/08/2026 20:37:16",
    amount: "6,933.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667163: {
    boe_no: "40826667163",
    status: "Assessed",
    pdf_date: "28/08/2026 16:48:33",
    amount: "11,671.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667147: {
    boe_no: "40826667147",
    status: "Assessed",
    pdf_date: "28/08/2026 16:32:09",
    amount: "11,532.47 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667129: {
    boe_no: "40826667129",
    status: "Assessed",
    pdf_date: "28/08/2026 15:08:41",
    amount: "11,357.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40826667230: {
    boe_no: "40826667230",
    status: "Assessed",
    pdf_date: "28/08/2026 18:33:10",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926687261: {
    boe_no: "40926687261",
    status: "Assessed",
    pdf_date: "04/09/2026 17:46:36",
    amount: "6,737.14",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926687289: {
    boe_no: "40926687289",
    status: "Assessed",
    pdf_date: "04/09/2026 18:51:10",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926687203: {
    boe_no: "40926687203",
    status: "Assessed",
    pdf_date: "04/09/2026 16:48:33",
    amount: "11,671.04 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926687217: {
    boe_no: "40926687217",
    status: "Assessed",
    pdf_date: "04/09/2026 17:13:41",
    amount: "11,357.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926688914: {
    boe_no: "40926688914",
    status: "Assessed",
    pdf_date: "05/09/2026 15:37:19",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926688959: {
    boe_no: "40926688959",
    status: "Assessed",
    pdf_date: "05/09/2026 16:15:05",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926706541: {
    boe_no: "40926706541",
    status: "Assessed",
    pdf_date: "11/09/2026 17:44:31",
    amount: "11,364.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926706609: {
    boe_no: "40926706609",
    status: "Assessed",
    pdf_date: "11/09/2026 18:51:10",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926706527: {
    boe_no: "40926706527",
    status: "Assessed",
    pdf_date: "11/09/2026 17:26:17",
    amount: "11,678.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926706585: {
    boe_no: "40926706585",
    status: "Assessed",
    pdf_date: "11/09/2026 17:46:10",
    amount: "11,678.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926708157: {
    boe_no: "40926708157",
    status: "Assessed",
    pdf_date: "12/09/2026 17:02:19",
    amount: "3,480.11 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926708138: {
    boe_no: "40926708138",
    status: "Assessed",
    pdf_date: "12/09/2026 16:15:49",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926744987: {
    boe_no: "40926744987",
    status: "Assessed",
    pdf_date: "25/09/2026 17:44:31",
    amount: "11,364.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926745013: {
    boe_no: "40926745013",
    status: "Assessed",
    pdf_date: "25/09/2026 18:16:21",
    amount: "11,532.47 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926744956: {
    boe_no: "40926744956",
    status: "Assessed",
    pdf_date: "25/09/2026 17:26:19",
    amount: "11,678.46 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926745074: {
    boe_no: "40926745074",
    status: "Assessed",
    pdf_date: "25/09/2026 18:31:47",
    amount: "6,737.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926745126: {
    boe_no: "40926745126",
    status: "Assessed",
    pdf_date: "25/09/2026 19:35:50",
    amount: "6,933.84 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926745091: {
    boe_no: "40926745091",
    status: "Assessed",
    pdf_date: "25/09/2026 19:06:10",
    amount: "6,648.53 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  40926746929: {
    boe_no: "40926746929",
    status: "Assessed",
    pdf_date: "26/09/2026 15:34:22",
    amount: "3,466.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026768135: {
    boe_no: "41026768135",
    status: "Assessed",
    pdf_date: "03/10/2026 15:48:22",
    amount: "3,466.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026767138: {
    boe_no: "41026767138",
    status: "Assessed",
    pdf_date: "02/10/2026 19:53:47",
    amount: "6,819.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026767011: {
    boe_no: "41026767011",
    status: "Assessed",
    pdf_date: "02/10/2026 17:58:12",
    amount: "11,418.79 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026767082: {
    boe_no: "41026767082",
    status: "Assessed",
    pdf_date: "02/10/2026 18:13:37",
    amount: "11,709.33 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026767169: {
    boe_no: "41026767169",
    status: "Assessed",
    pdf_date: "02/10/2026 19:06:21",
    amount: "6,756.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026847317: {
    boe_no: "41026847317",
    status: "Assessed",
    pdf_date: "09/10/2026 17:58:09",
    amount: "11,418.79 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026847384: {
    boe_no: "41026847384",
    status: "Assessed",
    pdf_date: "09/10/2026 19:06:33",
    amount: "6,756.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  410267687336: {
    boe_no: "410267687336",
    status: "Assessed",
    pdf_date: "09/10/2026 18:13:54",
    amount: "11,709.33 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026847359: {
    boe_no: "41026847359",
    status: "Assessed",
    pdf_date: "09/10/2026 19:53:12",
    amount: "6,819.67 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026849016: {
    boe_no: "41026849016",
    status: "Assessed",
    pdf_date: "10/10/2026 15:48:22",
    amount: "3,466.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026849058: {
    boe_no: "41026849058",
    status: "Assessed",
    pdf_date: "10/10/2026 16:13:02",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026869764: {
    boe_no: "41026869764",
    status: "Assessed",
    pdf_date: "17/10/2026 15:13:02",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026869719: {
    boe_no: "41026869719",
    status: "Assessed",
    pdf_date: "17/10/2026 15:07:22",
    amount: "3,840.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026867689: {
    boe_no: "41026867689",
    status: "Assessed",
    pdf_date: "16/10/2026 19:07:11",
    amount: "15,818.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026867605: {
    boe_no: "41026867605",
    status: "Assessed",
    pdf_date: "16/10/2026 18:16:18",
    amount: "7,345.77 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026889537: {
    boe_no: "41026889537",
    status: "Assessed",
    pdf_date: "23/10/2026 18:16:18",
    amount: "7,345.77 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026889585: {
    boe_no: "41026889585",
    status: "Assessed",
    pdf_date: "23/10/2026 19:07:11",
    amount: "15,818.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026889651: {
    boe_no: "41026889651",
    status: "Assessed",
    pdf_date: "23/10/2026 20:37:39",
    amount: "15,339.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026889604: {
    boe_no: "41026889604",
    status: "Assessed",
    pdf_date: "23/10/2026 20:26:09",
    amount: "15,339.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026890912: {
    boe_no: "41026890912",
    status: "Assessed",
    pdf_date: "24/10/2026 16:11:29",
    amount: "1,746.08 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026890971: {
    boe_no: "41026890971",
    status: "Assessed",
    pdf_date: "24/10/2026 16:11:29",
    amount: "3,840.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026890894: {
    boe_no: "41026890894",
    status: "Assessed",
    pdf_date: "24/10/2026 15:47:12",
    amount: "2,820.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026908892: {
    boe_no: "41026908892",
    status: "Assessed",
    pdf_date: "30/10/2026 20:17:11",
    amount: "15,818.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026908859: {
    boe_no: "41026908859",
    status: "Assessed",
    pdf_date: "30/10/2026 19:54:19",
    amount: "15,339.40 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026908803: {
    boe_no: "41026908803",
    status: "Assessed",
    pdf_date: "30/10/2026 18:16:50",
    amount: "7,345.77 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41026912105: {
    boe_no: "41026912105",
    status: "Assessed",
    pdf_date: "31/10/2026 16:09:30",
    amount: "2,495.90 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126933107: {
    boe_no: "41126933107",
    status: "Assessed",
    pdf_date: "07/11/2026 15:22:30",
    amount: "3,469.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126931847: {
    boe_no: "41126931847",
    status: "Assessed",
    pdf_date: "06/11/2026 18:23:52",
    amount: "7,350.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126931908: {
    boe_no: "41126931908",
    status: "Assessed",
    pdf_date: "06/11/2026 20:21:34",
    amount: "15,824.16 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126931893: {
    boe_no: "41126931893",
    status: "Assessed",
    pdf_date: "06/11/2026 19:54:19",
    amount: "15,342.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126950937: {
    boe_no: "41126950937",
    status: "Assessed",
    pdf_date: "13/11/2026 18:23:52",
    amount: "7,350.09 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126951209: {
    boe_no: "41126951209",
    status: "Assessed",
    pdf_date: "13/11/2026 20:21:34",
    amount: "15,824.16 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126950984: {
    boe_no: "41126950984",
    status: "Assessed",
    pdf_date: "13/11/2026 19:54:19",
    amount: "15,342.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126953239: {
    boe_no: "41126953239",
    status: "Assessed",
    pdf_date: "14/11/2026 15:22:30",
    amount: "3,469.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126953191: {
    boe_no: "41126953191",
    status: "Assessed",
    pdf_date: "14/11/2026 15:47:39",
    amount: "2,820.34 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126971507: {
    boe_no: "41126971507",
    status: "Assessed",
    pdf_date: "20/11/2026 19:54:19",
    amount: "15,415.66 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126971459: {
    boe_no: "41126971459",
    status: "Assessed",
    pdf_date: "20/11/2026 18:23:52",
    amount: "7,431.56 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126973651: {
    boe_no: "41126973651",
    status: "Assessed",
    pdf_date: "21/11/2026 17:14:30",
    amount: "3,469.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126992618: {
    boe_no: "41126992618",
    status: "Assessed",
    pdf_date: "27/11/2026 19:54:30",
    amount: "15,415.66 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126992653: {
    boe_no: "41126992653",
    status: "Assessed",
    pdf_date: "27/11/2026 20:14:30",
    amount: "3,473.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41126994772: {
    boe_no: "41126994772",
    status: "Assessed",
    pdf_date: "28/11/2026 16:46:36",
    amount: "2,806.55 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226734106: {
    boe_no: "41226734106",
    status: "Assessed",
    pdf_date: "05/12/2026 17:03:36",
    amount: "3,216.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226733104: {
    boe_no: "41226733104",
    status: "Assessed",
    pdf_date: "04/12/2026 18:23:30",
    amount: "7,448.17 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226733118: {
    boe_no: "41226733118",
    status: "Assessed",
    pdf_date: "04/12/2026 19:54:23",
    amount: "15,438.14 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226733156: {
    boe_no: "41226733156",
    status: "Assessed",
    pdf_date: "04/12/2026 20:08:12",
    amount: "15,859.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226733183: {
    boe_no: "41226733183",
    status: "Assessed",
    pdf_date: "04/12/2026 20:26:59",
    amount: "15,567.35 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226756404: {
    boe_no: "41226756404",
    status: "Assessed",
    pdf_date: "11/12/2026 20:49:12",
    amount: "15,859.01 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226756389: {
    boe_no: "41226756389",
    status: "Assessed",
    pdf_date: "11/12/2026 20:26:59",
    amount: "15,567.35 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226756357: {
    boe_no: "41226756357",
    status: "Assessed",
    pdf_date: "11/12/2026 18:23:30",
    amount: "7,448.17 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226756936: {
    boe_no: "41226756936",
    status: "Assessed",
    pdf_date: "12/12/2026 16:27:09",
    amount: "2,430.89 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226756913: {
    boe_no: "41226756913",
    status: "Assessed",
    pdf_date: "12/12/2026 16:27:09",
    amount: "3,473.52 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226776806: {
    boe_no: "41226776806",
    status: "Assessed",
    pdf_date: "18/12/2026 18:23:34",
    amount: "7,448.17 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226776859: {
    boe_no: "41226776859",
    status: "Assessed",
    pdf_date: "18/12/2026 20:21:12",
    amount: "15,864.88 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226776859: {
    boe_no: "41226776859",
    status: "Assessed",
    pdf_date: "18/12/2026 20:21:12",
    amount: "15,864.88 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
  41226776837: {
    boe_no: "41226776837",
    status: "Assessed",
    pdf_date: "18/12/2026 19:38:30",
    amount: "15,451.72 GHS",
    watermark:
      "This is a Customs Electronically Validated Entry Customs Assessment accepted by Declarant",
    tracking: "Declaration Tracking",
  },
};

// Step 2: Get Query Param
function getQueryParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// Step 3: Display BOE Info
function displayAssessedDetails() {
  const boeNumber = getQueryParam("boe_no");
  if (!boeNumber) {
    // alert("No BOE number provided!");
    return;
  }

  const details = assessedData[boeNumber];
  if (details) {
    document.getElementById("boe_no").textContent = `${details.boe_no}`;
    document.getElementById("status").textContent = details.status;
    document.getElementById("pdf_date").textContent = details.pdf_date;
    document.getElementById("amount").textContent = details.amount;
    document.getElementById("watermark").textContent = details.watermark;
    document.getElementById("tracking").textContent = details.tracking;
  }
}
// Step 4: Call on Page Load
displayAssessedDetails();
