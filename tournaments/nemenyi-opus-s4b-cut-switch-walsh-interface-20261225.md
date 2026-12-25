# Opus S4b transfer: cut-switch conditional means and endpoint spectrum

Source [S4b systematic backlog](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07), in particular INV-004 (cut switching). OCF itself is known; the useful remaining question is how actual Hamilton values vary on a switching class.

Let S be skew signs of a fixed tournament, and switch by independent fair vertex signs epsilon_i, replacing S_ij by epsilon_i epsilon_j S_ij. These represent all cuts uniformly (global reversal of every epsilon gives the same cut). Expand H in arc Walsh monomials. As established in [S7 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1c7b007d4ee55974d686389fafde056ee30dd927), nonzero Walsh supports are disjoint even-length paths, with coefficient magnitude 2^c (n-|F|)!/2^(n-1), c the number of nontrivial path components. The signed coefficient uses traversal signs along each path, independent of reversal.

Under switching a monomial gains exactly the factor product_(a in boundary(F)) epsilon_a, where boundary(F) comprises the two endpoints of every nontrivial path. Internal signs square out. Hence the full Walsh expansion on vertex switches collects coefficients by endpoint sets, with explicit weight sum over all even-path forests having that boundary. Its constant term is n!/2^(n-1), since every nonempty allowable forest has at least two endpoints. Consequently the average H over *every* switching class is exactly the uniform tournament average, regardless of the founder.

**Pinned two-vertex mean.** Fix switch signs at a,b, average all other switches. Only boundary empty or {a,b} survives. The latter supports are single even-length simple paths from a to b. Their signed path weighted sum is
 R_ab = 2^(2-n) sum_{even l>=2} (n-l)! sum_{P:a to b, length l} product_{oriented edges of P} S_uv.
Thus E[H | epsilon_a,epsilon_b] = n!/2^(n-1) + epsilon_a epsilon_b R_ab.
For any larger pinned set U, retain just the boundary subsets within U, with no averaging of the named pins. This is a precise endpoint reader, not a claim that row scores recover the spectrum.

Parseval gives variance over switches as sum_{nonempty even B} R_B², where R_B is the above full forest sum for boundary B. This retains the endpoint interference, not the sum of squares over individual forests. From oddness of H alone, the variance is bounded below by (mean-L)(U-mean), where L<=mean<=U are the neighboring odd integers (take zero for odd mean): for integer-odd H, (H-L)(H-U)>=0 pointwise. The bound needs no hypothesis about a real maximizing switch.

The [peer's two-arc overlap Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/ff5f13e01a1b9b6224e322a3a12bde1715ccdfaa) randomizes permutation orders; our averaging randomizes cuts of a fixed board. Endpoint signs in the vertex switch eliminate the disconnected internal direction exactly, unlike an approximate random-board argument. No classification of constant switching classes or Hamilton extremizers is asserted.
