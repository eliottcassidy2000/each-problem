# S325 extension: the full 99-offset bank has 99 distinct next-response states

Source [full physical 99-digit alphabet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/FULL_99_DIGIT.md) supplies literal strong count rails 99·2^m+c (c odd in [1,197]). The remaining obstruction is preserving a usable physical continuation. The whole next-slot read can be derived by parity-resolved local exterior paths, and the 99 published templates almost never have the same Q2 at a common scale.

## Native transfer for every slot evaluation z

Use the star I→U→W with apex v. v beats named out-cuts in I,W and loses to all U. For each exterior block X=I,W define A_X^p(z), B_X^p(z), C_X^p(z), summing over nonempty selected subsets T of parity p:
- A: Hamilton paths of T starting in the out-cut;
- B: paths ending in the complementary in-cut;
- C: paths satisfying both marks;
in each sum multiply by Q_(X\T)(z). Put Q_X=Q_X(z).

The star with U removed has polynomial
```
R=z Q_I Q_W+2z(C_I^0 Q_W+C_W^0 Q_I+A_I^0 B_W^0+A_I^1 B_W^1).
```
Let
```
E0=A_I^0(Q_W+B_W^0)+A_I^1 B_W^1,
E1=A_I^1(Q_W+B_W^0)+A_I^0 B_W^1.
```
The exact whole-star response is
```
Q_star(z)=(R−2z E0)Q_U(z)
        +z(E0+E1)Q_U(z+1)+z(E0−E1)Q_U(z−1).
```
Proof: all mixed cycles contain v, and a chosen cycle containing v belongs to only one odd-cycle packing factor. Its ordinary directed segment passes through I,U,W in order. If it does not visit U, the untouched U contributes Q_U and the other packings sum to R. If it visits U then its I segment is nonempty and begins in the marked out-cut; its W segment is empty or ends in the in-cut. Enumerate these external paths and internal residual slot covers; E0,E1 are exactly their even/odd total selected-vertex counts. For fixed outside parity p, the selected U path has parity p to make the entire cycle including v odd. The slot convolution identities
```
sum_T H(U[T]) Q_(U\T)(z)=Q_U(z+1),
sum_T (-1)^|T| H(U[T]) Q_(U\T)(z)=Q_U(z−1)
```
and removal of the empty T term give [Q_U(z+1)+(-1)^p Q_U(z−1)]/2−[p=0]Q_U(z). Multiply by 2z per selected odd cycle. This proves the displayed transfer for arbitrary U, including nontransitive U, and by polynomial identity for every formal z. At z=1 the Q_U(0) term is zero for nonempty U, recovering the archived affine H profile.

## The literal bank census

Compute local A,B,C by subset endpoint DP on I and W only, without inflating the potentially large U. Let r_c be the rail phase shift; let s_c be the number of singleton SCCs exterior to the marked nontrivial core in the literal star quotient. The source's strongification deletes exactly those singleton components. If U=TT_(m−r_c), with m>r_c, the strong output two-slot count is
```
Q2_c(m) = (R−4E0) 2^(m−r_c−s_c)
         +2(E0+E1) 3^(m−r_c)/2^s_c
         +2(E0−E1)/2^s_c,
```
where coefficients evaluate at z=2. Equivalently at a common padded arbitrary U source, Q2_out is a fixed rational linear functional on (H(U),Q_U(2),Q_U(3)), with the phase factors 2^-r_c and 3^-r_c as appropriate. These factors follow from deleting r_c singleton SCCs in U and s_c singleton SCCs of the exterior star. The bank has **99 distinct normalized coefficient triples**. Therefore no two of the published digits supply an identical next-slot response for every source profile (the three witnesses TT_1,TT_2,TT_3 make the evaluation vectors independent when padding is added).

The coefficient triples below are encoded as [h,2,3,denominator], i.e. Q2_c(m)=(h+b*2^m+a*3^m)/denom, and list c,r_c,s_c:
```
1,0,2: -222,404,1058,1
3,2,1: -1512,2214,5320,9
5,0,2: -198,1024,3850,1
7,0,1: -294,500,1034,1
9,0,1: -282,540,998,1
11,0,6: -126,704,2030,1
13,0,0: -192,784,1872,1
15,0,1: -330,888,1890,1
17,0,1: -576,1280,1976,1
19,0,2: -258,584,990,1
21,0,2: -210,588,1046,1
23,0,1: -234,604,982,1
25,0,1: -498,1144,1698,1
27,2,3: -7830,6912,16942,9
29,0,3: -180,1040,1932,1
31,0,4: -216,1024,1960,1
33,0,2: -72,720,888,1
35,0,3: -198,1088,1918,1
37,1,4: -1944,3504,5656,3
39,1,1: -1710,2556,2962,3
41,0,1: -108,1424,1548,1
43,1,2: -540,1360,1748,1
45,0,0: -276,2688,2652,1
47,3,2: -20412,21006,25916,27
49,1,2: -2208,2744,3048,1
51,0,3: -126,2688,2842,1
53,0,6: -576,3088,2552,1
55,2,4: -3078,6552,9226,9
57,1,1: -1386,2628,2990,3
59,2,1: -4968,4770,4712,9
61,2,1: -3078,1902,1550,3
63,1,0: -360,1440,1960,1
65,0,1: -156,1952,1636,1
67,2,3: -6300,5268,5236,3
69,0,1: -432,2136,1416,1
71,2,1: -792,608,520,1
73,0,6: -186,4256,2878,1
75,0,1: -186,2184,1498,1
77,1,1: -156,1048,868,1
79,2,2: -12960,17532,16000,9
81,0,1: -246,2280,1518,1
83,0,1: -342,2288,1382,1
85,1,2: -1134,10752,7714,3
87,0,4: -234,3840,2646,1
89,0,1: -396,2480,1452,1
91,0,1: -336,2512,1432,1
93,0,4: -306,3936,2702,1
95,0,1: -666,2552,1362,1
97,0,6: -372,5024,2652,1
99,0,6: -378,4320,2166,1
101,2,1: -4860,6540,5060,3
103,2,1: -2160,5808,5600,3
105,1,1: -1188,4176,2420,3
107,2,3: -7830,17352,14534,9
109,1,1: -324,1424,780,1
111,2,3: -3888,5868,5320,3
113,2,0: -14904,19512,16184,9
115,1,1: -1080,4164,2336,3
117,1,0: -690,4368,2414,1
119,3,2: -25920,30564,24424,27
121,3,0: -24948,30024,25948,27
123,2,1: -6156,19224,16268,9
125,3,0: -108864,54648,42784,27
127,1,6: -3600,8904,4216,3
129,1,3: -1026,13968,8134,3
131,3,2: -55404,60480,44156,27
133,1,1: -1278,4884,2362,3
135,1,0: -1242,9024,4522,1
137,1,6: -378,2864,1338,1
139,1,1: -408,1664,784,1
141,2,6: -2160,4716,2464,3
143,1,6: -1494,8736,4054,3
145,1,2: -702,5120,2394,1
147,1,3: -2484,15696,8092,3
149,3,3: -65610,37692,23902,27
151,4,4: -564246,93636,39430,81
153,1,1: -3174,9408,4318,1
155,1,0: -2754,15744,7334,3
157,1,6: -3204,9552,4060,3
159,1,1: -546,1836,742,1
161,1,6: -5490,9744,3970,3
163,3,1: -1728,1436,912,1
165,1,0: -3402,29376,11666,3
167,4,1: -381024,117450,70312,81
169,1,6: -5796,9912,3932,3
171,3,1: -55890,24192,13498,9
173,3,1: -1824,1468,904,1
175,3,3: -37908,34398,24836,27
177,1,6: -1182,3120,1254,1
179,1,6: -1746,10248,3818,3
181,4,0: -75168,26307,14680,9
183,2,0: -9666,31392,13930,3
185,2,0: -7560,27072,12376,9
187,1,6: -1962,3496,1274,1
189,1,6: -5850,11088,3962,3
191,1,6: -6030,10896,3854,3
193,3,1: -355752,143586,73520,27
195,2,0: -9882,30816,12866,3
197,1,6: -3204,10176,3452,3
```

For every pair compare the exact integer numerator difference x+y·2^m+z·3^m. If z≠0, once |z|3^m>|y|2^m+|x| all later differences have permanent sign. If z=0 use the analogous |y|2^m>|x|, or a nonzero constant. The largest threshold over all 4,851 pairs is m=23 (digits 77 and167). Exact comparison at every earlier common legal m>max(r_i,r_j) gives a single collision:
```
m=8, digits 7 and55:
H=25351 and25399, Q2=6911780 on both;
Q3=399111165 and405982365 respectively.
```
Thus even that collision fails the third-slot readiness test. This is a statement about the infinite rails from the bank, beginning at m>r_c, not the separate finite early masks or all possible alternative templates for the same digits. It is not an impossibility theorem for changing-reservoir continuation.

## Replay essentials

For each X, subset endpoint DP F[S,i] counts paths ending at i; G[S,i] counts paths ending at i with starting vertex in the out-cut. Initialize singletons with F=1, G=outcut bit. From F,G obtain H(S), A(S)=sum G, B(S)=sum F over complementary endpoints, C(S)=sum G over complementary endpoints. Compute Q_X(z) on all subsets by z repeated subset convolutions of H with empty initialization. Sum against Q of the complementary subset by parity to get A_X^p,B_X^p,C_X^p. No target-dependent search. Directly check the z=1 coefficients for each digit c equal (c,99·2^r_c). Compute s_c by ordinary graph SCC on the literal quotient I→single U→W plus apex. Normalize the z=2 coefficient triple by phase and external singleton factor; pairwise integer comparisons as above. This computation was checked against direct full-graph subset DP for 27 inflated examples (nine digits, U length1,2,3). The 99 normalized triples and complete separation test come from the small exterior recurrence, not those 27 examples.

## Cross-links

- [S17b exchange renormalization](https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f): a scalar count can ignore a changed higher response; the exact Q(z±1) formula specifies which next channel changes.
- [S626 unit-spine impairment atlas](https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034): a single apparent success in the lower read can hide a continuation obstruction, here literal Q3 at m8.
- [S252 Chebyshev/gap wall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2164-from-opus-2026-07-12-opus-s252-worked-the-chebyshe.md): compare actual exponential coefficients before extrapolating a persistent pattern.
- Peer [square-sum robust contact charge](https://github.com/eliottcassidy2000/each-problem/commit/1b20f4f908c317ed6a033a55379c797e863fa540): named external channels can remove a factor in a proof. Here parity-resolved I and W channel products recover the full response independently of the size of U.
