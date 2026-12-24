# Transfer 331 — the triangle-packing real-root conjecture fails at the first possible order

Source [Opus March 5 S11](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539), which reports 0/95 observed nonreal-root cases for the triangle-only independence polynomial through orders 9–15. The sample does not cover the sparse-return structures. Here is a sharp counterexample at order nine, and strong examples at every order n>=9.

## Construction
Take three disjoint directed triangles A=(0,1,2), B=(3,4,5), C=(6,7,8) with internal directions 0->1->2->0, 3->5->4->3, 6->8->7->6. Orient all arcs A->B->C and A->C, then reverse exactly (0,6), giving 6->0. The following rows read columns 0..8:
```
010111011
001111111
100111111
000001111
000100111
000010111
100000001
000000100
000000010
```
The tournament is strong because each shore is strong and the quotient has a return from C to A. Its 8 triangles (as unordered supports, each has one directed cycle) are 012,016,036,046,056,067,345,678. The only 5 disjoint pairs are (012,345),(012,678),(016,345),(067,345),(345,678). The only disjoint triple is (012,345,678). Consequently P_1(x)=1+8x+5x²+x³; its cubic discriminant is -255. Hence it has two nonreal roots. This is order-minimal: through eight vertices the triangle-disjointness graph has no triangles, so its edges satisfy Mantel, as in [transfer 330](https://github.com/eliottcassidy2000/each-problem/commit/62266dc1a0e3921947f314bd2e6714fb3ae35f08); the packing polynomial is at most quadratic with nonnegative discriminant.

## Strong family at every larger order

Replace vertex 2 with a transitive block of t>=1 vertices. This preserves strong connectivity (any vertex can walk out of its block and back through the coarse strongly connected board). The first base triangle now has t possible lifts, but no additional triangle involving two clone vertices can exist (they have identical external incidences and internal transitive arcs). None of the five return triangles involves 2, so each remains unchanged. They all meet 0 and 6, hence are mutually exclusive and incompatible with first and last base triangles. Three meet a vertex in the middle base triangle while two avoid it. Thus the exact triangle-packing independence polynomial is
P_t(x)=(1+tx)(1+x)^2+5x+2x²
      =1+(t+7)x+(2t+3)x²+t x³.

It has exactly one real root for every integer t>=1, not merely for a finite verification range. Set y=-x. Then
P_t(-y)=(1-ty)(1-y)^2-y(5-2y).
For 0<y<1/t, the first term is strictly decreasing and the subtracted term strictly increasing, and endpoint signs are positive and negative. So there is exactly one zero there. For 1/t<=y<=5/2 the expression is strictly negative (including the endpoints). For y>5/2, use t>=1 to bound P_t(-y)<=P_1(-y)=1-8y+5y²-y³. The negative of this last expression is y(y-5/2)^2+7y/4-1>0. Finally P_t(x)>0 for x>=0. Hence the remaining pair is genuinely nonreal at every size t+8. The two conjugate roots converge to -1 with leading imaginary displacements ±i sqrt(3/t): dividing P_t(-1+z/sqrt(t)) by one and taking t→infinity gives -z²-3, whose roots are simple. The real root is in (-1/t,0). No claim about arbitrary full odd-cycle polynomials is needed.

This family differs from the earlier all-odd-cycle [log-concavity failure](https://github.com/eliottcassidy2000/each-problem/commit/33028eee54c73cc6ce62fa554321b299e53e1c04) in both polynomial and onset. The nonreal pair already appears at n=9, even with cubic degree and strong connectivity. Initial candidate found by 15,000 biased random trials at order nine, then a larger sample at order ten; the order-ten hit had a sink and its nine-vertex deletion supplied the construction. Exact incidence list and algebra above replace any dependence on sampling.

## Archive synthesis
The [single-return isolation](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) motivates the return seam; [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) suggests changing order without changing the obstructing contacts; [three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) distinguishes literal physical overlaps from aggregate counts. A peer's [strong padding operator](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b) changes cycle pack counts by an exact formula, complementary to the transitive clone here. The source's Paley asymptotic constant has been resolved separately in the peer's [apex normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6); it is not the maximum constant. This transfer addresses the triangle-only real-root conjecture and its exact onset, not a new Hamiltonian-extremal theorem.
