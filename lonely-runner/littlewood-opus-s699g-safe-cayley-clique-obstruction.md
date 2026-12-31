# S699g: the correct lonely-runner Cayley graph invariant and sharp clique obstruction

Source [S699g reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/hadwiger-nelson-lrc-unit-distance-one-graph-three-invariants-s699.md). The archive's common Cayley-language is useful, but equating the lonely-set measure with graph independence density is false, and the finite vertex-transitive fractional chromatic identity must not be promoted to ordinary chromatic equality. The following exact dictionary and arithmetic clique theorem replace that inference.

## Safe and danger Cayley graphs
For positive integer speeds v_i, on R/Z define C_h by joining distinct t,s iff
    min_i ||v_i(t−s)|| ≥ h, h>0.
The complement D_h is the actual danger graph. The original lonely-runner witness is one EDGE of C_h, equivalently a nonneighbor of 0 in D_h. The lonely-set measure p0 is the Haar measure of the neighbor set of 0 in C_h, i.e. a measure DEGREE, not the independence density of D_h. Every independent set of D_h projects under any one speed to an injective h-separated set of circle positions; hence it has at most floor(1/h) elements and Haar measure zero. Yet p0 can be positive (for the AP bank 1,...,n−1 and h<1/n the time 1/n is strictly safe, hence has an open safe neighborhood). This gives a direct contradiction to the archived asserted density identity.

On a finite cyclic time grid of size Q, the regular safe graph degree is exactly the number of nonzero safe ticks. The danger graph has independence number equal to the safe graph's clique number. Its fractional chromatic number is Q/α: lower bound by summing vertex-cover inequalities, upper bound by uniformly weighting translates of a maximum independent set. This need not equal its ordinary chromatic number, and is unrelated to equating the degree fraction with independence density. On the continuous circle the finite identity does not automatically give a measurable chromatic equality.

## Exact full-packing criterion
For an arbitrary integer k≥2, primitive positive integer speeds (gcd=1), C_(1/k) contains a k-clique iff **every speed is a unit modulo k**.

Necessity: in each speed projection the k images are distinct and separated by ≥1/k, so all consecutive circular gaps are exactly 1/k. Relative to a fixed clique vertex, all projected differences v_i Δ_j are multiples of 1/k modulo 1. Bézout for the primitive speeds gives all Δ_j∈(1/k)Z modulo1. There are k distinct points, thus the entire translated k-grid. The multiplication by each speed must be injective on this grid, precisely gcd(v_i,k)=1. Conversely the k-grid works whenever all speeds are units. This is fundamentally stronger than the single-edge witness requested by LRC, and often false even at a known tight configuration.

## Exact AP clique number at the lonely-runner threshold
For the AP bank v=1,...,n−1, the safe times at h=1/n are exactly the primitive n-grid ticks: if t is safe, the n positions 0,t,...,(n−1)t are h-separated, hence fill the equally spaced n-grid; t must be a unit tick. Conversely every unit tick works. Translate a clique to contain zero; all its vertices now lie in the n-grid and all differences must be units. Let p be the smallest prime divisor of n. Their residues modulo p are different, so clique size at most p, and the consecutive residue set {0,...,p−1}/n attains p. Thus the exact graph invariant is **p_min(n)**, not the number of runners. Every even composite AP has clique number two despite a perfect LRC witness. If Q is a multiple of n, the finite safe graph splits into Q/n components on n-site translated grids (each the unit-difference Cayley graph), degree φ(n), hence fractional chromatic number of the danger graph exactly Q/p_min(n).

## Quantitative near-packing gap from prime-incompatible pairs
Suppose k times have all projected pair separations at least (1−ε)/k (0≤ε<1). In each speed projection, order the images starting from a common base point. The gaps have excesses e_l≥0 above (1−ε)/k with sum ε. Thus the offset for the j-th time is congruent to r_i(j)/k plus error η_i(j) of absolute value ≤ε, and each r_i is a permutation of 0,...,k−1.

If p|k is prime, p|v_i and p∤v_l, eliminate the common time difference:
    ||(v_l r_i(j)−v_i r_l(j))/k|| ≤ (v_i+v_l)ε.
The integer numerator runs over all residues mod p as j varies. Choose j with residue floor(p/2); its distance from every multiple of k is at least floor(p/2), because k is divisible by p. Hence
    ε ≥ floor(p/2)/[k(v_i+v_l)].
In particular, if any speed is nonunit and gcd of all speeds is one, such incompatible pairs exist. The maximal clearance of k simultaneous mutually safe times obeys
    h_max ≤ 1/k − max_(p|k, p|v_i,p∤v_l) floor(p/2)/[k²(v_i+v_l)].
An elementary weaker bound replaces floor(p/2) by 1; the minimum incompatible pair sum S then yields 1/k−1/(k² S). The stronger bound follows by using all projected permutation marks, not merely a nonzero residue. This is a true finite arithmetic obstruction connecting circular packing, graph cliques and pair sums. It does not rule out a single safe witness.

Independent proof audit verified the full-packing characterization, AP least-prime clique number, and the pair-sum obstruction. The floor(p/2) refinement uses the explicit surjectivity in the displayed congruence (rather than a numerically small-residue assumption). Scope: exact circle Cayley graph for specified speeds, not a proof of Hadwiger–Nelson, unrestricted unit-distance extremality, or ordinary LRC.
