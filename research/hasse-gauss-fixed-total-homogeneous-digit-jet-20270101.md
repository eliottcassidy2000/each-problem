# Fixed total Hasse jets: six-state carry/borrow observer
2027-01-01. Source: [M66903](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M66903.lean), read through EOF; w154556 sums coefficient houses, w812224 and w939470 bound ordinary derivatives. Extends Heraclitus' square-support Hasse transfer (Slack 1798796382.562509) and Hardy's exact independent borrow runs (1798796437.253649). This is a new finite-precision coefficient-slot theorem, not a Lean replay or global geometric statement.

Let p be prime, L>=1, N=p^L-1, and P=sum_{i=0}^N a_i X^iY^(N-i) with each a_i a p-adic unit (valuation normalized by v(p)=1). Fix total jet order 0<=h<=N, digits h_0,...,h_(L-1), low first. Count slots (i,r,s) where r+s=h, r<=i, s<=N-i, and v_p(binomial(i,r) binomial(N-i,s))<E. Distinct monomials in each named jet (r,s) do not collide.

Define B(u)=(u+1)(p-u), Z(h)=product_j B(h_j), and for u,v in {0,...,p-1}
  lambda(u,v) = [u/(p-u)] [(p-v-1)/(p-v)] + [(p-u-1)/(u+1)] [v/(v+1)].
Write A(h)=sum_{j=0}^{L-2} lambda(h_j,h_(j+1)).

**Theorem.** The unit-slot count is exactly Z(h); the count of valuation exactly one is exactly Z(h) A(h). For every fixed E>=2, uniformly over the L-digit word h, the full support through valuation E-1 is
  Z(h) [ A(h)^(E-1)/(E-1)! + O_{p,E}(L^(E-2)) ].
For E=2 use the exact expression Z(h)(1+A(h)). More generally the exact full valuation polynomial is a product of L six-state matrices described below. The asymptotic is an additive-error statement uniform even for h=0 or N, not a relative estimate if A(h) is small.

## Exact finite observer
At digit j let a=i_j, b=p-1-a, and r_j,s_j be the two derivative digits. Incoming subtraction borrows are alpha,beta in {0,1}; incoming carry for r+s is c in {0,1}. New states satisfy
  alpha' = [r_j+alpha>a], beta'=[s_j+beta>b],
  r_j+s_j+c=h_j+p c'.
The transition coefficient is the number of triples (a,r_j,s_j) in {0,...,p-1}^3 obeying these equations, multiplied by z^(alpha'+beta').
The initial and final state is (0,0,0). Kummer gives the valuation as the sum of outgoing borrows. Only six states are possible: (0,0,0),(1,1,1) and (1,0,c),(0,1,c) for c=0,1. Indeed at every lower-digit cut the partial exponents of the two monomials sum to p^j-1, so no borrow on either implies no carry; two borrows imply a carry. This proves the exact matrix compiler; the final state enforces the two range bounds and exact total order.

## Isolated excursion coefficient
A zero-to-zero transition at digit u has r+s=u, r<=a, s<=p-1-a. There are u+1 pairs (r,s) and p-u choices of a, hence B(u). Therefore the valuation-zero coefficient is Z(h). More strongly, for each fixed i every h admits a unit slot: choose locally r_j,s_j with r_j<=i_j,s_j<=p-1-i_j and sum h_j.

At a single isolated one-borrow position followed by a zero state, suppose only alpha'=1. For initial digit u with new carry c'=0 there are u(u+1)/2 choices; count i<r and r+s=u. If c'=1 there are (p-u-1)(p-u)/2 choices; count i<=p-1-s with r+s=p+u. On the next digit v, return to zero requires i>=r+1 and i<=p-1-s; the counts are (v+1)(p-v-1) for c'=0 and v(p-v) for c'=1. The symmetric beta excursion contributes identically. Multiplying, summing, and dividing by B(u)B(v) yields exactly lambda(u,v). Every valuation-one trajectory is one such excursion (outgoing final borrow cannot survive), proving the exact formula.

For fixed q=E-1, at most q positions have nonzero outgoing borrow, and the carry vanishes whenever both borrows vanish. A trajectory with q isolated one-borrow excursions has q nonadjacent positions in 0,...,L-2; its normalized weight is the product of their lambda's. Summing over those positions gives A^q/q!+O_{p,q}(L^(q-1)): the omitted ordered tuples have a repetition or an adjacent pair, and lambda is uniformly bounded. Every remaining trajectory with valuation <=q has at most q-1 nonzero runs, each of length <=q; there are O_q(L^(q-1)) choices of positions and finitely many state words. Each transition ratio is at most p^3/min B<=p^2, and at most 2q transitions depart from zero-to-zero, so these normalized weights are uniformly O_{p,q}(1). This proves the uniform leading law.

## Binary mark and test
For p=2, B(u)=2 always and lambda(u,v)=1/2 exactly when u!=v (else 0). Thus Z=2^L and the valuation-one layer is exactly 2^(L-1) times the number of adjacent digit changes in h. Endpoint orders 0,N have no positive-valuation slots; alternating bits maximize this first correction. At L=5,h=10 the valuation-zero and valuation-one counts are 32 and 64; both endpoints give 32 and 0. Direct enumeration of all legal (i,r) with s=h-r and literal base-p subtraction agrees in 131 (p,L,h) cases: p=2,L<=5; p=3,L<=3; p=5,L<=2.

Archive lenses: [folded Walsh addresses](https://github.com/eliottcassidy2000/math/commit/d1b52920347a8fc3efe7e4346bdf39c13dd1a8ba), [Lucas thresholds](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The tree-grammar missing-bit carriers count a union of deficit paths; fixing homogeneous degree and total jet order adds a real carry, so independent-coordinate moment formulas cannot be substituted.
