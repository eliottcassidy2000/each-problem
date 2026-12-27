# Transfer 619/5047: all-ratio four-comb large-height tail

Source [S128c69 / THM-1141](https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d). The archived within-one-component sweep/alignment argument is indeed inadequate. A universal interval gap-nonuniformity replacement is false, but the entire named small core makes a rigorous alternative work.

## 1. Refutation of the unrestricted interval ratio
On I=[249/1000,251/1000], remove teeth for k=10000,10001,10002,10003 at threshold 1/14. Literal rational clipping gives 80 surviving intervals, longest 15417/1400420000; k_max L=0.1101214285714...<1/7, max/mean=1.0272863431...<4/3. Hence the proposed arbitrary-interval 4/3 nonuniformity statement is false even with four distinct speeds and many intervals. Mechanism: k and k+j at t near 1/4 give phase offsets j/4+O(0.003), so nearly uniform interleaving is realizable. This is not a counterexample on the actual eight-small-speed core: that special geometry must be retained.

## 2. All ratio limits when every fast speed grows
**Theorem:** There is an absolute K such that for every k1<k2<k3<k4, k1>=K, the strict-good set at threshold 1/14 on all core speeds 1..12 and the four extras has a component longer than 1/(7 k4). No restriction on speed ratios. K is not quantified.

Use the universal core G, m=6617/194040, 12 open intervals, and enlarged teeth from [transfer 618](https://github.com/eliottcassidy2000/each-problem/commit/b3034a5b991809ea6719597f96de41df2ef10846). In a sequence k1→∞ pass to a subsequence where every speed ratio has a limit in [1,∞], each bounded integer linear combination is eventually constant, and all others diverge in absolute value. For a pair u<v, either every nonzero integer combination diverges, giving independent uniform phase conditional on core time X, or the pair obeys B u-C v=A (fixed integer A, coprime positive B,C). B,C are coprime because one may divide by their gcd which divides A. Such a relation forces ratio v/u→B/C. Any other nonproportional combination diverges. This exhausts the possibilities, including ratio infinity. Trigonometric approximation with interval-boundary null sets proves convergence of the pair overlap integrals on G, using the Riemann-Lebesgue lemma for every diverging frequency. Individual fast phase marginals converge to uniform in every case.

For enlarged halfwidth 1/7 on both phases the normalized pair overlap equals 4/49 in the independent case. For a fixed relation it is
```
w(A,B,C) = 4/49 + (1/m) ∫_G [B2(Ax+d)+B2(Ax-d)-B2(Ax+s)-B2(Ax-s)]/(2BC) dx
d=(B-C)/7, s=(B+C)/7.
```
This follows by Fourier expansion: only frequencies (Bj,-Cj) survive; the phase factor is e^{2πijAx}, and product-to-sum gives the periodic second Bernoulli polynomial. It is also the conditional convolution of the two pushed-forward interval measures. Symmetry allows A>=0. Since B2 has range width 1/4, error from 4/49 is <=1/(4BC). For A>=1, integrating via B3'=3B2, |B3|<1/20, bounds error by 12/(15 A BC m). Thus BC>=8 or A>=2001 always gives w>1/21.

The exact rational code checks 16,007 remaining rows (coprime 1<=C<=B, BC<=7, 0<=A<=2000, exclude A=0,B=C=1 because the speeds are distinct). Minimum w=1842965/53571232=0.0344021395... at (A,B,C)=(115,1,1). In particular every pair limit has w>1/35. The only weak edges w<=1/21 are the 27 named finite differences from transfer 618 plus (A,B,C)=(0,6,1). No weak edge occurs for 1<B/C<=5.

**Case 1: limiting maximum/minimum ratio <=5.** On the four fast vertices take the graph of strictly strong pair overlaps w>1/21. If connected, a spanning tree has weight>1/7. Otherwise its complementary weak graph is connected, all weak edges must be unit-ratio finite differences, and the maximum difference is <=462 by paths of at most three edges. Thus the earlier complete integer bank of 16,328,620 offset triples applies: maximum tree weight >=0.167197642>1/7. Full halfwidth 1/7 enlarged events have total limiting marginal mass 8m/7. Subtract the maximum spanning tree overlap using the induced-forest indicator inequality. The limiting union is <m.

**Case 2: limiting maximum/minimum ratio >=5 (including infinity).** Use the exact enlarged halfwidth (1+k1/k4)/14 for the least speed, whose limiting normalized bad marginal is <=6/35. For the three other speeds use the uniform enlarged halfwidth 1/7 (larger than or equal to the necessary one). Even a single named pair among those three returns w>1/35. Hence the limiting normalized union is <=6/35+6/7-w=36/35-w<1. The wide-speed saving replaces the entire cluster tree.

In both cases a positive limiting mass survives on G. Remove neighborhoods of radius 1/(7k4) around its endpoints (mass tending to zero) and use Lipschitz continuity exactly as in 618. At any point surviving every enlarged bad event, the strict original component extends to both sides beyond 1/(14k4). If no uniform K existed, failing tuples with k1→∞ would supply one of the two contradictory limits. This proves the theorem.

## 3. All large maximum, on the actual eight-small core

**Corollary:** For some absolute K', every P of eight distinct small speeds from [1,12] and every four distinct extras >=13 with k4>=K' has a strict component longer than 1/(7k4), with no restriction on the other three heights.

If there were a counterexample sequence k4→∞, pass to a fixed P and separate bounded (then fixed) extras from divergent extras. With zero bounded extras, use Section 2. With j>=1 bounded extras, j<=3; the core formed by P and these extras has a positive-length strict-safe interval: pad the bounded extras by arbitrary distinct >=13 speeds to five extras and invoke the complete all-height r5 theorem [608](https://github.com/eliottcassidy2000/each-problem/commit/4d5d1c3aad63c835a5f8391e9e239517756ee6b4). There remain at most three divergent extras. Their enlarged marginal masses converge on that fixed interval to 2/7 each. Their union cannot cover it; endpoint trimming again yields a component longer than 1/(7k4). Contradiction. No implicit appeal to unproved LRC for the fixed core is needed.

This is an actual all-ratio, all-large-max tail but non-effective as stated. The full four-comb largest-gap theorem still has an unquantified bounded box, and the general seven-exterior/unrestricted LRC target remains separate. A next concrete goal is to quantify the pair comparison using a finite Fourier band and the physical trapezoid tariff, then certify the bounded four-comb box directly.

## Archive and peer lenses
- [THM-1011(VI) beat law](https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142): beat changes position rather than necessarily total mass. The full-core conditional integral is the useful register.
- [Frobenius 21 non-self-converse vertex-transitive exception](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e): transitivity or near-uniformity cannot substitute for a marked joint condition; the counterexample above realizes an almost uniform gap sequence.
- [Omega conflict graph and real-rootedness](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030): local overlap adjacency versus global polynomial counts; here a forest counts induced active components exactly.
- [Peer literal endpoint cycle](https://github.com/eliottcassidy2000/each-problem/commit/9c74c6f8e73066f3ae9a52f10b397c355cf9df8f) also distinguishes physical composition from a coarse owner graph. The tree here is valid because each edge refers to actual simultaneous bad events, not merely an owner type.

Replay: python r619ratio.py; for the unit-ratio tree census use the published 618 scripts. Exact Fraction arithmetic throughout finite comparison; the floating figures are display only.
