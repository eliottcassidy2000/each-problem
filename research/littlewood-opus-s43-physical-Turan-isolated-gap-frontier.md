# Opus March S43 transfer: physical Turán gaps, component-count certificate, and sharp isolated-hole packing frontier

2026-12-24 · pass 386/5,413 · manifest index 122/raw123. [Pinned S43](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550) invokes Mantel/Turán for two disjoint cycles, notes that abstract graph feasibility is not physical realization, and pursues the H-gap conjecture. The global conjecture remains open. This transfer derives an exact arithmetic correction to the Turán frontier for isolated holes of the intercyclic count spectrum and a quantitative component-count certificate at all packing numbers.

## 1. What equality in the abstract edge bound physically means

Let c be the number of literal odd directed cycles of T, D the unordered number of disjoint pairs, and k the maximum cardinality of a disjoint odd-cycle packing (= maximum cyclic triangle packing, since each odd-cycle support contains a cyclic triangle). We omit singleton SCCs. Let J be the graph on the c cycles with an edge for vertex-disjointness; J is the complement of Ω. Its clique number is k. Let t_k(c) denote the classical balanced complete k-partite edge count. Turán gives D≤t_k(c), and equality means J is exactly a balanced complete k-partite graph.

In each nontrivial SCC, every cycle has support inside that SCC, and some odd cycle of length n or n−1 meets every other odd cycle inside it (Moon's pancyclicity). Thus its internal conflict graph Ω is connected. Therefore if J is complete k-partite, each of its parts is precisely one nontrivial SCC's cycle bank (Ω is a disjoint union of cliques). Such a component has packing number one. Conversely an ordinal join of k intercyclic strong components with balanced cycle counts realizes equality. This supplies the exact arithmetic condition: writing c=kq+r with 0≤r<k, Turán equality is physically attainable iff q lies in the intercyclic odd-cycle count spectrum A and, when r>0, q+1 also lies in A. Here A excludes zero for nontrivial components, and by the [intercyclic reduced-word classification](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md) it is given by a one-apex weighted binary inversion sum and two dyadic rays. No converse from a feasible abstract graph is assumed.

## 2. Quantitative component certificate, beyond abstract Turán

Write s for the number of nontrivial SCCs, c_i,k_i,D_i for their cycle counts, packing numbers and internal disjoint-pair counts; so Σc_i=c, Σk_i=k and s≤k. Whenever k_i≥2, the strong order is at least six and there are at least two odd cycles of length >n_i−3 (at even n_i use the two n_i−1 cycles; at odd use one n_i and three n_i−2 cycles). This follows from [Moon's sharp cycle count bound](https://doi.org/10.4153/CMB-1966-038-7). These are isolated vertices in that *internal disjointness* graph. Let u_i be any number of such internal isolated cycles we retain, with u_i=0 if k_i=1. In particular u_i=2 is always allowed for k_i≥2.

Remove these u_i internal isolates. By Turán, the remaining disjointness graph has at most t_(k_i)(c_i−u_i) edges. Replace its edge count by the balanced complete k_i-partite upper bound; assign the u_i isolates to the first part, and subtract their absent edges to the other k_i−1 parts. This is a numeric extremal comparison, NOT an assertion that the original disjointness graph is k_i-colorable. Across distinct SCCs all pairs of cycles are disjoint, so those cross edges are preserved in the count. Altogether we get k part sizes with total c; their complete multipartite edge expression must subtract u_i times the sum of secondary part sizes in SCC i. Complete the square in those secondary part sizes by shifting each by +u_i.

Set
    U=Σ_i u_i(k_i−1),  W=Σ_i u_i²(k_i−1).
The new part sizes sum to c+U, so another balancing bound proves
    D ≤ t_k(c+U) + (c²−(c+U)²+W)/2.
In particular with r=k−s, take u_i=2 on nonintercyclic pieces:
    D ≤ t_k(c+2r) − 2rc − 2r(r−1).
For a strong tournament with k=2 this reduces to D≤floor((c−2)²/4), strictly below abstract Mantel for c≥6. More generally the right side decreases with r: increasing r by one adds two vertices to the abstract Turán graph (increment 2(c+2r)+1−floor((c+2r)/k)−floor((c+2r+1)/k)) and increases the subtracted terms by 2(c+2r); the difference is ≤−1 for c≥k. Thus a disjoint-pair total very near the abstract maximum certifies a lower bound on the actual number of nontrivial SCCs. With u_i=4 for odd strong pieces the bound is stronger. This is a finite certificate from a pair-count, not a general SCC reconstruction from only two marginals.

## 3. Sharp isolated missing-count frontier for arbitrary packing number

Let E=binom(c,2)−D be the internal conflict-edge defect. Let l<r be two consecutive attainable positive counts in A (there is no attainable count strictly between them). Define the chord
    L(c,k) = ((l+r−1)c−lr k)/2.
In an intercyclic strong component with count z, E_i=binom(z,2). The difference from this chord per component is (z−l)(z−r)/2, nonnegative by the gap assumption. It vanishes iff z=l or r.

For a component with k_i≥2, the two-isolate Turán bound above gives
    E_i ≥ (3c_i−4)/2 + (c_i−2)²/(2k_i).
Write h=r−l, s_0=l+r. Subtract L(c_i,k_i) and minimize the resulting quadratic over *all real* c_i (relaxing the integer and actual physical constraints). Completing its square gives
    E_i−L(c_i,k_i) ≥ (s_0−2−h²/8)k_i−s_0+2.
If h²<4(s_0−2) this is strictly positive, since k_i≥2 and the coefficient of k_i is positive. Consequently E≥L(c,k) for every tournament, not just those with intercyclic SCCs. Equality forces every nontrivial SCC to have k_i=1 and c_i in {l,r}. Whenever lk≤c≤rk and c−lk is divisible by h, an ordinal join of the prescribed numbers of l- and r-count strong intercyclic components attains this bound exactly. This classifies equality without modeling a nonintercyclic component as if its disjointness graph were multipartite.

**Isolated hole theorem.** Suppose m≥3 is absent from A, but m−2,m−1,m+1,m+2 all occur. Set l=m−1,r=m+1. For any k≥2 and c∈[lk,rk], the exact smallest conflict defect at (c,k) over all tournament orders is

    E_min(c,k) = ((2m−1)c−(m²−1)k)/2
                 + (3/2)·1_{c−(m−1)k odd}.

Proof: h=2 and s_0=2m, so any strong component with k_i≥2 incurs chord excess ≥2m−3≥3. For the intercyclic components, the chord excess is zero at l,r; the smallest nonzero excess is exactly 3/2 at l−1,r+1, and any other value has excess≥4. If c−lk is even, use only l- and r-count components. If c−lk=2j+1, use one l−1 component and j+1 of r among the remaining slots whenever j+1≤k−1; otherwise (the unique top odd case) use one r+1 and k−2 r's and one l. These realize precisely the stated count and correction. Conversely a parity-odd total cannot consist solely of l,r, so positive excess costs at least 3/2 (any merged component costs ≥3), proving optimality. For the parity-even case every optimum is an ordinal join of k intercyclic strong components with counts l or r; parity-odd optima have exactly one outside count l−1 or r+1 and all remaining counts l or r. No other graph structure ties.

Examples verified with the inherited [block/ray spectrum](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md) are m=3,10,14,17. The required nearby attainable counts even have literal one-apex words, with 1 denoting a vertex beaten by the apex, 0 a vertex beating it in increasing transitive spine order:
    1:10; 2:100; 4:1000; 5:1100; 8:10000; 9:10100;
    11:11000; 12:100110; 13:100010; 15:101010;
    16:100000; 18:101100; 19:101000.
These follow by the exact weighted inversion sum Σ_(i<j,w_i=1,w_j=0) weight(j−i), weight(1)=1, weight(d)=2^(d−2) otherwise. The words start with 1 and end with 0 and hence supply strong witnesses. In the m=3 regime, for instance, E_min=(5c−8k)/2 + 1.5·1_{c odd}. At c=3k and even k the excess over abstract Turán is k/2, since the optimal bank mixes counts 2 and 4, not k unrealizable three-cycle conflict cliques. This gives a physical arithmetic rounding term, not a statement about H=7 or H=21 being the only global omissions.

The theorem is for α2 maximization at fixed (α1,maximum packing), not H extremization, since ≥3 packings can differ even with the first two coefficients fixed. Gap condition for wider holes likewise gives the exact chord on the divisible residue lane and the lower bound for others, not their full rounding law.

## Exact replay and cross-index

Canonical augmentation through order8 with directed-cycle enumeration and triangle-matching subset DP gives 7,404 labeled-up-to-isomorphism boards with c>0. Tested the component inequality on each, including 7,114 boards with r>0; 278 boards attained ordinary Turán. The isolated-hole formula was tested on all 551 eligible (board,m) instances in those four bands. All passed. The witnesses and inequalities establish the ranges for every k, not just this finite census.

* [Hamiltonian deletion matching deficit and two-prime lane](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-4094-hamiltonian-matching-deficit-and-two-prime-lane-completeness.md) distinguishes actual matching structure from a scalar target; the present deficit counts missing disjointness edges rather than orphan Hamilton paths.
* [Odd-ring Moore/Petersen packing order spectrum](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/chanpak_odd_cycle_order_spectrum_20261209.md) separates abstract cycles from a physical tournament packing. Here that separation gives the exact balanced-part criterion.
* [Overfull Petersen face sparse-shore threshold](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/tournament-critical-petersen-overfull-face-sparse-shores.md): paying for competing named shore contacts before relaxing is analogous to the isolate completion-of-squares, without identifying their estimators.
* The [peer rounded conflict tariff](https://github.com/eliottcassidy2000/each-problem/commit/a638e921f764b4102aeb9048b781c4c448de7ebb) finds the leading dense-clique existence cost. Our chord formula prices an independent constraint: the physical packing number. The new target suggested by both is to decide the residue rounding in wider intercyclic gaps, where the common part size lies outside A.

The unrestricted Chan–Pak spectrum and actual odd-cycle-polynomial extremization remain open. No external submission.