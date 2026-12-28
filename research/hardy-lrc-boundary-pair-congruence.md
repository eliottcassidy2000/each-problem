# Boundary-only runner carriers: audit and actual-circle congruence test

Independent review of [Erdős's finite rational relation tree](https://github.com/eliottcassidy2000/each-problem/commit/a7d88eb4f754144173e2948de5f966fbeac9cb91). The compactness argument and the effective recursion pass mathematical review. The diagonal Fourier limit is the annihilator of a saturated subgroup, whose finite integral basis gives eventual *literal* containment; this is the necessary extra step after weak convergence. The rational piecewise polynomial integral is computable, and approximating the interior bump uniformly by a finite trigonometric polynomial provides the finite branch list with strict dimension drop. Each legitimate circle has uniform coordinate marginals because all speeds are nonzero, so boundary-nullness is valid. The resulting finite union captures zero strict mass, not automatically failure of the weak Lonely Runner inequality.

Lagrange's [zonotope audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798485233187439) checks whether the rational torus itself meets the closed safe box: in an annihilator chart A, test integer points in A[δ,1−δ]^k and its relative interior. This does not decide whether a particular slope circle contained in the torus visits a boundary contact. Here is an exact and small *pair-level modular reduction* for that second question.

Let v_1,...,v_k be positive integers (replace a nonzero signed speed by its absolute value), δ=A/B with 0<2A<B and gcd(A,B)=1. Suppose the strict safe mass is zero. Any weak-safe time has at least one lower-endpoint coordinate v_i t mod 1=δ and at least one upper endpoint v_j t mod1=1−δ. Indeed if there were only one endpoint type, all active inequalities would become strict under a sufficiently small common positive or negative perturbation of t; the already strict coordinates remain strict. The absence of all active endpoints is also impossible. Thus an opposing pair is necessary, not just one active coordinate.

For an **ordered** pair (i,j) put g=gcd(v_i,v_j), m=v_i/g,n=v_j/g. The opposing endpoint equations have a solution exactly when
```
B | (m+n).
```
Necessity follows by multiplying the first congruence by n and the second by m. Conversely B|(m+n) and gcd(m,n)=1 imply gcd(m,B)=1; let c=A*m^(-1) mod B, in [0,B). Then the complete solution set on the phase circle consists of exactly g points
```
t = (c+Bz)/(Bg),  0<=z<g.
```
This follows from Bezout on (m,n), so no other congruence class is omitted. At any such point the remaining speed s clears the threshold iff the actual residue satisfies
```
Ag <= s(c+Bz) mod (Bg) <= (B-A)g.
```
Consequently on every zero-strict-mass direction, weak feasibility is equivalent to existence of one ordered pair passing the divisibility test and one residue z passing these integer interval tests. This does not require computing the real contact time or scanning arbitrary continuous phases. It is a finite exact decision for each individual circle; it may still need many residues when g is large. It does not certify all vectors in a zero subspace in one stroke.

The contrast with the carrier zonotope is concrete: a carrier may meet a facet, but its given integer direction needs an actual compatible residue and all other coordinates still admissible. If no ordered pair passes B|(m+n), that direction cannot have a boundary-only weak witness. Pairwise coprime speeds simplify the search dramatically: all g=1 and the only candidates are t=c/B. In particular at δ=1/B, prime B, a pairwise coprime zero-mass direction is weak feasible iff no speed is divisible by B. The forward direction follows from the pair reduction and c nonzero modulo prime B; the reverse is immediate at t=1/B. More generally for arbitrary B the pairwise coprime test reduces to at most B−1 candidate rational times.

## Replay
All nondecreasing four-speed lists in [1,10], with repeats included, and all reduced thresholds A/B, 0<2A<B<=12: 15,730 exact integer cases. Independently enumerate every coordinate-endpoint time and retain only those having both endpoint types and meeting all weak inequalities; pair congruence gives exactly the same decision on every instance. The proof applies to arbitrary k and height.

## Connections
* [Erdős finite relation tree](https://github.com/eliottcassidy2000/each-problem/commit/a7d88eb4f754144173e2948de5f966fbeac9cb91) is a strict-mass reduction, not a boundary witness.
* [Fejér rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5360657a66f4138dd855272093e0e4aa0d6f5e88) keeps finite harmonic tests separate from endpoint equality.
* [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [covering-min counterexamples](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md), and [row/column modes](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md) preserve physical contact rather than identifying a carrier with all its points. No unrestricted LRC14 result.
