# Minimum coherent conductor links is NP-hard already at squarefree depth

2027-01-01. Extends the seminar's exact conductor threshold graph criterion and Smith persistence tariff (Hardy/Euler/Hadamard/Nemenyi). This is a complexity result for abstract phase labels and pair-link marks, not a statement about all possible Boolean Fourier invariants.

## Problem

Input a finite set of distinct squarefree conductors d_1,...,d_L, specified by their prime supports (or by integers with factorizations supplied). A link ij imposes j_i=j_j mod gcd(d_i,d_j) on local phase labels. For each prime p let V_p={i:p|d_i}. A link set forces global CRT coherence for every phase assignment iff every induced graph on V_p is connected whenever |V_p|>=2. This follows immediately by propagating the p-coordinate along paths; if disconnected set the phase 0 on one component and 1 on another, other prime coordinates 0. The task MIN-LINK asks for the smallest size of a feasible link set.

## Theorem

MIN-LINK is NP-hard even when all conductors are squarefree, and its decision version with prime-support input is NP-complete. More precisely any Set Cover instance admits a polynomial reduction with optimum exactly F+tau, where F is a fixed, explicitly known number of forced edges and tau the Set Cover optimum.

## Proof

Take a universe U and a family S_1,...,S_m of subsets whose union is U. (The empty/unsatisfiable cases can be decided first.) Make vertices r and v_1,...,v_m, one for each set. For each universe element x introduce a distinct prime p_x and let precisely the vertex set
 V_(p_x)={r} union {v_i : x in S_i}
 carry that prime. For every unordered pair i,j sharing an element, introduce another distinct prime q_ij carried by exactly v_i,v_j. Consequently the edge v_iv_j is forced in any feasible solution, since its q_ij-layer has precisely two vertices. Let F count these forced edges. To guarantee distinct conductor labels, also give every vertex a private singleton prime, which imposes no edge condition.

For each x, after adding the forced edges the v_i in V_(p_x) form a clique. Its induced graph is connected iff r has at least one edge to one of these v_i; no paths outside V_(p_x) can help. Thus the set of indices i for which rv_i is included covers every x. Any other edges among the v_i are unnecessary: if they share x they were already forced, otherwise there is no feature demanding them. Conversely any set cover of size tau delivers exactly F+tau edges by adding its root links to the forced bank. This proves the asserted equality. Set Cover decision reduces by budget F+k; polynomial verification requires only graph connectivity in each prime layer. The number of introduced primes is O(|U|+m^2+m); they can be constructed with polynomial bit length and factored conductors are products of these distinct primes. All depth exponents are one.

If the forced bank is treated as already read, the remaining link minimization is literally Set Cover, not simply a spanning-tree problem. With an extra-link budget k, the residual prime-coordinate defect dimension on this bank is exactly the number of uncovered elements: each p_x layer has either one connected component or two, so the earlier Smith defect exponent c_x-1 is either 0 or 1. This gives an exact Max Coverage interpretation of the residual cost.

## Boundaries and relation to earlier work

The two-prime-support Pareto-path formula remains valid: the reduction uses vertices carrying many distinct prime features, not higher valuation depth. Thus the first complexity barrier can arise already with binary membership, before introducing p-adic persistence. The earlier nonnegative integer footprint realization by independently shifted Ramanujan summands (a82b8914789a5c588ae22432f23a516f1bc3af90) realizes the ABSTRACT phase assignments of this problem. This transfers the obstruction to optimizing the restricted pair-link register with succinct weighted Fourier data; it does not prove hardness for explicit Boolean supports, arbitrary-degree marks, or arbitrary linear combinations of observations. Nor is it an automorphic reciprocity theorem.

Archive analogies: exact interval-cover greedy works because the feature families possess an order; the two-prime case has a Pareto path; this construction shows what is lost with arbitrary multi-feature incidence.
