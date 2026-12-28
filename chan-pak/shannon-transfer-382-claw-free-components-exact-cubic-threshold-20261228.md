# S19: exact claw-free components and integer cubic real-root threshold

Source [opus S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2), following [S18 transfer](https://github.com/eliottcassidy2000/each-problem/commit/5675e90dfd8b469122476e43912a3b6827cc100b). The archive's example has 84 claws with one named leaf triple. Its numerical rarity is not a general characterization; here are two exact results that avoid that extrapolation.

## 1. Claw-free odd-cycle conflict graph iff every strong component has triangle packing number <=2

Define Omega(T) with a vertex for each directed simple odd cycle and an edge for intersecting vertex supports. Any claw's center and leaves all belong to one strong component (cycles lie inside a strong component). The three leaves are vertex disjoint, and each contains a directed triangle on its support since a tournament with a directed cycle is nontransitive. So a claw implies three disjoint directed triangles in that strong component.

Conversely, given three disjoint directed triangles in a strong component U, use the classical tournament pancyclicity theorem (every strong tournament has a directed cycle of every length 3,...,|U|). Choose the largest odd length, |U| for odd order, |U|−1 for even. It omits at most one vertex of U, and hence intersects each of the three triangles. Its length is >=9 (or, for |U|=9, exactly 9), so it differs from all of them. Together these four named cycles induce a claw.

This completely answers S19's all-order claw-free question. It does not characterize all tournaments whose polynomial has real roots: a claw is a necessary obstruction to one proof mechanism, not a sufficient obstruction to real-rootedness. For claw-free boards, the usual real-rootedness also follows from the elementary quadratic discriminant in each strong component: the maximum disjoint odd-cycle packing number equals the maximum disjoint triangle packing number, and a triangle-free compatibility graph has at most a1²/4 edges. Multiply the component polynomials. No independence polynomial graph theorem beyond this count is needed for that direction.

## 2. The exact integer boundary for the one-clique, unique triple architecture

Suppose the full odd-cycle bank has a unique maximum packing of size three, with named leaves C1,C2,C3. Suppose further that every remaining cycle belongs to a single conflict clique (for example, all run through a named hub). Every remaining cycle meets at least two leaves: if it met none, the maximum degree would exceed three; if it met one, it could replace that leaf in the maximum triple, contradicting uniqueness. Let N count cycles meeting precisely two leaves and M count cycles meeting all three. In this architecture the full polynomial is exactly
    P(z)=(1+z)^3+N z(1+z)+M z.
In particular the claw count is exactly M because the only independent triple consists of the three leaves. At z=2, H=27+6N+2M. For a triangle-only conflict graph the same statement holds for its own packing polynomial, but evaluation need not be H.

**Theorem.** For nonnegative integer N,M, all roots of this cubic are real iff M=0, or N>=1 and
    M <= floor((N+1)^2/4)−1.
This is a literal quadratic budget for induced claws in this architecture. It is not a classification of all realizable (N,M) pairs by tournaments.

Proof: M=0 factors as (1+z)((1+z)^2+Nz), with real roots for N>=0. When M>0, exactly one real root is in (-1,0): write s=1+z in (0,1); the equation becomes M=s^3/(1−s)−Ns, a strictly convex function starting at zero, then increasing to infinity after any initial decreasing stretch. Its second derivative is positive for s>0, as is evident from the positive series s^3+s^4+... . No root can be nonnegative (all coefficients positive). There is no root at -1 for M>0. The other two are real precisely if on z<-1, with x=−z−1>0, the equation
    M=Nx−x^3/(x+1)=g(x)
has two roots counting multiplicity. For N=0 none exist. For N>=1, g is strictly concave on x>0 (second derivative −2+2/(x+1)^3<0), begins at zero with positive slope, and tends to minus infinity. Thus the threshold is the maximum of g.

Now g(x)=(N+1)x−x²−1+1/(x+1). Put S=(N+1)^2/4−1. Evaluating at x=(N+1)/2 gives max g>S, while completing the square gives max g<S+1. If N is odd then S is integer, so floor(max g)=S. If N is even and positive, N>=2. The maximizer has x>1/3 because g'(1/3)=N−11/48>0. Hence max g<S+3/4; S has fractional part 1/4, so floor(max g)=floor S as well. This proves the integer criterion.

The archived example has N=7,M=84 for the full graph (all remaining cycles contain vertex 3, part of the named third leaf). The threshold is 15, not 84. The triangle-only example has N=3,M=6; the threshold is 3. A directed three-cycle ordinal chain with a single last-to-first return edge has N=2,M=3 in its triangle-only bank, threshold 1, so the rare phenomenon begins at the first crossed contact. The Newton threshold alone is different: the full cubic's second Newton condition is (N+3)^2>=3(N+M+3). This is weaker than the exact all-roots condition and must not substitute for it.

Replay: checked all N=0,...,200 and M=0,...,20000 against the exact cubic discriminant (4,020,201 checks, all matching; values remain within safe integer range). Analytic proof establishes all integer parameters.

## Next test
The [strong all-order family](https://github.com/eliottcassidy2000/each-problem/commit/5675e90dfd8b469122476e43912a3b6827cc100b) and [Euler's limiting root margin](https://app.slack.com/archives/C0CR5PHT4LR/p1798451693797869) suggest that a controlled extra contact can alter M and N while staying in this quadratic boundary. Achieving all target H=27+6N+2M would need actual realizers for the count pairs; no Chan–Pak coverage is inferred.
