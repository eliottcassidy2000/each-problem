# Integer strip folds, Pell precision-volume cost, and ramified overreads

Transfer 638/5413, chronological index 374: [Kind-Pasteur S116e, March 15](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60). The source's aesthetic ratio discussion suggests treating the ideal paper-fold ratio as an exact integer-grid problem. The ideal A-series ratio is sqrt(2); this is not an assertion that rounded commercial paper dimensions admit exact cuts. The source's musical golden-ratio comparison and complexity-class analogy should not be taken as mathematical theorems: phi is about 833 cents, not a major third, and P vs NP is not a log-vs-linear time separation.

## Exact fold depth

Let k>=2 be an integer, and a,b positive integers with 1<a/b<k. A physical fold here means splitting the longer edge into k equal integer strips and keeping one, then exchanging the axes: (a,b)->(b,a/k). It is allowed precisely when k divides a. Two folds send (a,b)->(a/k,b/k); all legal folds keep the aspect in (1,k).

For p^e exactly dividing k, put A=v_p(a), B=v_p(b), D_p=min(2 floor(A/e),1+2 floor(B/e)). The maximum number of folds is D=min_{p|k} D_p. Indeed, 2j folds require both a,b divisible by k^j, while 2j+1 requires in addition a divisible by k^(j+1). This is necessary and sufficient, including depth zero. For uniformly independent a,b residues modulo k^h with h>=ceil(d/2), the exact fraction admitting at least d cuts (without the aspect restriction) is k^(-d). This is a residue-density calculation, not an independence assumption on aspect-constrained samples.

Define eta=log(a/(sqrt(k)b)), R=a^2-kb^2. A fold sends eta to -eta, area ab to ab/k, and R to -R/k. For R nonzero define v_k(R)=max{h:k^h divides R}. Consequently D<=v_k(R). If k is squarefree, at every p|k the two terms in R have distinct valuations 2A and 1+2B, so v_k(R)=D. In particular the ideal integer A-series has depth exactly v_2(a^2-2b^2).

When every prime exponent e is odd, again the valuations differ and v_p(R)=min(2A,e+2B). Dividing by e and flooring shows D_p<=floor(v_p(R)/e)<=D_p+1, hence D<=v_k(R)<=D+1. Sharp example k=8,a=4,b=1: D=0, R=8.

## Sharp Pell cost

For nonsquare k, R never vanishes and |R|=2sqrt(k) ab |sinh(eta)|. Thus d legal folds require
[
ab\,|\sinh\eta|\geq \frac{k^d}{2\sqrt{k}}.
]
Equivalently precision |eta|<=epsilon costs area at least k^d/(2sqrt(k)sinh(epsilon)). The product bound is attained for every d: take any sufficiently large positive Pell solution x^2-ky^2=1, with aspect in (1,k), and apply d inverse folds (x,y)->(ky,x). At the end of d forward cuts the residual is a unit; no further cut is possible. Equality is equivalent to the final integer chart having residual +1 or -1. This is exact sharpness of the product inequality, not attainment of every prescribed tolerance.

## When does the residual overread become arbitrarily large?

For fixed nonsquare k, v_k(R)-D is unbounded over integer rectangles iff k is a square in Q_p for some p|k.

Proof: if e is odd, the preceding argument applies locally. If e is even, write k=p^e c with p not dividing c. Unequal valuations again cause no cancellation and give at most one unit of overread. Equality of valuations forces A=B+e/2. For an odd p, absent a local square, c is a nonsquare mod p, so unit-square cancellation is impossible. At p=2, absent a local square, c is not 1 mod 8; an odd square is 1 mod 8, so cancellation contributes at most two extra p-adic digits. As e>=2 in this case, floor(v_p(R)/e)<=D_p+2. Taking minima gives the global bounded overread D<=v_k(R)<=D+2. Example k=20,a=10,b=5 has D=0, R=-400, v_20(R)=2.

Conversely suppose k is a square in Q_p. Then e is even and c is a unit square there (odd p: Hensel lifting of a nonzero square mod p; p=2: odd squares are 1 mod 8, and adding 2^(L-1) to an odd root mod 2^L toggles the next square bit for L>=3). For arbitrary h choose an integer unit r approximating its p-adic square root so p^(eh) divides r^2-c. Choose b=1 modulo a sufficiently large p-power and a=p^(e/2)r modulo a sufficiently large p-power; take b arbitrarily large and choose a in its residue class within a bounded distance of sqrt(k)b. Then the aspect restriction holds, D=0 at p, and v_p(R)>=eh. Multiply both a,b by high powers of all other primes dividing k; their residual valuations can thereby be made at least h times their exponents while the p valuations and aspect are unchanged. Thus v_k(R)>=h, and R is nonzero since k is nonsquare. Examples of local-square types: k=63 at p=3 and k=68 at p=2. No universal overread bound for this class.

## Exact replay

For each 2<=k<=30, 1<=b<a<=120, a<kb: iterate while a%k=0, using (a,b)=(b,a/k), and compare with the displayed valuation formula. 186,853 exact comparisons. On squarefree k there were 114,192 nonzero-residual comparisons and zero failures of equality; on all-odd-exponent k there were 134,298 comparisons, with 1,742 overreads of one and none larger. For 2<=k<=100 with no p-local square and 1<=b<a<=100, a<kb, 411,405 checks of the bounded-overread claim, maximum two (at 20,10,5). These finite checks supplement the proofs, not replace them.

Archive connections:
* [Reciprocity circuit Gram and Pell ratios](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/05-knowledge/results/reciprocity_circuit_gram_and_pell_ratios_20261209/README.md): a neighboring-length ratio has an exact Pell residual.
* [M3C mixed-precision edge fibers](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/research/m3c-mixed-precision-edge-fibers-tree-and-last-digit.md): distinguish observed residue from realizable integral lift.
* [Pell signed versus square clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md): signed residual and prime-power delay are separate.
* Peer [local prime-power clock](https://github.com/eliottcassidy2000/each-problem/commit/f21b4dd8cdb09690276f706f4b881369409212c3): local information is useful only when it tracks the actual depth.
 
The next meaningful question is whether a mixed sequence of strip factors admits a similarly exact physical-depth certificate. Neither this result nor the analogy establishes any Collatz or Mondrian conjecture.
