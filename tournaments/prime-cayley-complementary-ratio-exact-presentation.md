# Prime-level complementary ratio lattice is exactly the even unit quotient

Let p be an odd prime. Let G_p be the free abelian group on prime factors less than p modulo the valuation vectors of (p-k)/k for 1<=k<p. All primes q<p are visible, since q does not divide p. There is an evident surjection G_p -> F_p^*/{±1}, sending each prime generator to its residue. This is an isomorphism.

**Proof.** For each integer 1<=k<p let f(k) be its prime-factorization class in G_p (written additively). Then f(p-k)=f(k). Extend f to nonzero residues using the least positive representative; it is unchanged by sign.

We prove by ascending induction on a=1,...,p-1 that f(ax)=f(a)+f(x) for every nonzero residue x. The case a=1 is immediate. For a>1, the a distinct points 0,x,...,(a-1)x on the circle of circumference p have a circular neighbor gap at most p/a. Thus for some integer b with 1<=b<a one has bx=±r mod p with 0<r<p/a (strict since p is prime and 1<a<p). The induction hypothesis applies to b as a multiplier at every nonzero residue, notably at ax and x. All products are nonzero. Therefore

    f(ax)+f(b)=f(bax)=f(ar)=f(a)+f(r)=f(a)+f(b)+f(x).

The middle equality uses sign invariance and exact integer ar<p, so prime factorization multiplies without modular ambiguity. Cancel f(b). This completes the induction. Consequently f is a homomorphism from F_p^*/{±1} onto G_p, and on each generator it is inverse to the canonical surjection. Thus G_p is cyclic of exact order (p-1)/2, and its lattice index is exactly that order.

This is an integral presentation, not merely a rational-rank equality. The same proof works for p=2 with both groups trivial. It does not extend automatically to composite m: a nonunit x can create repeated circle points, and a nonunit b can defeat cancellation in a unit-only induction.

The [Cayley boost lattice census](https://github.com/eliottcassidy2000/each-problem/commit/15662615e66f6276c52d435d758c352bc307fe7b) establishes the canonical surjection and empirically matches Smith quotients. The old [Cayley boost spectrum](https://github.com/eliottcassidy2000/math/blob/84333241c17dcbae4983d5318b71fabedbeb6b34/01-canon/theorems/THM-251-cayley-boost-spectrum.md) names the ratios (m-k)/k. The [marked modular continuation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gilbreath-full-continuations-multiplicative-tiling-exact-minimum-helly.md) supplies a separate reason to retain the named unit quotient rather than just subgroup order. The circle gap is the elementary Dirichlet pigeonhole argument; no assertion about Dirichlet GRH or Gilbreath follows.
