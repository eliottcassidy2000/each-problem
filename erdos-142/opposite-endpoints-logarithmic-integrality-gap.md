# Opposite-endpoint AP repairs have a sharp-order logarithmic integrality gap

Use the [opposite-endpoint doubling graph](https://github.com/eliottcassidy2000/each-problem/commit/774fc078a185725d81c5a6b3cef9c93cc4b5488e): place candidate endpoints at 0 and N, remove the compulsory midpoint if present, and let G be the old contact graph with edges \(u\sim2u\bmod N\). The known weighted factor 4/3 is sharp for a triangle. For **unit** costs a different asymptotic holds. Writing T=τ*(G),
\[
 \tau(G)-T \le (1+o(1))\,T/\log_2 T\quad (T\longrightarrow\infty),
\]
uniformly over the modulus and the old set. The order is sharp on genuinely 3-AP-free old sets: there is a family with
\[
 \tau(G)-T=(1/2+o(1))\,T/\log_2 T .
\]
The mandatory midpoint costs exactly the same in both models. These are repair bounds, not realizations of a cheap endpoint pair for actual extremizers.

## Exact cycle charge

Each component is a tree or unicyclic, since orientation by the doubling map gives at most one outgoing arc per vertex. Discard isolated vertices; for a leaf v with neighbor w, there is a minimum cover containing w and a maximum matching using vw. The corresponding two costs equal one plus their values after removing both vertices: trade v for w in a cover, and trade any existing edge at w for vw in a maximum matching. For the fractional cover the same reduction holds: moving mass from v to w to make w=1 and v=0 costs no additional total weight, since their old sum is at least one, and relaxes all other constraints at w. Peel until only cycles remain. Every surviving length-g cycle contributes one half to τ−τ* if g is odd and zero otherwise. Thus if C is the number of surviving odd cycles, then **τ−τ*=C/2 and τ−ν=C**, where ν is maximum matching size. These exact differences do not depend on the order chosen for the leaf removal.

Any such cycle is a directed doubling orbit: the orientation restricted to a simple undirected cycle of length at least 3 must give each vertex one outgoing edge, since the number of edges equals the number of vertices and no vertex has two outgoing edges. The number of points of period dividing j is at most gcd(2^j−1,N)≤2^j−1. The number of cycles shorter than L is therefore \(O(2^L/L)\) by summing \(2^j/j\) and splitting the sum in half. Long surviving cycles use at least L/2 units of τ* each. Taking \(L=\lfloor\log_2 T-2\log_2\log_2 T\rfloor\) for large T proves the stated bound. In particular a large unweighted gap cannot come from repeating one fixed small odd cycle in the same modulus.

## A 3-AP-free union of many long odd doubling cycles

Take g tending to infinity through odd primes and \(N=2^g-1\). Every unit orbit has length g. Each unit orbit alone is 3-AP-free even modulo N: after dividing by its unit multiplier, a nontrivial progression would make a sum of two distinct powers of 2 less than N equal to a single power of 2 modulo N, which is impossible.

Greedily keep entire unit orbits, while forbidding every cyclic nontrivial 3-AP. Suppose the previously chosen union has s points. At most \(3s^2\) candidate orbits can produce a mixed triple with two old points and one new point (the latter is uniquely determined by the role and the old pair). If two new points come from the same candidate orbit, they have form \(a2^i,a2^j\). Holding their named exponents and one old point fixed, the equation for a has coefficient \(2^i+2^j\) or \(2^i-2^{j+1}\), up to sign. The first is a unit modulo N because g is odd. The second is a unit unless it vanishes modulo N, by gcd(g,i−j−1)=1 when the exponent difference is not a multiple of the prime g; a zero coefficient would force the old point to be zero, which it is not. Thus these triples exclude at most \(3s g^2\) candidate orbits. This counts physical modular witnesses before passage to the orbit quotient.

There are φ(N)/g unit orbits to start with, and φ(N)=N^(1−o(1)). (For any fixed δ>0 the factors 1−1/p≥p^(−δ) for all sufficiently large primes p, which gives the lower estimate with a fixed constant.) The greedy procedure can reach \(\lfloor\sqrt{\varphi(N)}/(10g^{3/2})\rfloor\) orbits: at that size the displayed exclusions plus already chosen orbits are still fewer than φ(N)/g. Take the least positive representatives of their union as the old set. It is AP-free, N odd gives no midpoint, and the induced graph is exactly those disjoint g-cycles. For k selected orbits, T=kg/2 and τ−T=k/2, while log₂T=(1/2+o(1))g. This proves the matching logarithmic order. The proof does not assume Mersenne primes.

## Consequence and scope

For two fixed exterior endpoints of an actual interval maximum, a vanishing relative rounding error is automatic at large blocker budget; it does not supply a bound on the budget itself. At budget one the surviving triangle can still prevent a profitable pair exchange. At the scale relevant for the signed means one still needs to locate cheap pairs or use simultaneous boundary data. The fixed-length asymptotic remains open.

Three archive comparisons: [Schur packings of unit doubling orbits](https://github.com/eliottcassidy2000/math/commit/98c3245b2ce8bc7c8fc9fdead6e768f3c83a3e72) motivate the orbit quotient but require different additive constraints; [odd-cactus omission reads](https://github.com/eliottcassidy2000/math/commit/c980917877bf0d0f4fff3712034c4a68da695bdc) distinguish counts of omissions from the parity of the remaining cycles; [charged cactus factorization](https://github.com/eliottcassidy2000/math/commit/7eaa83024d6736ff56f72bf628987ab9c05de7f1) explains why trees can be peeled without losing the separate cyclic charge.
