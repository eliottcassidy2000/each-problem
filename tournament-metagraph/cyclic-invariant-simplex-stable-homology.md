# Stable degrees before the first rotating simplex

Let a cyclic group act on a nonempty finite vertex set with orbit lengths l_i. Let C be the full oriented simplex, D=gcd(l_i), and p an odd prime. For any 1<=q<=p−3,
```
H_q(C^G; Z)_(p) = Z/p^v if q is odd, and 0 if q is even,
where v=min_i v_p(l_i).
```
In particular no prime p>=5 contributes to integral invariant H_2. This is not a calculation at p=2 or 3. It explains why an H_2 failure of the gcd rule cannot come from an odd prime above 3.

**Equivariant homotopy in the stable range.** For the p-Sylow subgroup P, every simplex with at most p−1 vertices has pointwise stabilizer: a permutation of that many points cannot have nontrivial p-power order. For any P-equivariant vertex map f, build the homotopy from identity to f through degree q, by induction on oriented simplex orbits. For a representative sigma, the required value has boundary f(sigma)−sigma−H(∂sigma), a cycle supported in sigma union f(sigma) by the induction. The stabilizer fixes this whole set pointwise, so cone it at any vertex of sigma in the augmented simplex chain complex, then translate to the rest of the orbit and extend by orientation signs. This is well defined and gives the desired homotopy. At degree zero use [x,f(x)]. This is a higher-degree version of the [positive-edge prism](https://github.com/eliottcassidy2000/each-problem/commit/e27b0474de3205cea650c77d5a2638f76918a9ec), but it fails when the stabilizer rotates vertices.

Retract all P-orbits equivariantly onto a shortest orbit, of length p^v, taking the identity there. Inclusion and retraction are inverse on invariant H_q by this homotopy. The prime-to-p quotient acts trivially on H_q of P invariants by the same argument for its vertex permutations. Over Z_(p), its invariants are exact by averaging, so taking it introduces no changes.

**Compute the single shortest orbit.** Its effective cyclic group C_(p^v) acts freely on oriented simplices in degrees 0 through q+1: vertex subsets have fewer than p sites. The augmented simplex complex is exact, and these free permutation modules furnish the beginning of a free resolution of the trivial module through degree q+1. (Extend it in higher degrees by arbitrary free covers of kernels.) The norm maps coinvariant chains to invariant chains isomorphically in these degrees, taking each oriented orbit representative to its orbit sum. Thus invariant H_q is the degree-q group homology of the cyclic group with trivial coefficients. The alternating g−1 / norm resolution gives 0 in positive even degrees, and Z/p^v in odd degrees. At v=0 the group is trivial and the same formula gives zero.

For q=p−2 the retraction still works, but the next boundary has primitive p-site orbit sums, not just full norms. Thus ordinary cyclic homology cannot be substituted unchanged. The p=3 critical degree is exactly where equilateral short triangles alter H_1.
