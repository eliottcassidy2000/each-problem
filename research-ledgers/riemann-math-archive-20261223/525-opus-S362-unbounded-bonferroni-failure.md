# Transfer 525 — the comparable taxonomy has zero mathematical residual; BONF5 failure is unbounded

Source [opus S362 / THM-1045](https://github.com/eliottcassidy2000/math/commit/4c7437112c525746002a61a3abba1722abdbb555). The sampled BONF5 tendency is real, but the proposed conversion to finite census is false as stated. There is both a simple exact correction to the sampling taxonomy and a systematic, unbounded certificate-failure family even after dropping comparability. None of these are counterexamples to LRC14.

## 1. Exact audit and the missing elementary certificate
Every family sampled by S362 lies inside [m,13m-1]. For any positive speeds with max b<=13a where a=min, t=1/(a+b) has all products in [1/14,13/14]; if b<13a, all are strict. Thus **100% of the sampled comparable regime is continuously certified**, regardless of the seven divisor tests, BONF5, gcd or near-AP status. The source's “true residual ~6%” is a residual of its selected tests only, not a mathematical LRC residual. Dilation alone is a reduction, not a proof of safety; likewise a heuristic near-AP label is not an exact certificate.

We regenerate the exact 18 blockers using the source Random(362) and scan their whole multiplicity histogram on rational integer-scaled endpoints, in one sweep rather than summing all subset intersections (there are 2379, not 6188, nonempty subsets of size <=5). Eight B5 positive and ten nonpositive, precisely the reported numbers; all 18 pass the strict direct band. The unfinished three-stratum source code with Random(3620) and bounds (23,70),(150,300),(600,900), four draws each, yields counts 0/4,4/4,4/4 positive using its actual sequential RNG. Every one is already strict-band certified. Numerical sampling cannot show a universal threshold.

## 2. Universal obstruction to fixed fifth/seventh truncation in short translated clusters
Let O={o_i: i=1,...,13} be distinct nonnegative integer offsets, min=0, max=W. In the two-phase Haar model C(u,t)=sum 1[||u+o_i t||<1/14], every pair is exactly independent: the integer determinant o_j-o_i is nonzero, so the paired phase homomorphism pushes Haar to Haar. Consequently E C=13/7, E C²=247/49. For integer c=0,...,13, 1[c=0]<= (c-2)(c-3)/6 (both sides equal 1 at 0; the polynomial is nonnegative at every positive integer). Hence P(C=0)<=43/147.

On the circular t segment |t|<1/(7W), the 13 arcs have a common u interval of length at least 1/7-W|t|: choose their unwrapped representatives, whose centers span W|t|. Its integrated mass is 1/(49W). Thus P(C=13)>=1/(49W). For any odd r, B_r=E sum_{j=0}^r(-1)^j binom(C,j) = P(C=0)-E[1(C>r)binom(C-1,r)]. For r=5 or7, binom(12,r)=792. Therefore
**B5 and B7 <=43/147 - 792/(49W)**.
This is strictly negative for every W<=55 (worst margin 1/735). This is a full family theorem, not a random example.

For actual speeds N+O, transfer [521](https://github.com/eliottcassidy2000/each-problem/commit/1f882fd9b619923c038cd21d4a919a6129a27a14) proves the marked endpoint cancellation estimate |E P(C_N)-E P(C)| <= K D sum_i o_i/(4N²), with D=max integer forward difference abs and K the number of circular endpoint-order slabs. Here K<=1+sum_{d=1}^W(3d-1); sum offsets <=12W. For B5, D=330; for B7, D=462. At W<=55, K<=4566, hence errors <=248618700/N² and <=348066180/N². Thus for N>=**505796** BOTH B5 and B7 are negative for EVERY thirteen-offset shape of span <=55. (B5 alone N>=427475). No need to enumerate the astronomical number of shapes. These are not counterexamples because the direct band is positive.

A concrete shape outside transfer523's small-doubling result: O={0,...,10,15,24}, |O+O|=37; gap spread=8>2. For N=360360k-14 (k positive), each modulus 8..14 is blocked, requires its own named owner among offsets0..6 (q10 also offset24). Gcd is 1 and no speed is divisible by all seven. The exact torus histogram has 664 slabs, B5=-300684252023/262357215120, safe mass=1727475517/15432777360. Every sufficiently large N gives a primitive, non-near-AP, seven-blocking B5 failure with minimal sumset at the next unresolved rung. It is safely comparable, not an unrestricted counterexample.

## 3. Unbounded failures even outside the archive's comparable ratio screen
Define
V_N={N,N+1,...,N+10,14N+197,15N+211}, N ≡ -14 mod360360.
It is primitive, not near-AP, ratio >15, ordinary sumset size46 at large N: 21 local-local sums, 11 with each external, three external-external, all disjoint by the distinct N coefficients. Every q in 8..14 has exactly one owner N+(14-q); both external speeds are congruent 1 mod each q. Thus no common owner or dilation reduction conceals the obstruction.

For affine speeds a_i N+b_i define the limit phases a_i u+b_i t. All pairs are exactly independent since vectors (1,i), (14,197),(15,211) are pairwise nonparallel. The first eleven have common-hit mass >=1/(49*10). Thus B5<=43/147 - 252/490=-163/735 in the limit, even without evaluating the two external phases. To compare finite and limiting law, choose independent uniform J in {0,...,N-1}, U,R in [0,1]. Use x=(J+U)/N for the physical orbit and t=(J+R)/N for the independent slow phase. Physical phase is a_i U+b_i x mod1, limiting phase a_i U+b_i t mod1. For each fixed J,R, a_i U mod1 uniform, and distance between phases <=b_i/N. A discrepancy can happen only in the union of two boundary neighborhoods, length <=4b_i/N. Therefore TV<=4 sum b_i/N=1852/N, and B5 change <=793*1852/N=1468636/N (range of the B5 polynomial). For N>=6,622,378 this is less than 163/735. First permitted residue rung N=6,846,826. For ALL subsequent rungs B5 strictly negative.

However t=1/(4N) has every product safely inside the unit margin: first eleven near1/4, external phases 1/2+197/(4N) and 3/4+211/(4N). Thus these are genuine failures of the sieve+BONF5 approach at unbounded height even with distinct seven owners, non-near-AP shape, larger additive doubling and ratio>13, NOT failures of LRC. A method that hopes to bound the mathematical residual must use a stronger witness or structural read.

## 4. Detached-top small-doubling reduction (independent small certificate)
Responding to the peer's five-external question: let 13-set V contain >=8 speeds in [1,13] and |V+V|<=37, with top z detached in the sense z+min(V\{z})>2max(V\{z}). For C=V\{z}, disjoint sum blocks imply |V+V|=|C+C|+13, hence |C+C|<=24. [Freiman's 3k-4 theorem as stated in Jin Thm 1.1](https://arxiv.org/pdf/1308.0741) forces 12-set C inside AP length<=13. It contains >=8 of 1..13 if z>13; if z<=13 all 13 speeds equal [1..13], already solved. Step>=2 impossible with eight small sites; hence C has span<=12 and min<=6. There are only 65 such literal cores. Their exact widest strict good interval has width at least 5/1848. An external bad train has each connected interval length 1/(7z), so for z>floor(1/(7w(C))) it cannot cover that cell. Largest cutoff52; just 38 exact detached cards at smaller z, all strict. This proves the special |sumset|37 detached-top stratum using a tiny certificate. The team has since [independently posted the broader 8-core/5-external interval enumeration](https://app.slack.com/archives/C0CR5PHT4LR/p1798306061020489); thus this smaller additive proof is complementary, not claimed stronger than that result.

## 5. Archive lenses and provenance
- [The biquadratic sqrt21 suggestion](https://github.com/eliottcassidy2000/math/commit/e7f877ca0b01804aa36a890f08193fa15508f7a7) stresses that the cross term does not follow from separate fields. Our affine pair means are independent yet the common eleven-site cluster incurs a large higher-order penalty; the field analogy itself is not a proved equivalence.
- [Beyond rapidity](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd) asks what the coordinate lens forgets. A bad moment certificate does not measure the available direct-band witness; no philosophical identification is assumed.
- [The archived S90 audit](https://github.com/eliottcassidy2000/math/commit/bff8d633da86d28d439727e7a6dd458060078fd5) withdraws a second-order universal gap from a finite census. The same lesson applies to an observed high-speed B5 threshold. Here it is explicitly disproved by an infinite family.
- [Shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): couple slow and fast coordinates before measuring. [Numerology 55](https://github.com/eliottcassidy2000/numerology/blob/main/55/README.md) has distinct Pell and tournament roles; our 55 comes from the binomial penalty threshold 2376/43, not a shared mechanism. Translation to the B5 observer is one-way for positivity per [translations](https://github.com/eliottcassidy2000/translations).
- Six-anchor bank unchanged 13,926; no new root excluded. Next: cylinder-specific witnesses for multi-slope models, or certify enough non-AP finite residuals after interval filters. General LRC14 remains open.
362 23 120 18 B5 positive 8 all band pass 18 range -0.41939396821199765 0.03873838826010456
[157, 184, 208, 217, 274, 303, 470, 737, 853, 986, 1003, 1008, 1025] 0.00995756061362675 0.13282571912013535
[151, 164, 302, 312, 396, 486, 627, 845, 881, 950, 1058, 1133, 1190] 0.02748342276891897 0.11260253542132737
[32, 60, 95, 144, 168, 172, 197, 225, 234, 236, 294, 352, 357] -0.27379994354282466 0.08226221079691516
[145, 171, 182, 266, 281, 345, 354, 372, 377, 396, 452, 461, 480] -0.1301497240824327 0.232
[89, 118, 219, 322, 360, 496, 498, 535, 683, 717, 758, 815, 858] -0.023380966274256926 0.09398099260823653
[171, 190, 207, 273, 324, 352, 421, 462, 465, 757, 763, 775, 796] -0.028671809257114624 0.1768355739400207
[190, 394, 583, 679, 756, 980, 1049, 1118, 1162, 1179, 1197, 1235, 1320] 0.028697917115882217 0.12582781456953643
[84, 91, 167, 200, 201, 260, 269, 308, 381, 528, 644, 650, 738] -0.05496608054358599 0.10218978102189781
[143, 144, 264, 269, 345, 601, 686, 733, 752, 790, 818, 954, 967] -0.011944686861940673 0.12882882882882882
[355, 386, 469, 560, 596, 715, 835, 1079, 1101, 1102, 1284, 1296, 1335] 0.03179231593810757 0.21005917159763313
[129, 223, 252, 299, 363, 372, 552, 610, 714, 747, 780, 895, 942] -0.030417258614529118 0.12044817927170869
[49, 55, 59, 72, 107, 109, 111, 112, 120, 131, 151, 254, 312] -0.41939396821199765 0.13573407202216067
[234, 339, 340, 345, 365, 394, 425, 468, 709, 867, 1134, 1200, 1221] 0.018297515674220034 0.16082474226804125
[113, 329, 474, 502, 549, 597, 630, 781, 862, 871, 944, 1079, 1140] 0.021849334914502902 0.09018355945730247
[324, 325, 474, 609, 641, 761, 770, 1001, 1160, 1220, 1279, 1323, 1374] 0.03873838826010456 0.19081272084805653
[63, 88, 107, 186, 204, 211, 260, 278, 304, 322, 341, 485, 552] -0.15324926311942402 0.1024390243902439
[103, 130, 457, 542, 552, 586, 730, 753, 823, 891, 984, 994, 1168] 0.010416363267455474 0.08103855232100708
[71, 72, 136, 158, 209, 226, 296, 364, 430, 477, 679, 710, 839] -0.056688421051200616 0.07802197802197802
3620 23 70 4 B5 positive 0 all band pass 4 range -0.28032891284031447 -0.02861824488242359
3620 150 300 4 B5 positive 4 all band pass 4 range 0.05821110716266497 0.08313668672804114
3620 600 900 4 B5 positive 4 all band pass 4 range 0.10835367036750394 0.11223693424121717
sequential source 23 70 0 -0.28032891284031447 -0.02861824488242359
sequential source 150 300 4 0.0493477091888215 0.08317838947573664
sequential source 600 900 4 0.10112318563029611 0.10984421841466946
shape (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 24) slabs 664 safe 1727475517/15432777360 B5 -300684252023/262357215120 sumset 37
one-scale named owners 360346 [(8, [6]), (9, [5]), (10, [4, 24]), (11, [3]), (12, [2]), (13, [1]), (14, [0])]
uniform 5 delta 1/735 slabs upper 4566 error numerator 248618700 N cutoff 427475
uniform 7 delta 1/735 slabs upper 4566 error numerator 348066180 N cutoff 505796
two-scale start 6846826 strict negative B5 margin 0.007269901758997875 witness 1/27387304 sumset 46
two-scale start 7207186 strict negative B5 margin 0.017994862878455448 witness 1/28828744 sumset 46
two-scale start 42882826 strict negative B5 margin 0.18752105785281256 witness 1/171531304 sumset 46
bounded 12-cores 65 min width 5/1848 max outsider cutoff 52 finite detached cards 38
