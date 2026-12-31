# Transfer 2236 — All-height dihedral mouth-exchange census for two AP deletions

Source codex June 17 S2, pinned math SESSION-LOG.md 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f line 54655. The source sampled the reflected missing-6 mouth exchange through w=180. We prove the complete all-height two-deletion/one-replacement 12-core family, and the exact damage-conditioned minimum. No claim for arbitrary 12-cores.

Let A={1,...,13}, C_{e,f}=A minus {e,f}, e<f, and w>=14 an arbitrary new integer. At alpha=1/14 let L(e,f,w) be the good measure for C_{e,f} union {w}. The complete global minimum is 3859/420420 = 7/858+1/980, uniquely attained at (e,f,w)=(6,10,20). In particular every genuinely new one-replacement 12-core in this architecture strictly improves the minimal AP drop-six mass. The equality and uniqueness concern this named architecture.

For e=6 or f=6 consider actual destruction of an old mouth: require meas(G_{A minus 6} intersect good_w)<7/858. The exact damage-restricted minimum is 2669/194040 at missing {6,10}, w=40, uniquely. At that row the retained old mass is 43/10920, lost old mass 13/3080, and new mass outside the old mouths is 6191/630630. Thus the minimum damaging repair does not merely replace the old scalar mass: it creates more mass on new physical intervals.

## Complete finite-to-infinite certificate

Use transfer 2235's exact endpoint integral. For each of the 78 11-speed cores choose D=lcm(14v), compute the integer good interval list [a_i,b_i] by sweep, C=#intervals, mu=sum(b_i-a_i). Let F(t)=-6t up to D/14, t-D/2 until 13D/14, 6(D-t) thereafter. Then
L(e,f,w)=(6 w mu + sum_i[F(w b_i mod D)-F(w a_i mod D)])/(7 D w).
Compute for 14<=w<=250 using BigInt, a total of 78*237=18,486 exact checks. Compare by cross multiplication, retaining all minimizers. For w>=251 the lower bound is (6/7)mu/D-6C/(49*251). For every row this is strictly above its listed minimum, checked exactly. The largest smallest sufficient tail cutoff computed from the displayed minimum is 138, so 251 has ample margin. This proves all rows across arbitrary heights.

e,f | C | minimizing w | positive minimum
---|---|---|---
1,2 | 4 | 17 | 19/204
1,3 | 6 | 17 | 725/9282
1,4 | 6 | 19 | 463/6916
1,5 | 10 | 19 | 849/10868
1,6 | 6 | 17 | 355/6188
1,7 | 8 | 14 | 4319/51480
1,8 | 6 | 16 | 1649/25872
1,9 | 8 | 18 | 27/392
1,10 | 6 | 20 | 57/980
1,11 | 12 | 22 | 107/1540
1,12 | 6 | 24 | 5/84
1,13 | 12 | 26 | 6/91
2,3 | 6 | 17 | 709/18564
2,4 | 6 | 19 | 781/20748
2,5 | 10 | 19 | 54/1463
2,6 | 6 | 17 | 27/1547
2,7 | 8 | 14 | 133421/2522520
2,8 | 6 | 16 | 13583/336336
2,9 | 8 | 18 | 1997/45864
2,10 | 6 | 20 | 199/6370
2,11 | 12 | 22 | 59/1430
2,12 | 6 | 36 | 3/130
2,13 | 12 | 26 | 15/364
3,4 | 8 | 19 | 113/2964
3,5 | 12 | 19 | 11251/228228
3,6 | 8 | 17 | 335/7956
3,7 | 10 | 14 | 19013/360360
3,8 | 8 | 16 | 185/4312
3,9 | 10 | 18 | 2459/45864
3,10 | 8 | 20 | 1033/38220
3,11 | 12 | 22 | 329/8580
3,12 | 8 | 17 | 11537/357357
3,13 | 14 | 26 | 4/91
4,5 | 12 | 19 | 614/19019
4,6 | 8 | 46 | 335/23023
4,7 | 10 | 14 | 118301/2522520
4,8 | 8 | 16 | 15571/336336
4,9 | 10 | 18 | 18943/504504
4,10 | 8 | 20 | 1769/70070
4,11 | 12 | 22 | 771/20020
4,12 | 8 | 19 | 7823/380380
4,13 | 14 | 26 | 141/4004
5,6 | 12 | 19 | 163/6006
5,7 | 14 | 14 | 17471/360360
5,8 | 12 | 16 | 32687/840840
5,9 | 12 | 18 | 8507/194040
5,10 | 8 | 20 | 4597/70070
5,11 | 16 | 22 | 129/2860
5,12 | 10 | 24 | 101/3003
5,13 | 18 | 26 | 809/20020
6,7 | 10 | 14 | 77771/2522520
6,8 | 8 | 16 | 6163/336336
6,9 | 10 | 18 | 10837/504504
6,10 | 8 | 20 | 3859/420420
6,11 | 12 | 22 | 1543/60060
6,12 | 6 | 24 | 241/12012
6,13 | 14 | 26 | 115/6006
7,8 | 8 | 14 | 88813/1261260
7,9 | 10 | 14 | 1132/15015
7,10 | 8 | 14 | 26687/504504
7,11 | 14 | 14 | 67/819
7,12 | 8 | 14 | 109313/2522520
7,13 | 16 | 14 | 194/3465
8,9 | 8 | 18 | 8131/126126
8,10 | 8 | 16 | 34577/1009008
8,11 | 12 | 22 | 26371/420420
8,12 | 8 | 24 | 899/42042
8,13 | 14 | 16 | 19489/388080
9,10 | 8 | 18 | 22885/504504
9,11 | 14 | 22 | 1583/21560
9,12 | 10 | 18 | 64277/2522520
9,13 | 16 | 18 | 1739/32340
10,11 | 12 | 22 | 52513/1261260
10,12 | 8 | 20 | 1847/140140
10,13 | 14 | 26 | 2213/63063
11,12 | 12 | 22 | 4161/140140
11,13 | 20 | 22 | 3293/64680
12,13 | 14 | 26 | 811/35035

For the damage restriction test the same w using the old drop-six exact interval list (29/182,9/56), (29/168,27/154), and their reflections. Use strict loss, not an approximate endpoint comparison. There are 1,788 damaging rows among 12*237=2,844 tested rows. The per-pair minima are:
other missing index | minimizing w | damage-restricted minimum
---|---|---
1 | 17 | 355/6188
2 | 17 | 27/1547
3 | 17 | 335/7956
4 | 46 | 335/23023
5 | 19 | 163/6006
7 | 35 | 4747/72072
8 | 40 | 29299/840840
9 | 63 | 2701/56056
10 | 40 | 2669/194040
11 | 44 | 897/21560
12 | 29 | 6164/203203
13 | 52 | 74/3003
Again the unconditional endpoint lower bound at w>=251 is strictly larger than each listed DAMAGE-restricted minimum: even if all those tail rows damage old mouths, none can tie. This yields exact all-height scope.

The direct replay uses only sorted endpoint events and integer products, no floating-point arithmetic in the comparisons. The analytic primitive controls the tail uniformly over this finite deletion bank, not over arbitrary primitive cores. The source's geometric mouth interpretation is retained as a literal restriction test, rather than inferred from the minimum score or average density.
