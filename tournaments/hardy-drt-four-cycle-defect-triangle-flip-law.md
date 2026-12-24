# Exact fourth-cycle defect and DRT triangle reversal

Archive: [S39b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67678). The conference identity is a statement about all doubly regular tournaments (DRTs), not a uniqueness proof for Paley or a Hamilton extremum.

Let T be regular of order n=4k+3, m=(n-1)/2, skew adjacency S with entries ±1 off diagonal, and c_ij the number of common outneighbors of i,j. Common inneighbors also number c_ij by regularity. Then (S²)_ij=n−2−4c_ij for i≠j; S² has diagonal −(n−1). Row sums vanish. Therefore

tr(S⁴) = n²(n−1) + 32 Σ_{i<j}(c_ij−k)².

Indeed off-diagonal entries are 1−4(c_ij−k), with zero total linear deviation. The ordinary adjacency A=(J−I+S)/2 splits into the constant line (eigenvalue m) and its perpendicular. Its fourth trace is m⁴ + ((n−1)−6n(n−1)+tr(S⁴))/16. Every closed 4-walk is a directed 4-cycle rooted at one of its four vertices. Consequently

c₄(T) = n(n−1)(n−3)(n+1)/64 + (1/2) Σ_{i<j}(c_ij−k)².

The minimum possible fourth-cycle count is attained exactly by DRTs, when they exist. The baseline follows by substitution; equality does not characterize Hamilton counts or imply Paley isomorphism.

**Single triangle flip from a DRT.** Reverse the three arcs of any directed triangle R. Regularity is preserved. Pairs entirely inside or outside R retain their common-outneighbor count. For a fixed outside vertex v, the three cross-pair changes are the cyclic differences of its three binary adjacency bits towards R, up to sign. They vanish if all bits agree; otherwise their squared sum is 2. For each pair in R there are exactly 2k outside vertices whose two bits differ (there are 2k+1 opposite bits total, one is the third vertex of R). Hence summing over the three pairs gives 6k; each mixed outside vertex counted twice, so exactly 3k outside vertices are mixed. The new sum of squared codegree deviations is exactly 6k, and **c₄ increases by 3k**, independent of the DRT or chosen triangle. At Paley 7, all fourteen flips have squared sum 6, hence increase c₄ by 3.

For n=4k+1 the same expansion gives a lower bound by minimizing squared deviation about k−1/2. Equality requires every pair to have common outdegree k or k−1. The symmetric codegree defect has zero row sums, so this is a precisely named two-level constraint, not simply a spectral mean.

Archive bridges: S39b's caution over invalid skew connection sets; [five-site incidence coefficient](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) keeps site labels; [triangle-flip theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) shows why a fourth-trace scalar is not enough for Hamilton counts. Finite replay: all 14 directed triangles of Paley 7, exact integer squared sums. General proof above. No claim of an unrestricted extremal theorem beyond regular fourth-cycle minimization.
