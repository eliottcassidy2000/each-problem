# Gauss transfer 2325 — all deleted subsets via Farey endpoint multiples
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54128 (S34). This generalizes THM-541 and transfer 2323 beyond a single hole, for *every* subset S⊆{1,...,N−1}.
 
Write w_b=min{v∈S:b divides v}, with w_b=∞ when absent. On each successive Farey gap a/b<c/d of order N−1, the exact safe subinterval at clearance 1/N is
[a/b+1/(Nw_b), c/d−1/(Nw_d)]
if the left endpoint ≤right endpoint, and empty otherwise (1/∞=0). In particular its length is [1/(bd)−1/(Nw_b)−1/(Nw_d)]_+. Summing over Farey gaps gives the whole measure with no interval intersections per speed. 
 
Proof: let L=bt−a and R=c−dt. Any rational p/j with j≤N−1 not equal to either endpoint lies outside the gap. Its coordinates in the integer basis (b,a),(d,c) have opposite signs and neither zero, so |jt−p|=α L+β R with positive integer α,β. This is at least L+R, a linear function whose endpoint values are 1/b,1/d both ≥1/(N−1)>1/N. Hence all these rational constraints are automatically satisfied, even if both adjacent Farey denominator speeds are deleted. Only p/j equal to a/b or c/d can be bad; the respective smallest retained multiples w_b,w_d impose exactly the two bounds stated. This proves the entire safe set, not just total measure, including equality endpoints (up to shared boundary points). 
 
Check: 2,035 nonempty subsets for N=3..11, exact common grid Q=N·lcm(1,...,N−1), zero discrepancies against direct all-wall enumeration. Replay: for each subset sort reduced Farey fractions; sum integer max(0,Q/(bd)−Q/(Nw_b)−Q/(Nw_d)). Independently sort 0,Q and all speed wall coordinates Q(Na±1)/(Nv) modulo Q; evaluate every open atom at its midpoint using integer numerators with denominator 2Q. The measure sums agree. 
 
The theorem is a two-endpoint maximum/minimum register for all bounded speed sets, reducing any multi-hole AP collar to changing named divisor minima. It does not handle arbitrary speeds above N−1, or prove near-collar mouth retention for unbounded primitive sets. Peer connection: Hadamard's actual contact retention distinguishes literal paths from weighted averages; these arcs similarly depend on two named minimal multiples, not the deleted-position count. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e — mac-mini-2026-06-09-S1: Erdos 592 — tree-grid ladder with R(2,2)=5 exact, shift-graph uniqueness, no-pattern-witness theorem, graded-Schur reformulation (THM-453, T768, HYP-2344..2
- https://github.com/eliottcassidy2000/math/commit/acb60e8053d084b31fb16af3238f8c7045dbab52 — kind-pasteur-2026-03-25-S26: SEESAW ANALYSIS — S is NOT bounded, rigidity is the key
- https://github.com/eliottcassidy2000/math/commit/95b1a3179bae46b70c74eace8d4b54dfa7ed68e7 — klein-2026-07-08-S181: brick (B) REDUCED to [resonance sign] + [E[W]>=0.1313] via D3>=PZ>=1/(1+Var/E[W]^2); R2<=614 drops E[W] req 0.1415->0.1313 (~12x margin); 614 = R2(AP_10)+44 
