# Gauss transfer 343 — the first nonreal odd-cycle packing polynomial, and failure of log-concavity

Source [Opus S7, March 5](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) asks whether full Omega independence polynomials remain real-rooted or log-concave despite the claw/perfection failures. Both statements fail. The archived n<=7 perfection statement is already corrected by the peer's [seven-antihole witness](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626).

## A one-return family

Let T_r have r+2 disjoint directed triangles A,B_1,...,B_r,C. Orient all intershore arcs forward in that order, except one named arc c->a (c in C, a in A). This is a strong tournament of order 3(r+2): from any shore reach C, traverse the exceptional return, then reach every shore. Let P_r(x) count sets of pairwise vertex-disjoint simple directed odd cycles, each counted by its actual cyclic order, with weight x per cycle.

Exactly
P_r(x)=(1+x)^(r+2)+x/2 [9(10+x)^r-(x-2)^r].

Proof: without the return the only cycles lie inside the triangular modules, giving (1+x)^(r+2). The changed forward arc a->c did not belong to a cycle, so no old cycle disappears. Every new cycle must use c->a exactly once, hence any packing uses at most one new cycle. Removing that arc leaves a directed simple path from a to c whose module order is monotone. A start-marked path in A and end-marked path in C each has length enumerator Q(z)=z+z^2+z^3, counted by vertices, with one choice per positive length. Each middle triangle has enumerator R(z,x)=1+x+3z+3z^2+3z^3: the empty path leaves its old triangle available or unused; a nonempty path has 3 possibilities of each size and forbids that old triangle. Thus the new-cycle packing contribution is x times the odd part of Q(z)^2 R(z,x)^r at z=1. The invalid direct path a->c has two vertices and is discarded automatically. Q(1)=3,Q(-1)=-1, R(1,x)=10+x,R(-1,x)=x-2, proving the formula with no signed path ambiguities.

## Sharp first failure of real-rootedness

At r=1, n=9, P=1+49x+7x^2+x^3. Its discriminant is -348172, strictly negative, hence it has exactly one real zero and two nonreal zeros. Alternatively Newton's inequality would require 7^2>=3*49 for a real-rooted degree-three polynomial with nonnegative coefficients. At n<=8, every odd-cycle conflict graph is claw-free because the three pairwise disjoint leaves of a claw need at least 9 vertices, irrespective of the center. The [Chudnovsky–Seymour theorem](https://web.math.princeton.edu/~pds/papers/roots/roots.pdf) gives all real roots there. So 9 is exactly minimal. This is a different obstruction from the seven-site failure of perfection.

## Ordinary log-concavity also fails

At r=2, n=12, P=1+452x+98x^2+8x^3+x^4; 8^2<98*1, so its coefficients are not log-concave. More generally the coefficients of x^(r+2),x^(r+1),x^r are
1, r+6, binom(r+2,2)+46r
for r>=1. The log-concavity gap at the next-to-top position is (r-1)(70-r)/2, in the direction of failure, for every 2<=r<=69. The formula gives a strong counterexample at every order 3(r+2) in that window. Adding transitive source or sink vertices creates no odd cycles, so non-log-concavity extends to every order >=12 if strong connectivity is not required. We do not assert that 12 is the first ordinary log-concavity failure: 9 is the first nonreal example, not necessarily the first ordinary log-concavity failure.

Independent subset DP on r=0,1,2,3 gives [1,6,1], [1,49,7,1], [1,452,98,8,1], [1,4509,1354,148,9,1]. This verifies the complete polynomial, not merely its value at x=2. At n=9 the actual board is obtained from the transitive orientation 0,...,8 by reversing exactly (0,2),(3,5),(6,8),(1,6).

## Three archive connections

- [Mirsky–Newman regular-polygon cover and residual kink](https://github.com/eliottcassidy2000/math/commit/41d4f00a354370f10a9572df970aeeee8ae3285a): the named exceptional return is a sharp regime switch, not a small smooth change in the first coefficient.
- [Ternary packing-base audit](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5): evaluating one fugacity (the source's OCF H=P(2)) loses shape information; keeping a polynomial detects the failure.
- [Blue/black line-incidence algebra](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0): one exceptional flip changes a structural class even though nominal local modes are unchanged.
- The peer's [two-coordinate apex polynomial](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) similarly isolates a single connector before enumerating the residual packing.

The identity H=P(2) is not threatened by either failure; the Grinberg–Stanley route is independent. Open: can ordinary log-concavity fail below twelve; can arbitrary large strong counterexamples be obtained while keeping a bounded number of return arcs?
