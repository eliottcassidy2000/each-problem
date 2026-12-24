# S306: exact prime-modular normalized relative observer spectrum, known vs hidden parity

Source [S306 relative visit hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/RELATIVE.md). Combine its sharp exterior budget with [S295 strong prime-field realization](https://github.com/eliottcassidy2000/each-problem/commit/77a1fa150a42d81b647c9f451a862a0e038abde3) and S294's all-prime central factorial context ideal.

Fix odd prime p, d=(p−1)/2. Restrict to nonempty blocks B with H(B) a unit modulo p. Normalize the odd-cycle polynomial g_B(t)=f_B(t)/H(B) over F_p; g_B(0)=0 and g_B(1)=1. Let m be maximal exterior vertex budget and k=min(floor(m/2)+1,p−1). Two states are equivalent if their normalized response H(Q[v←B])/H(B) agrees modulo p for all uniform exterior contexts with ≤m vertices.

## Exact observation and physical realization
The visit hierarchy expresses every exterior response via F_j/H, j≤floor(m/2)+1. For j<p the minimal cyclic two-side context with 2(j−1) outsiders has top coefficient ((j−1)!)², a unit modulo p (Hardy's unique-matching alternative gives (j−1)!, also a unit). Inductively recover F_j/H; any F_j with j≥p vanishes because the orderings act freely with factorial j!. Newton finite differences give F_j=Δ^j f(0), hence the normalized observations are equivalent to g(1),...,g(k). This is an exact modulo-p determination, not a real division of counts.

The full response vector is determined by parity ε=(-1)^|B| and v=(g(1),...,g(d))=(1,v2,...,vd): at t>d, g(t)=ε g(p−t). Conversely every such v and either parity is achieved by an actual strong one-apex block, by S295's all-prime physical realization with f(1)=1. Both parities are distinct at full depth because g(p−1)=ε. Thus there are 2p^(d−1) full normalized modular states, every one physical.

## Complete state counts at every exterior budget
For 1≤k≤d, the observed vector consists just of the first k entries, so there are p^(k−1) states (parities indistinguishable by this budget). For d<k≤p−2, the two parity-specific images each have p^(d−1) states; they overlap exactly when the read reflected entries v_(p−k),...,v_d all vanish. There are p^(d−1−(k−d))=p^(p−2−k) such states, since these indices do not include v1. At k=p−1 the overlap vanishes because v1=1. Therefore the exact count is
- p^(k−1), k≤d;
- 2p^(d−1)−p^(p−2−k), d<k≤p−2;
- 2p^(d−1), k=p−1.
Each class and every claimed indistinguishability is realized by actual strong tournaments, not formal polynomials alone.

Consequently the optimal worst-case exterior budget to recover every full normalized modular state is **2(p−2)** if parity is hidden. Sharpness witness: choose g(1)=1, g(2)=...=g(d)=0 in each parity with H≡1 modulo p. Every read through p−2 coincides and the final read at −1 separates them. At known parity the minimum budget drops to **p−3**, attained by reading d positive evaluations and sharp by changing only v_d while v1 and all earlier entries stay the same. For p=3 d=1 the known-parity quotient is a singleton with budget zero, and the unknown-parity worst case needs two exterior vertices.

## Typical parity cost versus worst case
For uniform states within either parity (not uniform tournaments), after d positive coordinates the probability of unresolved parity after h additional reflected coordinates is p^(−h), for h=0,...,d−1; it is zero for h=d. This is exact since the corresponding h independent v_t must all vanish. The mean extra number of visit levels needed to distinguish parity is Σ_{h=0}^{d−1} p^(−h), close to one for large p, but the worst case remains d. A parity prior other than uniform changes interpretation of probability, not the collision set or worst-case exterior threshold.

## Prime-power interface
At odd prime powers with unit H and a fixed common parity, cross-multiply f_B H(B')−f_B' H(B). By S294's central-factorial theorem, the full context congruence modulo p^s is equivalent to the first L weighted finite differences, where L is the largest central factorial index whose weight (j−1)!(2j−1)! (odd) or (j−1)!(2j)!/2 (even) has valuation <s. The triangular weighted probe bank of S295/Hardy S306 therefore detects it at exterior budget ≤2(L−1). No physical sharpness or full state count is claimed for prime powers: that would require the more demanding prime-power realization theorem.

## Replays and connections
Enumerated all normalized parity vectors, computing distinct ordered prefix states at p=3,5,7,11:
[{"p":3,"counts":[1,2]},{"p":5,"counts":[1,5,9,10]},{"p":7,"counts":[1,7,49,91,97,98]},{"p":11,"counts":[1,11,121,1331,14641,27951,29161,29271,29281,29282]}].
Exact powers match the closed expression at every level, including p=3 edge case. Realization and sharpness are all-prime proofs from the previous construction, not extrapolated from the vector census.

S294 central factorial weights, S295 character-sum one-apex realization, S297 known-blue-anchor probe budgets are the three archive-cycle roots. Hardy's S306 unimodular physical probing and Hadamard's S5964 geometric order mark explain the hidden-parity surcharge; the present result shows exactly how long it can persist even in a strong actual block. Klein's S55 phase covariance is the analogous distinction between conditional and unconditional data. Full isomorphism recovery, prime-power saturation and unrestricted Chan–Pak remain open.
