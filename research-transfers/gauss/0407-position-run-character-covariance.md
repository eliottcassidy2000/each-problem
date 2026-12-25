# Transfer 407 — Exact position-run character rank and variance

Source [Opus S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b), asks why the master polynomial is independent of which positions are free. The literal uncollapsed position statistic is *not* universal by the number of selected positions alone. The precise equivalence is the multiset of run lengths, and its character space has a closed rank and covariance on physical tournaments.

For a tournament use skew sign S_ij=+1 for i->j and -1 otherwise. For a subset J of the n-1 consecutive-edge positions define
  X_J(T)=sum over all permutations pi of prod_{j in J} S_(pi_j,pi_(j+1)).
This is the signed coefficient in the multivariate weighted position polynomial (if arc signs are normalized by 1/2, multiply by 2^(-|J|)).

## Exact position character
Let k=|J|, with r nonempty consecutive runs of lengths ell_1,...,ell_r (length in selected edges), and let m_l count runs of length l. Their induced forest on position sites contains v=k+r nonisolated sites and n-v isolates.

If any ell is odd, reverse just that selected run's vertex order while leaving every other position fixed. The signs inside it multiply by (-1)^ell=-1; all other selected signs are unchanged, so X_J=0 identically. This is not reversal of the whole permutation.

If every ell is even, group permutations by the actual unordered labeled path forest F they instantiate on tournament vertices. Each forest has the same multiset of run lengths. For every F the number of preimages is
  c_lambda=2^r (n-k-r)! prod_l m_l!,
since each physical run can be traversed in either direction, equal-length runs permute among their positions, and isolated vertices fill remaining positions arbitrarily. Traversal sign does not depend on reversing any even run. Thus
  X_J=c_lambda sum_{F of shape lambda} epsilon(F) prod_{e in F} S_e,
where signs epsilon(F) are obtained from a canonical orientation of each undirected arc in the forest. This proves literal universality precisely for the run multiset (and all odd-run patterns are zero). For example selecting two adjacent edges of a transitive 4-board gives -8; selecting two separated edges gives zero. The source's stronger count-only interpretation is false.

## Exact rank and distribution on all tournaments
Uniform labeled random tournaments give independent fair arc signs. Each distinct physical forest is a distinct Walsh monomial, so its square is 1 and distinct monomials are orthogonal. Different even-run multisets have disjoint nonempty monomial supports, and each is nonzero. Hence the exact rank at selected degree k=2m is
  #{partitions of m into at most n-2m positive parts},
with rank zero at odd k; degree 0 contributes the constant. These are ranks as functions on actual labeled tournaments, not merely symbolic type counts.

The number of physical forests is n!/[2^r (n-k-r)! prod m_l!], so for k>0
  E X_J=0,
  Var X_J=n! 2^r (n-k-r)! prod m_l!,
and covariance of X_J,X_K is that same variance if their even run multisets match, and zero otherwise. This is an exact block covariance, not an asymptotic Gaussian assertion.

The number of position patterns realizing the multiset lambda is
  binom(n-k,r) r!/prod m_l!,
by placing r ordered runs with intervening gaps. Thus for the unmarked signed shell Y_k=sum_{|J|=k}X_J its variance is exactly the sum
  Var Y_k = n! (n-k)!^2 sum_{lambda even, sum ell=k, k+r<=n} 2^r/[(n-k-r)! prod m_l!].
This supplies the missing position combinatorics behind the background shell; the F_j master only emerges after summing the entire bank and using the tournament cycle-pack transform.

For transitive T the explicit X_J/n! also factors by runs: conditional on the allocation of vertex sets to the distinct run intervals, their relative orders are independent uniform permutations. The factor for length ell is T_(ell+1)/(ell+1)! for ell even, zero for ell odd, by the signed Eulerian evaluation. Therefore separated runs and adjacent runs have different weights despite the same total selected degree.

Archive lenses: [Chebyshev alternation set](https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc), [finite Q1-Q3 blindness versus Q4](https://github.com/eliottcassidy2000/math/commit/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f), [break-process energy note](https://github.com/eliottcassidy2000/math/commit/bd3d32cc3177e2799a1a32e5c30fc395e756eac9). They retain literal selected positions rather than a scalar count, distinguish low-order equivalent reads from full shape, and separate variance contributions of disjoint run blocks. Peer [Neményi's all-arc Eulerian weight law](https://github.com/eliottcassidy2000/each-problem/commit/08fdf9c774d60ac23c2dd79809102ad5857be344) uses a separate randomization; the present covariance is exact over labeled fair tournaments for every position pattern. No positive-weight extremizer or CLT follows solely from orthogonality.
