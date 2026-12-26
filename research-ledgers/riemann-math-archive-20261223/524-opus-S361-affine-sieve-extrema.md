# Transfer 524 — exact seven-modulus blocker law and a sharp affine-shape separation

Source [opus S361 / THM-1040](https://github.com/eliottcassidy2000/math/commit/066fd0f9e8762d8196f8eeddd309871e87fd636a). The archive correctly refutes incompatibility of small doubling and the seven-divisor condition. Equal medians in a simulation do NOT establish statistical independence; and the quoted 89% sieve kill rate concerns its sampling model, not a fraction of all possible families. We replace the simulation by exact CRT probabilities, including a sharp family-level separation at identical additive doubling. This is about seven necessary grid tests; the full LRC conjecture remains open. Transfer 523 [proves the |V+V|<=36 stratum](https://github.com/eliottcassidy2000/each-problem/commit/d2738f2593b47af739dc35806af754d6cd3098c5), including both extreme examples below by other witnesses.

## 1. Uniform residues and the exact archived sampling law
Let Q={8,9,10,11,12,13,14}, L=lcm(Q)=360360=2³ 3² 5 7 11 13. For n independent uniform speeds modulo L call event B the property that every q in Q divides some speed.

For J subset Q, avoidance probability for one speed is
f_J=sum_{I subset J} (-1)^|I| / lcm(I), with lcm(empty)=1.
The exact probability B is sum_J (-1)^|J| f_J^n. For n=13 this is 0.11203278341776879 (exact rational in replay). Thus the sieve kills 88.796721658...% in this model.

Condition on primitive residue tuple, gcd(all speeds,L)=1. For each squarefree d dividing L impose divisibility of every speed by d. Under that condition avoidance uses reduced moduli q/gcd(q,d), so replace f_J by f_{J,d} computed with those moduli, multiply by d^-n, and sum with Möbius sign mu(d). Finally divide by product_{p|L}(1-p^-n). This gives 0.11201370837130754 for n=13. This is also the asymptotic primitive integer tuple probability for independent uniform draws on increasing boxes: CRT for each finite larger prime set, and the excluded tail probability is bounded by a constant times sum_{p>P}p^-n (for n>=2). Distinctness changes the limiting probability by O(1/box size). None of this assumes actual counterexamples are random.

The archive sampled m uniformly among 23,...,400 and a uniformly chosen 13-subset of [m,13m-1]. The exact probability conditional on m is
sum_J (-1)^|J| binom(A_J(m),13)/binom(12m,13),
where A_J is the literal count avoiding J, computed by inclusion-exclusion of FLOOR differences, not reciprocal density. Averaging all 378 m's gives **0.11212644125969297**; minimum and maximum fixed-m rates .1086824449 and .1149114889. This independently calibrates the archived 433/4000=10.825% observation. The exact finite rectangular AP sample a in [23,500], d in [1,200] has 29697/95600=.310638... blockers, primitive subset 17961/58319=.307978...; the source's 611/2000 was a draw from the full rectangular model, not primitive-only.

## 2. Exact primitive affine shape law; the sharp extremes have equal sumset
Normalize any thirteen-element offset shape O of nonnegative integers by min O=0, gcd(O)=1. The actual family is V=a+dO with a,d positive and gcd(a,d)=1 (equivalent to primitive V). If a prime p|L divides d, then no speed is a multiple of p, so B is impossible. Conversely with d unit modulo L, B is exactly the test
r=-a d^-1 mod L lies in R(O):={r mod L: r mod q in O mod q for each q in Q}.
For primitive uniformly sampled (a,d) in expanding boxes, each prime p local conditional probability p∤d, given not both a,d divisible by p, is p/(p+1). For such d the shift r is uniform. Hence
Pr(B|primitive affine shape O) = (715/2304)*|R(O)|/360360.
CRT across primes outside L and the convergent sum of p^-2 justify the primitive limit. This is an exact shape-dependent law, not independence of the two coordinates.

### Factor graph computation
Write R_q = O mod q. Let c10(e) count residues in R_10 of parity e, and c14(e) similarly. For u in R_8, v in R_9, test the unique residue r12=(u mod4)+4*((v-(u mod4)) mod3) in R_12. Then
|R(O)|=|R_11||R_13| sum_{u in R8,v in R9} 1[r12 in R12] c10(u mod2)c14(u mod2).
The independent 11,13 columns split; the shared parity and mod3/mod4 mark must be retained. Verified against direct full 2520-state core scan on 300 offset shapes. This factor graph compresses 360360 states to at most 72 named core pairs.

### Sharp lower and upper bounds
Because |O|=13, at least one residue mod14 is absent, so |R(O)|<=13L/14=334620. Attained exactly when R14 has size13 and all other R_q have full support (necessity: projecting the surviving 13 mod14 classes to any q<=13 still reaches every r mod q, since their common divisor is at most 2 with q in the remaining bank). Consecutive 13 offsets attain it.

For the lower bound split L as L0*11*13, L0=2520. Primitivity of O gives at least two residues modulo each of L0,11,13. For L0, every literal offset supplies a legal core state. Thus |R(O)|>=2*2*2=8. Attained by O_min={0,L,2L,...,11L,1}: the residues are {0,1} at every modulus. For the core, u,v must each be 0 or1 and the mod12 test forces u=v; parity forces the 5,7 residues to agree. So exactly 2 core states, times 2 each at 11,13.

The maximum also occurs at O_max={0,1,...,11,L+12}, congruent to {0,...,12} modulo L. Both O_min and O_max have the *same ordinary sumset size 36*: 23 within the 12-term AP, 12 mixed sums with the last item, 1 equal-singleton sum; those parts are disjoint. Their primitive affine blocking rates are, respectively,
**1/145152** and **9295/32256**, ratio **83655/2=41827.5**.
Therefore not only are minimum additive doubling and blocking compatible, but even within identical ordinary sumset size the exact affinity-conditioned blocker rate can vary by over four orders of magnitude. The two extremes are global extrema across primitive 13-offset shapes. A missing support bit is stronger than a scalar doubling read. As a densely clustered comparison, deleting hole h=2 or h=6 from [0,13] gives identical sumset size27 but differing rates .2455357143 and .1703042328. These rates describe random affine shifts/dilations, not M of the actual fixed family.

For literal AP O={0,...,12}, the primitive rate is .28816344246 as above. Without primitive condition, for each prime power p^e||L divisibility feasibility is gcd(d,p^e)|a, of exact probability T_p=p/(p+1)+p^(-2e)/(p+1). For q<=13 the indices cover every reduced modulus. At q14 with gcd(d,14)>1 the same holds; for d coprime to14 one missing shift has probability1/14. Subtract (1/14)(1-1/2)(1-1/7) product_{p not 2,7} T_p from product_p T_p. This yields **621173797/2061259200=.3013564703555962**. Contrasts with the primitive AP model and finite source window.

## 3. Named owner count register
For v mod L let mask m(v) record which of the seven moduli it hits. Exactly 112 of 128 masks occur. C_m=# residues with that mask; C_0=197760. Let A_J=sum_{m: m&J=0} C_m. Let K count the number of physical sampled positions owning at least one modulus (NOT minimum set cover size). The jointly blocked probability generating polynomial is exactly
E[z^K 1_B]=L^-n sum_J (-1)^|J| [ C_0 + z(A_J-C_0)]^n.
This is inclusion-exclusion with one shared owner per position; its z=1 specialization agrees with section 1. Replacing A_J by the sum restricted to masks of popcount<=1 gives the probability that the seven are all covered with no multi-modulus owner. For n=13, conditional on B:
- E K=7.43571409575; total owner/modulus incidences mean 12.3909053683.
- Pr(K<=6)=.2673812541.
- Pr(no multi-modulus owner)=.0014483544.
Counting 7 independent required owners is thus a poor representation of actual blocker geometry. We do not mistake iid residues for genuine LRC candidates. Full exact coefficient expressions and replay below.

L 360360 AP primitive 9295/32256 0.28816344246031744 unconditional 621173797/2061259200 0.3013564703555962
1 False 1/360360 2.775002775002775e-06
1 True 0 0.0
2 False 14195/247351104 5.738806001043763e-05
2 True 1/145152 6.889329805996472e-06
7 False 9892551392332638164778907806518229541/789143616376081512994335288360960000000 0.0125358061410436
7 True 15445937095786246306945329118477/1258052656528213965494387086159872 0.012277655482570688
13 False 17600619655647972703642488614343000238625177476065441243468364976219351/157102404481155235242444116076663174606937088876505685032960000000000000 0.11203278341776879
13 True 311133778515634929687698940319754020957453629931062257967233646875/2777640192790298369166387076718166340143063850255036213226071130112 0.11201370837130754
14 False 4726587263921706262788534825037196079046123342285399722504070832699388961/33891028422700413947844287257863932387206222738661957836367462400000000000 0.13946426189757669
14 True 1226906744402758988076127403423602251138912388162856883150644119318679/8797956501587820845335362296711713624391792657814618288689161351200768 0.13945360427518955
hole 0 doubling 25 grid 334620 prob 0.28816344246031744
hole 1 doubling 26 grid 308880 prob 0.26599702380952384
hole 2 doubling 27 grid 285120 prob 0.24553571428571427
hole 3 doubling 27 grid 259200 prob 0.22321428571428573
hole 4 doubling 27 grid 237600 prob 0.20461309523809523
hole 5 doubling 27 grid 215040 prob 0.18518518518518517
hole 6 doubling 27 grid 197760 prob 0.1703042328042328
hole 7 doubling 27 grid 197760 prob 0.1703042328042328
hole 8 doubling 27 grid 215040 prob 0.18518518518518517
hole 9 doubling 27 grid 237600 prob 0.20461309523809523
hole 10 doubling 27 grid 259200 prob 0.22321428571428573
hole 11 doubling 27 grid 285120 prob 0.24553571428571427
hole 12 doubling 26 grid 308880 prob 0.26599702380952384
hole 13 doubling 25 grid 334620 prob 0.28816344246031744
exact finite expected blocker rate 0.11212644125969297 min 0.10868244485153108 max 0.11491148890380849
AP finite source window
29697 95600 29697/95600 0.31063807531380755 17961 58319 17961/58319 0.30797853186783036
equal-sumset extreme shape grid counts 8 334620 83655/2
300 exact marked CRT core scans
owner count conditional [(1, 2.4e-07), (2, 5.144e-05), (3, 0.00159505), (4, 0.01608851), (5, 0.07281882), (6, 0.17682719), (7, 0.25778134), (8, 0.24168489), (9, 0.15075535), (10, 0.06272506), (11, 0.01683479), (12, 0.00265052), (13, 0.00018679)]
conditional mean 7.435714095754651
all blocking with no multi-owner 0.0001622631749746315 conditional 0.0014483544014929474
conditional with at most 6 nonzero owners 0.26738125408860197
conditional total incidence 12.390905368299599

## 4. Cross-repo archive lenses
- [Principal symmetry line](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7): a scalar Hamilton jump loses bilateral branching. Here ordinary additive doubling loses the CRT branch register; the archive's extrapolation of small-n tree structure is not assumed.
- [Endpoint-conditioned two-path involution](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735): the endpoint-conditioned matrix needs named sites before a global cancellation. Here mod4/mod3 and parity are retained before local columns are multiplied.
- [Bernoulli–Coxeter accumulation](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645): primes first enter via their own divisibility criteria; our p/(p+1) is a different explicitly derived local weight, not a Bernoulli denominator identity.
- The peer's [signed valuation lattice with private unit witnesses](https://github.com/eliottcassidy2000/each-problem/commit/9df1c6a373c9a6360d04cbc4c003d93bef193560) likewise separates an exact named register from a pooled scalar. [Repunit CRT columns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/repunit-crt-columns/archive-notes.md) notes that the local tests may not join independently; here the two shared residues are explicit. [Numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) carries separate occurrences of 13, with no claimed equation to our occupancy. [A203069 translation](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) keeps a repeated-residue gate; our affine shape to CRT support map preserves only seven-grid feasibility, not the whole speed set.

Next: retain additional modulus phases (not just divisible) in the same factor graph; then count actual clustered shapes by the full multiplicative register. Six-anchor bank unchanged at 13,926; no new root removed in this transfer.
