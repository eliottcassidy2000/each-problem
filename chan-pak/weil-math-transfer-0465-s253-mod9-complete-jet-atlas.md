# Transfer 465 / 5415 (S253): the complete modulo-nine tournament path-jet state set

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session253_cross_problem_frontiers_20261111 (tournaments/PROOF.md, integral/PROOF.md, niche/PROOF.md, lrc/PROOF.md and SYNTHESIS). The inherited factorial-jet substitution theorem and parity reciprocity provide the mod3 result; its specific next task was mod9/27. We close the exact mod9 state-space question, not the cost-optimal constructor or all-target spectrum.

## Exact reconstruction at modulus 9

Write Q_T(t)=sum p_T(k)(t)_k, where p_T(k) counts unordered path covers, and Q_T(−t)=(−1)^n Q_T(t) by the inherited reciprocity theorem. For n>0, Q_T(0)=0. The full substitution jet modulo9 consists of F_k=k!p_T(k), k=1..5, since 9|k! for k>=6. By Newton differences it is determined by Q_T at integer arguments 0..5, and conversely the jet determines Q_T(t) mod9 for every integer t.

For even n write Q(t)=P(t²), where P is an integer polynomial with zero constant. If 3|t, Q(t)=0 mod9. Otherwise t²≡1 mod3, so the first-order Taylor expansion gives
Q(t)≡h+(t²−1)a (mod9), h=Q(1) mod9, a=P'(1) mod3.
Q(2)≡h+3a distinguishes a uniquely. There are at most 9·3=27 even states.

For odd n write Q(t)=tP(t²). For a unit t,
Q(t)≡t[h+(t²−1)a] (mod9), h=P(1) mod9, a=P'(1) mod3.
For 3|t, Q(t)≡t b (mod9), b=P(0) mod3. Consequently Q(2) gives a, Q(3) gives b. There are at most 9·3·3=81 odd states. In both cases the parity together with Q(1),Q(2),Q(3) reconstructs every evaluation, hence the entire factorial jet, with no dependence on graph order beyond parity.

Even and odd polynomial functions overlap only at zero (if both parities hold then 2Q(t)=0 mod9 for every t). Within a parity the displayed parameters are uniquely recoverable. The verified representative atlas below attains ALL 108 parity-marked states, hence exactly 107 distinct factorial jets when parity is forgotten. This is an actual state-space classification, independently of a particular quotient. By the inherited factorial-jet congruence each of these is an exact lawful substitution state. We do not claim that distinct jets must all be distinguished by final H in every possible context, or that the given representatives minimize order.

## Actual representatives and reproduction

Each key is (order parity, Q(1),Q(2),Q(3)) mod9, where parity 0 means even. A row list gives a literal tournament bitmask; join means the ordinal join of the referenced two earlier states. Join multiplication of Q and addition of parity are exact. All keys were obtained by:
1. all 33,867 labeled boards n=1..6; compute H(S) mod9 for every subset by directed endpoint-subset DP. Q(2)(S)=sum_{U⊆S}H(U)H(S−U), Q(3)(V)=sum_{U⊆V}H(U)Q(2)(V−U); H(empty)=1.
2. Close under ordinal join using componentwise multiplication of Q-values. Reached 60 states.
3. Take directed independent-bit samples at orders7 then9; LCG seed1234567, update rand=(1664525rand+1013904223) mod2^32 on each lexicographically ordered pair, high bit1 gives earlier→later. Stop after all108 states: 3000 n7 and 272 n9 samples, reached all remaining48. No probabilistic assertion is needed: the actual literal representatives are below.

```
1,1,2,3	rows 0
0,1,4,0	rows 0,1
1,1,8,0	rows 0,1,3
1,3,3,6	rows 4,1,2
0,1,7,0	rows 0,1,3,7
0,3,6,0	rows 4,1,2,7
0,5,5,0	rows 8,1,3,6
1,1,5,0	rows 0,1,3,7,15
1,3,3,0	rows 4,1,2,7,15
1,5,1,0	rows 8,1,3,6,15
1,0,3,6	rows 16,1,3,7,14
1,2,1,6	rows 24,1,3,6,14
1,6,0,0	rows 16,9,3,5,14
1,4,5,3	rows 18,8,3,5,14
1,6,3,3	rows 24,17,3,6,12
0,1,1,0	rows 0,1,3,7,15,31
0,5,2,0	rows 8,1,3,6,15,31
0,0,6,0	rows 16,1,3,7,14,31
0,2,2,0	rows 24,1,3,6,14,31
0,8,8,0	rows 32,1,3,7,15,30
0,6,0,0	rows 36,1,2,7,15,30
0,5,8,0	rows 48,1,3,7,14,30
0,4,1,0	rows 18,8,3,5,14,31
0,0,0,0	rows 32,9,3,5,15,30
0,7,7,0	rows 50,8,3,5,14,30
0,6,6,0	rows 24,17,3,6,12,31
0,6,3,0	rows 34,16,3,7,13,30
0,4,4,0	rows 36,17,2,7,13,30
0,2,5,0	rows 50,16,3,7,12,30
0,7,1,0	rows 48,41,3,5,14,28
1,1,2,0	join 1,1,2,3 ; 0,1,1,0
1,5,4,0	join 1,1,2,3 ; 0,5,2,0
1,0,3,0	join 1,1,2,3 ; 0,0,6,0
1,2,4,0	join 1,1,2,3 ; 0,2,2,0
1,8,7,0	join 1,1,2,3 ; 0,8,8,0
1,5,7,0	join 1,1,2,3 ; 0,5,8,0
1,4,2,0	join 1,1,2,3 ; 0,4,1,0
1,0,0,0	join 1,1,2,3 ; 0,0,0,0
1,7,5,0	join 1,1,2,3 ; 0,7,7,0
1,6,3,0	join 1,1,2,3 ; 0,6,6,0
1,6,6,0	join 1,1,2,3 ; 0,6,3,0
1,4,8,0	join 1,1,2,3 ; 0,4,4,0
1,2,1,0	join 1,1,2,3 ; 0,2,5,0
1,7,2,0	join 1,1,2,3 ; 0,7,1,0
0,2,8,0	join 0,1,4,0 ; 0,2,2,0
0,8,5,0	join 0,1,4,0 ; 0,8,8,0
0,4,7,0	join 0,1,4,0 ; 0,4,4,0
0,7,4,0	join 0,1,4,0 ; 0,7,1,0
1,2,7,0	join 1,1,8,0 ; 0,2,2,0
1,8,1,0	join 1,1,8,0 ; 0,8,8,0
1,4,5,0	join 1,1,8,0 ; 0,4,4,0
1,7,8,0	join 1,1,8,0 ; 0,7,1,0
0,8,2,0	join 0,1,7,0 ; 0,8,8,0
1,0,6,0	join 0,5,5,0 ; 1,0,3,6
1,3,0,0	join 0,5,5,0 ; 1,6,0,0
1,3,6,0	join 0,5,5,0 ; 1,6,3,3
0,0,3,0	join 0,5,5,0 ; 0,0,6,0
0,3,0,0	join 0,5,5,0 ; 0,6,0,0
0,3,3,0	join 0,5,5,0 ; 0,6,6,0
1,8,4,0	join 1,1,5,0 ; 0,8,8,0
1,7,2,3	rows 114,104,99,37,110,64,8
1,2,7,3	rows 88,69,81,38,74,87,8
1,5,1,3	rows 14,8,74,96,15,87,19
1,6,3,6	rows 2,116,121,83,65,89,1
1,1,2,6	rows 8,57,67,116,101,69,3
1,7,8,3	rows 82,40,51,37,42,65,30
1,7,8,6	rows 24,53,1,70,12,93,23
1,6,6,3	rows 12,113,66,102,45,5,49
1,8,7,3	rows 34,72,19,53,67,86,13
1,0,6,6	rows 102,20,80,71,9,30,50
1,6,0,3	rows 70,44,80,101,43,5,50
1,0,6,3	rows 10,68,1,54,39,71,29
1,2,4,6	rows 62,24,18,36,72,22,47
1,1,8,6	rows 42,36,57,2,11,88,31
1,6,0,6	rows 2,16,11,3,109,79,15
1,8,4,3	rows 46,20,64,6,77,94,11
1,5,4,3	rows 30,104,66,84,102,77,1
1,4,2,6	rows 104,13,9,80,103,14,38
1,1,8,3	rows 46,100,48,38,75,16,45
1,7,5,6	rows 62,88,90,96,40,6,49
1,3,0,6	rows 28,33,18,118,98,5,39
1,1,5,3	rows 114,12,89,65,42,14,50
1,4,8,3	rows 32,65,59,83,67,90,5
1,2,7,6	rows 28,45,48,68,74,25,39
1,5,7,6	rows 56,37,1,70,14,28,55
1,3,3,3	rows 64,17,99,55,69,19,42
1,8,1,6	rows 20,1,90,3,10,31,59
1,4,5,6	rows 26,8,19,52,2,87,31
1,3,6,6	rows 116,41,34,21,102,72,14
1,0,0,3	rows 2,4,41,83,103,11,39
1,0,0,6	rows 104,93,41,48,37,2,60
1,6,6,6	rows 418,384,307,23,163,266,319,108,152
1,2,4,3	rows 244,49,506,195,8,472,146,274,91
1,8,1,3	rows 232,365,217,32,203,404,168,10,221
1,4,2,3	rows 130,268,233,177,71,211,267,82,189
1,4,8,6	rows 176,409,331,225,396,86,19,100,233
1,1,5,6	rows 80,217,99,373,484,323,384,301,7
1,5,4,6	rows 490,240,11,498,197,468,260,68,150
1,0,3,3	rows 454,108,472,369,323,277,416,314,2
1,8,7,6	rows 40,85,73,274,229,142,169,15,247
1,2,1,3	rows 160,153,259,101,397,406,55,332,75
1,7,2,6	rows 252,337,74,18,356,14,424,62,173
1,5,7,3	rows 56,201,59,432,194,82,397,293,55
1,7,5,3	rows 52,113,98,391,268,216,25,87,231
1,3,6,3	rows 78,488,466,436,419,5,184,33,225
1,3,0,3	rows 382,292,160,486,398,208,150,3,228
1,8,4,6	rows 430,472,450,356,333,278,33,120,192
1,5,1,6	rows 52,93,120,401,192,218,137,7,247
```

The state atlas attains the exact algebraic upper bound. The explicit rows provide a deterministic certificate regardless of the original sampling method; a checker can reconstruct the rows, verify Q(1..3) by the subset convolution, and check joins using the product, without relying on a finite negative census.

## Three historical bridges and peer

- THM-3166-falling-factorial-order-join-path-colour-transform.md: ordinal multiplication and the actual parity sidecar.
- THM-3181-tournament-half-grid-reciprocity-and-repeated-join-recurrence.md: half-grid evaluations, retained prime-power derivative.
- S253 niche first Smith band: a second 3-adic digit is a real divided direction, not a repetition of the mod3 scalar.
- Peer 07f32d104b582cadfa3515e7acc0c0a147ce3322 shared-prime joint sieve similarly keeps correlated local readings. Peer cyclic wrap operator in the direct discussion reads Q(1)+Q(2); our new Q(3) is the necessary extra odd-order register at modulus9.

No modulus27 classification, minimal-order census, or target-uniform height bound is claimed. Mod3 scalar blindness is replaced with the exact finite mod9 jet carrier; further prime-power layers remain open.
