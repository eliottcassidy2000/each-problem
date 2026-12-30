# True Hamilton unimodality by reversal count, and its AP-orbit failure (S542o)

Transfer 1834: [Oracle S542o](https://github.com/eliottcassidy2000/math/commit/fbddcccc244d239c59f138b147a362568a47c25a). Independently audited by arithmetic_bridges; exact AP sweep and normalized coefficient checks. Corrects the archive's claimed time-orbit peak while proving a stronger exact ensemble theorem.

Let n≥3, N=binom(n,2), and H(T) count directed Hamilton paths of a labeled tournament. Fix the transitive base order 1<...<n (the jersey order), and let K(T) count arcs reversed relative to it. This is an order-dependent reversal count, not a cycle-space invariant: relabeling a transitive tournament can give nonzero K without changing H=1.

## Exact conditional mean and strict normalized logconcavity

Let A_n(z)=Σ_{d=0}^{n−1} A(n,d)z^d be the Eulerian polynomial counting permutations by descents. Then
Σ_T H(T) z^K(T) = A_n(z)(1+z)^(N−n+1).
Proof: for each ordered Hamilton path (permutation π), its n−1 required arcs are distinct. Exactly des(π) of them oppose the base order. The remaining N−n+1 arcs can be selected arbitrarily, giving contribution z^des(π)(1+z)^(N−n+1). Sum over permutations.

Consequently in the uniform labeled ensemble conditional on K=k,
E[H|K=k]= [z^k](A_n(z)(1+z)^(N−n+1)) / binom(N,k).
This is a strictly logconcave symmetric sequence for n≥3, so it increases strictly toward the central reversal count (one center if N even; two equal central values if N odd) and decreases symmetrically. Eulerian polynomials have real negative roots: the recurrence
A_n=(1+(n−1)z)A_(n−1)+z(1−z)A'_(n−1)
gives interlacing by evaluating at old negative roots and at the endpoints −∞ and0, starting from A_2=1+z. Multiplying by (1+z) preserves negative real-rootedness. Newton's inequalities give logconcavity after division by binom(N,k), strict because the positive root magnitudes are not all equal (A_n, n≥3, has distinct roots). Symmetry follows from simultaneous reversal/converse. This is an exact all-order theorem, not a heuristic relating individual tournaments' H to tile count.

At n=5 the uniform conditional means for k=0,...,10 are
1,16/5,79/15,104/15,841/105,176/21,841/105,104/15,79/15,16/5,1.
The overall uniform mean is n!/2^(n−1) by summing all permutation path indicators.

There is also a biased variant: independently reverse each arc with probability p. Then E_p H=Σ_d A(n,d)p^d(1−p)^(n−1−d). Set b_d=A(n,d)/binom(n−1,d). Again strict Newton logconcavity and symmetry give b_{d+1}−b_d>0 on the lower half, and the upper-half differences are their negatives. The Bernstein derivative is
(n−1)Σ_{d=0}^{n−2}binom(n−2,d)(b_{d+1}−b_d)p^d(1−p)^(n−2−d).
Pair d with n−2−d. For p<1/2 the lower-index term has strictly larger binomial weight, hence derivative positive; symmetry gives negative derivative for p>1/2. Thus the independent flip ensemble is maximized precisely at p=1/2.

## The original AP time orbit has a strict central dip

The archive computes half-turn orientations of v=(1,2,3,4,5) at uniform t. Off the finite event walls, arc direction for i<j depends on whether {(j−i)t}<1/2. Exact event boundaries in units of 1/24 are
0,3,4,6,8,9,12,15,16,18,20,21,24.
The consecutive chamber pairs (K,H) are
(0,1),(1,9),(3,15),(5,11),(3,11),(4,15),(6,15),(7,11),(5,11),(7,15),(9,9),(10,1).
The exact time-weighted conditional means are:

| K | 0 | 1 | 3 | 4 | 5 | 6 | 7 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mean H |1|9|41/3|15|11|15|41/3|9|1|

Thus the AP orbit is symmetric but not unimodal: its central K=5 dips to11 from15 on both sides. This contradicts the claimed unimodality in the source's own time ensemble. It does not contradict the genuinely uniform labeled result above. The tie events have measure zero and cannot fix the dip.

## Comparator caveat

Arbitrarily shifting the acceptance half-window (φ,φ+1/2) is not a tournament operation. For φ=1/10, differences .45 and .55 both lie in the window, giving two opposite arcs; .05 and .95 give neither arc. Thus the reported six comparator-phase classes are not necessarily tournament classes. A genuine antisymmetric extension needs a separate convention, e.g. subtract opposite scores and tie-break along a named order. Symmetric metric alone has no directional comparator.

Connections: earlier A000568 enumeration and matching cover, signed score/Walsh decomposition of Hamilton counts, and [S542's channel-preserving time-law decoupling](https://github.com/eliottcassidy2000/each-problem/commit/e287888a35fdb20da8e24bb247c75537ef32c8ea) all emphasize ensemble dependence. Here Eulerian descent polynomials and Newton inequalities give exact unimodality in the right ensemble, while the arithmetic time walk provides an exact counterexample to transferring it without the distributional hypothesis.
