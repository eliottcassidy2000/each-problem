# Transfer 419 — exact cycle Walsh spectrum and all-order Hermite filtration

Historical source [S35c8, THM-081](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac), which expands cycle indicators but leaves the cycle-containing-support sum unevaluated. Its final OCF identity omits multi-cycle packing sectors at general n, and does not by itself prove OCF. Here we resolve the individual cycle sum and obtain a hierarchy of limiting fluctuations.

## Exact formula

For uniform labelled n-tournament let X_ij=+1 if i→j and −1 otherwise for i<j; X_ji=−X_ij. Independent Rademacher variables are X_ij for i<j. Let C_k count simple directed k-cycles up to cyclic reparametrization (k≥3). E C_k=μ_k=(n)_k/(k2^k).

For a nonempty edge set F, d=|F|, the coefficient of the Walsh monomial ∏_{ij∈F,i<j}X_ij is zero except:
1. F is a vertex-disjoint forest of r positive even-length paths, d+r≤k. Pick either traversal of each path, and let ε be product of traversal signs (+ for an ascending step, − descending). It does not depend on the choice of traversal since every path is even. Then
   hat C_k(F)=ε 2^(r−k) binom(n−d−r,k−d−r)(k−d−1)!.
2. F is a single simple cycle of length k even. Either traversal defines ε; hat C_k(F)=ε 2^(1−k).

Proof: expand ∏(1+X_uv)/2 on every directed cycle. A support within one cycle must be a full cycle or a disjoint union of proper paths. In the latter case contract each path to one block, choose the extra k−d−r singleton vertices, and cyclically order k−d blocks in (k−d−1)! ways. Both possible orientations of each path occur independently; an odd path cancels. On a full support only the two cycle traversals are possible and they cancel for odd k. These formulas work also for one block (a spanning path whose closing edge completes the cycle). The archive's reversal argument on a _selected subset_ reverses |F| signs, not necessarily k; the resulting even-support claim holds for **all** k.

The number of named even-path forests at (d,r) is
N_n(d,r)=(n)_(d+r) binom(d/2−1,r−1)/(2^r r!).
Choose ordered positive half-length compositions, then order all named vertices into paths, quotient independent reversals and permutation of components. Full even k cycles number (n)_k/(2k). This yields exact covariance for ALL cycle counts by Parseval: multiply the first formula at k and ℓ, omitting ε²=1, weight by N_n, sum d,r; add the full-cycle square only for k=ℓ even. In particular the covariance matrix of all C_3,...,C_n is positive definite: take the largest k with nonzero coefficient in any proposed linear relation. A full even k-cycle or even spanning path on k vertices for k odd has nonzero monomial and cannot occur in shorter cycles. 

## Higher differences isolate exactly the disjoint-wedge hierarchy

Define Y_k=(C_k/μ_k−1)/k. For path forests,
hat Y_k(F)=ε 2^r (k−d−1)_(r−1)/(n)_(d+r),
where this formula is used for d+r≤k and the coefficient is otherwise zero. Here (x)_j denotes falling factorial. Fix integer h≥0, r=h+1, and an odd k0≥3r. Set
D_h=Σ_{j=0}^h (−1)^(h−j) binom(h,j) Y_(k0+2j)
for n≥k0+2h. All k's are odd so no full-cycle term enters. On every support of fewer than 3r vertices, the difference is zero: at v=d+r'<3r there are r'≤r−1 even paths; k0≥v, and their coefficient polynomial in k has degree r'−1<h. At v=3r, only r'=r with d=2r survives (r disjoint two-edge paths, called wedges). The coefficient there is exactly
ε 2^(2r−1)(r−1)!/(n)_(3r).
This follows by the h-th forward difference of a monic degree h polynomial with step 2. All other supports have ≥3r+1 vertices. Since k0,h are fixed, the sum of squares of their coefficients is O(n^(−3r−1)), from O(n^v) supports each O(n^(−v)).

Consequently
Var(D_h)= [2^(3r−2)((r−1)!)²/r!]/(n)_(3r) + O(n^(−3r−1)).

More strongly, define W as the sum of signed wedge monomials, M=(n)_3/2 their count and Z_n=W/√M. Then jointly for any finite list of these differences,
n^(3r/2) D_h ⇒ [2^(3r/2−1)/r] He_r(Z),
where Z is one standard normal and He_r are probabilists' Hermite polynomials (He_1=z, He_2=z²−1, He_3=z³−3z). The joint limit shares the same Z and different Hermite orders are orthogonal, not independent. 

### Diagram proof

Consider any fixed product of s wedge monomials. Nonzero expectation requires every physical edge to appear an even number of times. Group wedge occurrences into connected components by shared edge. A component containing q occurrences uses ≤q distinct edges, its underlying graph is connected and has ≤q+1 physical vertices. No component can have a single occurrence. For q≥3, q+1<3q/2; hence such diagrams have o(n^(3s/2)) choices. Pair components q=2 must be the same wedge twice and have three vertices. If two such pairs share a vertex their total vertex count is reduced, also negligible. At leading order all components are disjoint pairs and the sign is +1. Thus the moments of Z_n converge to Gaussian moments, establishing convergence in law.

Let U_{r,n} be the ordered sum over r physically vertex-disjoint wedges of the product of their signed monomials, divided by M^(r/2). The same diagram argument in E[U_{r,n}²] and E[U_{r,n}Z_n^j] counts only pairs, but no two occurrences within a single U group may pair. E[U_{r,n}²]→r!; mixed moments equal the Gaussian Wick pairing counts E[He_r(Z)Z^j]. Using the finite polynomial He_r and Gaussian moment convergence gives E[(U_{r,n}−He_r(Z_n))²]→0. The sum over unordered wedge forests is M^(r/2) U_{r,n}/r!. Combining with the exact leading coefficient and error variance proves the joint law. No general fixed-score or extremal count assertion follows.

For example h=0: n^(3/2)Y_k ⇒√2 Z for every fixed odd k≥3; h=1: n³(Y_(k+2)−Y_k)⇒2(Z²−1) for odd k≥7; h=2: n^(9/2)(Y_(k+4)−2Y_(k+2)+Y_k)⇒(8√2/3)(Z³−3Z) for odd k≥9. This identifies the first successive fluctuation scales in the raw odd-cycle vector, distinct from OCF fugacity fluctuations.

## Replay
Independently enumerated every potential directed k-cycle on n=3,...,8 and all subsets of its edge set. Integer Walsh numerator sums at every appearing monomial checked against the closed formula (252,306 checks; 86,799 nonzero, including constants); the nonzero-count formula independently checked all 21 (n,k) pairs. At n=8, k=3,...,8 nonzero counts including constant: 169,379,3529,7729,26209,38809. Reversal signs and whole supports were tested directly, not inferred from tournament enumeration.

## Cross-links
- [S71c fugacity Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): here finite differences cancel lower _path-component_ degrees in the simple-cycle length, rather than packing degrees in fugacity.
- [Pascal boundary mixture](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): alternating binomial coefficients have a literal surviving boundary, here 3r physical sites.
- [Vertex-edge two-power read](https://github.com/eliottcassidy2000/math/commit/e2d10398e69300d1509c65f49fd9c49957bafb0e): physical support size drives variance scaling; independent wedge-pair blocks dominate only after filtering.
- [Peer's random relabeling ascent variance](https://github.com/eliottcassidy2000/each-problem/commit/8a981f9ffefdaaee67d188ba39f7acdeb3116ef4) similarly keeps edge-current energy separate from an unconditional distribution, but this model is independent uniform arcs, not random relabels of a fixed board.

The next question is to identify the first nontrivial surviving support on regular tournaments after conditioning the wedge sum to a constant. The present diagram limit applies to independent edges only. It is not a proof of Chan–Pak or a global cycle extremizer.
