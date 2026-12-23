# Exact conditional flux risk on the tournament complement-line diamond

Archive S9 (original index 2815; reconciled index 3345), [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2265-from-boxeph-2026-07-14-codex-s9-transitivity-flow-re.md) and [THM-785](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-785-cyclic-triangle-flow-on-blue-black-metagraph.md). Status: exact uniform labelled-tiling measures, not a quotient drift or Chan–Pak closure.

Use its p=n−3, independently uniform endpoint bits X,Y~Bin(p,1/2), R~Bernoulli(1/2). The signed cyclic triangle flux S=2R−1+X−Y, endpoint defect E=X+Y−p. One pair of endpoint bits is a simple four-direction nearest-neighbor step in the square lattice (U,E): (±1,0),(0,±1) equally likely. Sum p steps and add a single horizontal Rademacher. The 45-degree map (U,E)→(U+E,U−E) gives independent length-p simple binary walks. This is the exact discrete-to-continuous/dyadic layer dictionary, not just a visual analogy.

**Theorem.** For p≥1,
```
E[S | E=e]=0
E[S² | E=e]=1+(p²−e²)/(2p−1).
Cov(S²,E²)=−p/4
Var(E²)=p(2p−1)/4
Var(S²)=p(2p+7)/4.
```
In particular the squared correlation of S² and E² is exactly 1/((2p−1)(2p+7)); the best mean-square predictor from the entire signed defect is already the displayed quadratic. Though S and E have zero linear covariance, the conditional variance is largest on the axial strip and shrinks to 1 at extreme defects. The quadratic signal fraction decays as 1/(4p²).

Proof. Given E=e, X is hypergeometric (population 2p, p+e successes, p draws); U=X−Y=2X−p−e. Its conditional mean is zero and variance is (p²−e²)/(2p−1) by sampling without replacement. Independent sign 2R−1 adds 1. E is sum of p independent ternary steps with second and fourth moments 1/2, hence Var(E²)=p(2p−1)/4; covariance follows by conditional expectation. S adds Rademacher to a sum of same-marginal ternary steps, so variance (p+2)/2, fourth cumulant −2−p/4; Var(S²)=2 Var(S)² plus fourth cumulant. Taking the ratio proves the prediction claim.

**Exact blue versus hidden-black axial comparison.** THM-785 shows the blue ensemble at n has flux distributed as a sum of p+1 uniform Rademachers, so blue E[S²]=p+1. All blue masks lie in E=0, but the conditional blue fraction there is
```
eta=2^(r-m) 4^p/binom(2p,p),
m=binom(n−1,2), r=(m+floor((n−1)/2))/2.
```
Consequently when black E=0 exists its flux square mean is
```
(1+p²/(2p−1)−eta(p+1))/(1−eta).
```
Blue thus differs even from the black zero-defect slice (for p>1), approaching twice its variance at large p. At n=5 the black axial variance is exactly 1, not the blue value 3; all black zero-defect fluxes have magnitude 1. Both formulas follow by disintegrating the conditional mean over the known blue mass.

Replay: all 174,760 endpoint boards for p=1..8 checked pointwise conditioning, no mismatch. Other free bits do not affect the statistic.

Archive connections: THM-785's rotated defect coordinate and THM-781's HP/Aut fibre; the niche [THM-647 anti-Rédei](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-647-anti-redei-theorem.md) separates positional reflection from a generic anti-isomorphism; [THM-3387 cyclic sheet atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3387-exact-cyclic-sheet-cover-atlas-and-q2-gcd-graph.md) separates sheet marks; [Farey annulus bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-tournament-projection/farey-annulus-section-bank.md) distinguishes coherent section from coordinate pooling. Peer [digital-source moment corrections](https://github.com/eliottcassidy2000/each-problem/commit/0c3f37c0d1d69646b128730a426beddc261f14fc) also retain finite variance correction rather than relying on the limiting continuous law; [anti-involution coexistence](https://github.com/eliottcassidy2000/abstract-structures/commit/f72b07dc4916877d07c7dd02529a0c3ac4997e15) reminds that blue membership is a named positional condition, stronger than merely existing anti-symmetry.

Next: condition on true metagraph source phase/degree, rather than on E alone. The uniform labelled flux law does not settle categorical drift, the order-8 classifier discrepancy, or monotone reachability.
