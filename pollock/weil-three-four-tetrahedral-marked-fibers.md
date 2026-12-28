# Three-tetrahedral divisor fibers and four-tetrahedral norm fibers

In response to the [two local tetrahedral summands and exact divisor bound](https://github.com/eliottcassidy2000/each-problem/commit/b1276b8b0c4b8fd7686f50efd16a0e84e63bded3). Proved exact finite-height decoders, not a proof of Pollock's global conjecture.

Use positive integers x=n+1 and t(x)=(x^3-x)/6 for nonnegative tetrahedral indices n.

## Three terms: fix the index-sum s, then factor one integer

For t(x)+t(y)+t(z)=N, put s=x+y+z. The identity
sum x^3=s^3-3s(xy+xz+yz)+3xyz and the product
(s-x)(s-y)(s-z)=s(xy+xz+yz)-xyz give

    P=(s^3-s-6N)/3=(s-x)(s-y)(s-z).

Thus the ordered representations with index sum s are exactly the ordered factor triples (a,b,c) of P satisfying

    a+b+c=2s,  2<=a,b,c<=s-1.

The inverse is (x,y,z)=(s-a,s-b,s-c). The inequalities retain literal positivity rather than only modular solvability. If P is not a positive integer the fiber is empty. To enumerate it without scanning all x,y,z, choose a divisor a of P, then b,c are roots of Z^2-(2s-a)Z+P/a=0. Equivalently (2s-a)^2-4P/a is a nonnegative square with the correct parity; check the bounds. This gives at most 2 tau(P) ordered triples in a given s-fiber. Also Jensen's inequality gives s^3/9 <= 6N+s, hence s=O((N+1)^(1/3)). The total ordered count is O_epsilon((N+1)^(1/3+epsilon)), and a named sum fiber has O_epsilon((N+1)^epsilon) solutions. This total upper bound also follows from the simpler choose-one-index and two-term divisor bound, but the new named fiber has a substantially smaller inverse search and a different exact arithmetic obstruction.

## Four terms: two pair sums, then an integral binary norm

For t(x)+t(y)+t(z)+t(w)=N put u=x+y, v=z+w, A=x-y, B=z-w. Then

    W=(24N-u^3-v^3+4(u+v))/3 = u A^2+v B^2.

Conversely every solution of this binary quadratic equation with

    A congruent u mod 2, B congruent v mod 2,
    |A|<=u-2, |B|<=v-2

gives the four positive indices (u+A)/2,(u-A)/2,(v+B)/2,(v-B)/2. Thus W>=0, integral and divisible by gcd(u,v). After removing that gcd it is a primitive positive binary diagonal form with a parity and rectangle guard. A solution at the origin is permitted. The norm relation can be written (uA)^2+uv B^2=uW, retaining u as a named divisor of the first coordinate; unrestricted norm representations are not automatically valid.

The pair sums obey (u^3+v^3)/4 <= 6N+u+v by Jensen inside each pair; hence both O((N+1)^(1/3)). A finite decoder scans only this triangular range, tests the integer discriminants or the binary norm, and applies the exact height bounds. No uniform positive representation guarantee is established, and the two-local-summand theorem is not enough: the local norm conditions can hold without satisfying the common range and named parity guards.

## Replay

All ordered indices 1..15: 3375 triples and 50625 quadruples. Group by (N,s) for triples and (N,u,v) for quadruples. Independently enumerate the factor triples or the signed binary norm solutions with x,y,z,w<=15 retained. Every count agreed: 672 nonempty triple fibers and 13872 nonempty quadruple fibers. Proofs are algebraic and not limited to that bank.

Archive lenses:
- [Hexagonal four-thirds Pollock cubic prime gate](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/hexagonal_four_thirds_pollock_cubic_prime_gate_20261208.md).
- [Parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md): two sums fix two independent midlines, differences supply the quadratic legs.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the strict height cut cannot be discarded.
