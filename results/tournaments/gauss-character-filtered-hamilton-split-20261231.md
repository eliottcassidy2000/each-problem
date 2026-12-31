# Character-filtered split identity: beyond the odd/even spectator

2026-12-31. Extends Hadamard and Euler's marked two-way Hamilton split (Slack thread 1798754955.189689). Exact finite algebra, no P5 assumption.

Let T be a tournament on V, H(S) the Hamilton path count on the induced subtournament, H(empty)=1. Work over C in commuting variables x_v^2=0. Define F(x)=sum_{S subset V} H(S)x_S. The determinant lemma (with adjacency A and D=diag(x)) gives
F=det(I+D)det(I+AD)/det(I-AD).
Thus log F=sum_v x_v+2 sum_{directed simple odd cycles C} x_{V(C)}, cycles counted up to cyclic rotation. Indeed every closed walk with a repeated vertex vanishes in the trace-log, and the factor 1/length cancels cyclic rotations.

## Theorem (simultaneous finite abelian mark filter)

Let G be any finite abelian group of size q, and give each site a mark g_v in G. Consider q ordered split pieces (S_chi) indexed by the characters chi of G, partitioning V, with empty pieces permitted. The complex weighted sum

L(T,g)=sum_{(S_chi)} product_chi [H(S_chi) product_{v in S_chi} chi(g_v)]

is a nonnegative integer. More precisely it is the sum over covers of V by the following objects:
- singleton v with g_v=0, weight q;
- directed simple odd cycle C with sum_{v in C}g_v=0, weight 2q.
Multiply weights within each cover; sum over named, vertex-disjoint covers, including actual cyclic orientations.

Proof: L is the full-support coefficient of product_chi F((chi(g_v)x_v)_v). Logs add, and character orthogonality sum_chi chi(g)=q if g=0 and zero otherwise deletes precisely the nonzero-charge monomials. Exponentiating leaves precisely disjoint covers (the ordering factor cancels the factorial). This proves nonnegativity, zero iff no marked cover, and integrality despite the roots of unity.

Consequences:
1. If sum_v g_v !=0 then L=0. The converse need not hold.
2. For all tournaments on fixed marked vertices, L vanishes identically iff the list of marks admits no partition into zero-sum blocks of odd positive sizes. Necessity follows from the theorem; sufficiency of a feasible partition for nonvanishing in at least one tournament follows by putting a directed cycle on each block of size >=3, choosing all other arcs arbitrarily. Singletons require zero marks.
3. For a constant mark of exact order d>1, nonzero covers consist only of odd cycles of lengths divisible by d. For d even, L=0 on every nonempty tournament; for d odd, a positive cover exists in some tournament exactly when d divides n and n>=d (construct a disjoint union of d-cycles with arbitrary arcs between). For d=3, at n=6 the register is (2q)^2 times the number of disjoint triangle pairs; at n=9 it includes both triangle triples and directed 9-cycles. The latter cannot be inferred from a triangle factor: order 9 with forward arcs in the order 1,...,9 except 9->1 has a spanning odd cycle but every directed triangle uses the same 9->1 arc. Thus there are no disjoint triangle triples.
4. **Strict joint-versus-individual obstruction at six sites.** Use G=F_2^2, nonzero marks a,b,c=a+b, twice each in the order (a,a,b,b,c,c). All arcs are in descending order 5,...,0 except 0->5. Every cycle uses the unique return edge, so a joint cover is impossible: all singleton marks are nonzero, and a single odd cycle cannot cover an even number of sites. Yet every nonzero scalar character has a positive split coefficient. Delete an interior vertex bearing its unique nonzero mark in the character kernel (at least one interior copy of each of a,b,c exists). The remaining five vertices include 0 and 5, have a directed Hamilton cycle, and have zero total character (four negative marks). The deleted vertex is a permitted singleton. In fact these are actual positive scalar covers. Thus even every scalar sign test succeeding cannot certify a simultaneous charge cover.
5. Modulo q-adic divisibility, each cover with b blocks contributes q^b 2^(# cycles). Thus at order n=d with constant odd-order d, L=2q times the number of directed Hamilton cycles, exactly. This is a coefficient-isolation operator, not an independence or existence theorem for actual primes.

The earlier all-negative two-way virtual spectator follows from G=C2, every mark 1. The root-of-unity generalization provides a finite abelian 'charge' register comparable to binary observation-kernel constraints and to the prior named odd-cycle deck. In particular the 2-to-3 transition is algebraic: order-two charge annihilates every odd cycle, order-three charge retains the first directed triangles. No Collatz or Chan–Pak resolution follows from this alone.
