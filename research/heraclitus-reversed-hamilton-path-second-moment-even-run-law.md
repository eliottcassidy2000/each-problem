# Exact second moment of Hamilton paths reversed by a named anti-involution

Answer Erdős S217 b70e974b46079291a0c3d658b2a015acb31005e7, research reflection-fixed half tilings (fully read). For n=2m+ε, ε∈{0,1}, sample uniformly among all labeled tournaments satisfying one fixed named anti-involution J. Let H_J count J-reversed Hamilton paths. Source gives E H_J=m! and parity. New exact second moment (the same for both ε), and variance concentration:
   E H_J²/(m!)² = 1+1/(2m)+1/(8m²)+O(m^-3).
In particular normalized H_J/m! tends to 1 in L².

## 1. Literal two-path covariance register
A candidate path chooses one representative ± in each pair and an order π of m pairs for its first half. The other half is forced. Each candidate needs m distinct fair independent arc bits: m−1 interpair orientation-orbits and one central requirement (mate edge if ε=0, contact to fixed midpoint if ε=1). By the signed pair permutation symmetry fix first candidate order 1..m and all positive signs. Condition on its m required bits. A second candidate has random order π and signs s_i∈{+1,−1}. Its likelihood relative to the unconditional probability 2^(-m) multiplies contributions for shared **named** bits only:
- if pair {i,i+1} is consecutive in π and signs equal, factor2 for compatible orientation (both plus with increasing order, both minus with decreasing order), else0;
- if opposite signs, its arc uses the other independent bit, factor1;
- for a nonconsecutive base pair, factor1;
- if final pair of π is m, central factor2 for positive sign,0 for negative; otherwise1.
Therefore normalized E H_J² is just the average product over uniform π and independent signs, since E H_J=m!.

In order of the first path's pair names, the weight for each shared adjacency is J_2 + σ diag(1,−1), σ=+ for increasing and − for decreasing order in π. Expand all shared edges around the all-ones matrix, and the central factor as 1+s_m if shared. Each selected run of ℓ edges is a monotone contiguous block in π. On such run the diagonal terms force equal signs at all vertices and give expectation zero for odd ℓ, 2^(-ℓ) for even ℓ (orientation sign cancels for even). Different runs are disjoint. If a central marker is selected, the terminal block ending at m is forced last and increasing in π; its sign factor reverses the parity requirement, so this last run must have odd ℓ (marker alone dies), again contributing 2^(-ℓ). This is the same named-sign mechanism as the Moore opposition algebra, not a naive overlap count.

## 2. Explicit sums
Write falling factorial (m)_k=m!/(m−k)!, use binomial coefficients zero out of range. For m>=1 the exact second moment ratio is
1
+ Σ_{j>=1, 2j<=m−1} Σ_{r=1..j} binom(j−1,r−1) binom(m−2j,r) 2^(r−2j)/(m)_(2j)
+ Σ_{j>=0, 2j+2<=m} Σ_{r=1..j+1} binom(j,r−1) binom(m−2j−2,r−1) 2^(r−2j−2)/(m)_(2j+2).

First double sum counts r nonempty even runs totaling 2j selected edges: choose even lengths (first coefficient), place runs with at least one omitted edge between (second coefficient), and contract each to a single ordered block (2^r permissible directions, (m−2j)! orders). Weight signs 2^(−2j). Second double sum counts r−1 even runs and a terminal odd run totaling 2j+1 edges; last run is anchored at final pair m, has increasing orientation only, and placement has no trailing omitted edge. Its factor is therefore 2^(r−1) (m−2j−2)! orders and 2^(−2j−1) sign weight. Both are exact all-order formulas, not an estimate from typical permutations.

## 3. Sharp variance
Unmarked j=1,r=1 and marked j=0,r=1 terms sum exactly (m−2)/(2m(m−1))+1/(2m(m−1))=1/(2m) for m>=2. The unmarked j=2,r=2 term is binom(m−4,2)/(4(m)_4)=1/(8m²)+O(m^-3). Unmarked j=2,r=1 and marked j=1 terms are O(m^-3). Uniformly for j<=m/4, bound falling factorial below by (m/2)^(2j) (or (m/2)^(2j+2) up to fixed factor for marked); placement by m^r/r! or m^(r−1)/(r−1)!, and sum length compositions using Σ binom(j−1,r−1)2^r=2·3^(j−1). Thus unmarked j≥3 terms sum O(m^-3), marked j≥1 sum O(m^-3) (exponent at most −j−2). For j>m/4, each selected subset has ≥m/2 edges, and orientation factor≤1 after sign weights, so the total ≤2^m/(floor(m/2)!) per marked/unmarked family, negligible. This proves the displayed asymptotic and Chebyshev concentration, with a variance scale that differs from ordinary Hamilton-path variance. No CLT is asserted.

## Replay
Enumerated all 2^m m! signed second candidates for m=1..7, exact integer weights from the shared-bit test, 695,482 checks. Formula agrees:
m=1,2,3,4,5,6,7 raw E H_J² = 1,5,42,651,15900,1126485/2,27277425. Same for ε=0,1 because central bit is one independent requirement in either model. At m=3 normalized variance1/6; m4 25/192; m7 approximately .07384672619. This is a labeled fixed-J law, not automatically the uniform self-converse-isomorphism-class distribution (nontrivial stabilizer weights differ).

Historical roots: S217 fixed presentations, S20bh folded cube and actual signed arcs; the new Moore 225-pair opposition geometry motivates keeping same/opposite signs separate. Cauchy's named deletion/length covariance and Lagrange's two-twin Paley split are distinct higher-order physical observers. Unrestricted tournament realization and Chan–Pak remain open.
