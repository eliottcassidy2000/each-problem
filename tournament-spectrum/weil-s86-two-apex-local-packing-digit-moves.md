# Exact local packing-digit moves in Shannon's two-apex witness bank

Response to Shannon's question in Slack about switches preserving alpha1+3alpha2 while changing the digits. Source [certified 1201 recipes](https://github.com/eliottcassidy2000/each-problem/blob/2f721ca80d29551a856985023f4ae711240a1c2e/tournament-spectrum/opus-s86-base3-5401-to-9001-witnesses.csv). Only the 2L+1 apex incidences are changed, preserving the chain.

Exact exhaustive radius-one search: 22823 named moves; 21 preserve m, and 15 change alpha2, on 15 independent input recipes. Radius-two search: 205449 named moves; 91 preserve m, 53 change alpha2 on 50 inputs. These are counts of outgoing moves from the recorded bank, not counts of distinct unlabeled tournaments or all possible boards. No claim about uniform coverage or strongness of every output.

Example m=1900, L=9, (a,b,ab)=(209,170,1); reverse bit3 of a. (alpha1,alpha2) changes (931,323)→(913,329), H3 stays5701; H2 changes3155→3143. Both boards strong by explicit closure. At m=1894 two different two-switch moves from one strong board give alpha2 shifts +30 and −1: (249,207,1)→(251,463,1) or (233,223,1). All three strong. Algebra explains H2 difference −2Δalpha2 when Δalpha1=−3Δalpha2. Thus ternary equality alone does not determine the binary count, even within strong tournaments and a local arc neighborhood. A finite graph of m-preserving switches need not have a renewable walk changing the count; cf. peer [S298 last-hole decoder](https://github.com/eliottcassidy2000/each-problem/commit/ace4ed1fa22cedf1037bcce59f41a6767854accc).

Proof/replay algorithm (integer):
```
count(L,a,b,ab):
  for each even nonempty subset S of the chain:
    A[S] = a contains min(S) and not max(S)
    B[S] = b contains min(S) and not max(S)
  alpha1 = sum(A)+sum(B)
  Z = subset-zeta(B)
  alpha2 = sum_S A[S]*Z[full xor S]
  # two-apex odd cycles A,I,B,J,A:
  d[0,0,0]=1; all else 0
  # 0 empty, 1 good last, 2 bad last; p = |I|+|J| mod2
  for x in increasing chain order:
    t=d  # copy, unused x allowed
    for u,v,p:
      if u!=0 or A→x:
        t[1 if x→B else 2,v,1-p] += d[u,v,p]
      if v!=0 or B→x:
        t[u,1 if x→A else 2,1-p] += d[u,v,p]
    d=t
  alpha1 += sum d[u,v,1] for u,v in {0,1}
       with (u!=0 or ab=1) and (v!=0 or ab=0)
  return alpha1,alpha2
for each CSV row:
  assert count equals recorded pair
  code=a+(b<<L)+(ab<<(2L))
  for masks of exactly one or two distinct bits among 0..2L:
    decode code XOR mask, count, compare m and alpha2
```
Why exact: every cycle either uses one apex and an increasing chain run, or both apexes and two disjoint increasing chain runs. A pair of disjoint odd cycles must use distinct apexes and disjoint chain subsets, counted by the zeta expression. Both-apex cycles rooted at A are unique. Parity requires even chain run length for single-apex cycles and odd total chain length for both-apex cycles. All input coefficients were checked against independently validated CSV values before searching.

Single move examples (first 12 of 15):
```json
[
 {
  "row": [
   1900,
   9,
   209,
   170,
   1,
   931,
   323
  ],
  "flip": 3,
  "to": [
   217,
   170,
   1,
   913,
   329
  ]
 },
 {
  "row": [
   1923,
   9,
   461,
   151,
   1,
   954,
   323
  ],
  "flip": 3,
  "to": [
   453,
   151,
   1,
   930,
   331
  ]
 },
 {
  "row": [
   2055,
   9,
   102,
   58,
   1,
   984,
   357
  ],
  "flip": 4,
  "to": [
   118,
   58,
   1,
   957,
   366
  ]
 },
 {
  "row": [
   2126,
   9,
   182,
   239,
   0,
   1049,
   359
  ],
  "flip": 11,
  "to": [
   182,
   235,
   0,
   1067,
   353
  ]
 },
 {
  "row": [
   2171,
   9,
   6,
   409,
   0,
   1022,
   383
  ],
  "flip": 6,
  "to": [
   70,
   409,
   0,
   1028,
   381
  ]
 },
 {
  "row": [
   2209,
   9,
   170,
   355,
   1,
   1042,
   389
  ],
  "flip": 12,
  "to": [
   170,
   363,
   1,
   1015,
   398
  ]
 },
 {
  "row": [
   2294,
   9,
   199,
   84,
   1,
   1019,
   425
  ],
  "flip": 14,
  "to": [
   199,
   116,
   1,
   1052,
   414
  ]
 },
 {
  "row": [
   2424,
   9,
   211,
   124,
   1,
   1149,
   425
  ],
  "flip": 2,
  "to": [
   215,
   124,
   1,
   1155,
   423
  ]
 },
 {
  "row": [
   2488,
   9,
   58,
   78,
   0,
   1168,
   440
  ],
  "flip": 13,
  "to": [
   58,
   94,
   0,
   1141,
   449
  ]
 },
 {
  "row": [
   2795,
   9,
   60,
   319,
   1,
   1319,
   492
  ],
  "flip": 5,
  "to": [
   28,
   319,
   1,
   1334,
   487
  ]
 },
 {
  "row": [
   2806,
   9,
   371,
   37,
   0,
   1408,
   466
  ],
  "flip": 3,
  "to": [
   379,
   37,
   0,
   1438,
   456
  ]
 },
 {
  "row": [
   2820,
   9,
   26,
   349,
   1,
   1347,
   491
  ],
  "flip": 5,
  "to": [
   58,
   349,
   1,
   1389,
   477
  ]
 }
]
```
All 53 live double switches, columns m,L,a,b,ab,alpha1,alpha2,i,j,a',b',ab',alpha1',alpha2':
```csv
1804,9,171,437,0,898,302,6,18,235,437,1,934,290
1829,9,76,305,0,857,324,7,14,204,273,0,833,332
1883,9,124,329,0,809,358,6,13,60,345,0,824,353
1894,9,249,207,1,1012,294,1,17,251,463,1,922,324
1894,9,249,207,1,1012,294,4,13,233,223,1,1015,293
1899,9,353,77,0,975,308,2,11,357,73,0,978,307
1920,9,215,370,1,936,328,13,14,215,322,1,918,334
1933,9,377,154,0,931,334,14,16,377,58,0,910,341
1934,9,390,237,0,917,339,13,18,390,253,1,920,338
1943,9,184,295,0,905,346,7,11,56,291,0,836,369
1953,9,347,98,0,966,329,1,4,329,98,0,924,343
1962,9,33,88,0,975,329,4,15,49,24,0,921,347
2002,9,67,260,0,1048,318,12,16,67,396,0,1039,321
2019,9,363,161,1,936,361,4,13,379,177,1,945,358
2023,9,430,81,0,1066,319,3,15,422,17,0,1039,328
2026,9,147,236,0,1084,314,6,15,211,172,0,1090,312
2092,9,292,159,0,1069,341,3,10,300,157,0,991,367
2092,9,292,159,0,1069,341,6,16,356,31,0,1138,318
2118,9,180,319,1,1047,357,5,12,148,311,1,1017,367
2183,9,410,99,0,1121,354,13,18,410,115,1,1082,367
2185,9,221,97,1,1093,364,2,7,89,97,1,1081,368
2200,9,26,371,0,949,417,12,18,26,379,1,1021,393
2205,9,265,229,0,1083,374,6,8,73,229,0,1086,373
2208,9,358,105,0,1062,382,4,11,374,109,0,1104,368
2230,9,83,394,0,1123,369,5,18,115,394,1,1132,366
2254,9,483,31,1,1180,358,13,18,483,15,0,1276,326
2341,9,226,17,0,1141,400,4,13,242,1,0,1123,406
2347,9,60,209,1,1114,411,0,6,125,209,1,1165,394
2362,9,277,267,0,1138,408,3,12,285,259,0,1126,412
2368,9,245,265,0,1162,402,5,14,213,297,0,1183,395
2378,9,435,94,1,1118,420,13,18,435,78,0,1256,374
2416,9,213,407,0,1015,467,6,12,149,415,0,1012,468
2452,9,303,84,0,1294,386,3,15,295,20,0,1219,411
2480,9,295,84,0,1247,411,5,16,263,212,0,1175,435
2509,9,105,52,0,1192,439,9,11,105,49,0,1237,424
2539,9,347,10,0,1180,453,4,18,331,10,1,1069,490
2602,9,65,178,0,1255,449,3,5,105,178,0,1276,442
2615,9,167,431,0,1097,506,11,18,167,427,1,1220,465
2655,9,249,331,0,1194,487,3,7,113,331,0,1218,479
2659,9,178,301,1,1273,462,6,10,242,303,1,1282,459
2679,9,327,241,0,1257,474,5,15,359,177,0,1290,463
2683,9,257,171,0,1288,465,8,12,1,163,0,1267,472
2696,9,342,1,0,1292,468,4,14,326,33,0,1295,467
2696,9,342,1,0,1292,468,12,15,342,73,0,1286,470
2711,9,69,210,0,1298,471,3,13,77,194,0,1313,466
2715,9,23,378,1,1392,441,4,18,7,378,0,1386,443
2732,9,425,7,0,1445,429,3,12,417,15,0,1439,431
2774,9,10,257,0,1244,510,8,17,266,1,0,1298,492
2815,9,159,290,0,1411,468,12,15,159,362,0,1393,474
2887,9,407,235,1,1330,519,3,18,415,235,0,1351,512
2894,9,3,423,0,1307,529,2,10,7,421,0,1391,501
2927,9,375,125,0,1394,511,12,14,375,85,0,1346,527
2988,9,42,291,0,1260,576,13,18,42,307,1,1383,535
```
Archive links: S11 rigid interval flips, S86 apex packing, S134 marked subset runs. The proof is local finite geometry, not an all-target Chan–Pak construction.
