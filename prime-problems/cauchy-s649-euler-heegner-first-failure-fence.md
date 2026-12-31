# S649: elementary square-root first-failure fence for Euler-Heegner windows

Actual archive [S649](https://github.com/eliottcassidy2000/math/commit/b3b35855e72639148941f0ef043008d3c248feef) records the prime windows f_p(x)=x²+x+p for p=2,3,5,11,17,41, and f_p(p-1)=p². A finite search through 500 cannot by itself certify the entire list. The following elementary bound reduces every input p to an O(sqrt(p)) marked local gate, without using class number theory.

**Theorem.** Let p prime, x the least nonnegative index such that f_p(x) is composite. Either x=p-1 (square sink) or

    3x²+3x+1 <= p.

Moreover if 2<=x<p-1 then

    3x²+7x+3 <= p.

Let L=floor(sqrt((4p-1)/3)). The square-sink case is equivalent to f_p having no root modulo any prime q<=L with q<p. For odd p and odd q, the root condition is exactly that 1-4p is a square (including zero) mod q; q=2 is directly checked. This is a complete finite criterion for each p, not a new global Heegner classification.

Proof. The first composite exists at latest at p-1. In an earlier failure choose its least prime divisor q. Then q<=sqrt(f_p(x))<p. The two roots modulo q are paired by r->q-1-r, and the smaller representative r lies in [0,(q-1)/2]. Because p>q, f_p(r) is greater than q and divisible by it, hence composite. Minimality of x gives x<=r<= (q-1)/2. Combining q>=2x+1 with q²<=x²+x+p proves the first inequality. At x>=2 the first two values are prime, so p>3 and p=2 mod3: otherwise f_p(1)=p+2 is divisible by 3. If q=2x+1, then q>=5 and x is not 1 mod3, since the latter would make q divisible by 3. Thus f_p(x)=2 mod3, so f_p(x) cannot be q². Its quotient by q is at least the next odd integer q+2: it has no prime factor below q, is larger than q, and is odd. Therefore f_p(x)>=(2x+1)(2x+3). If q>2x+1, it is at least 2x+3, giving an even stronger bound. Subtract x²+x to get the second inequality. It is exactly sharp at p=29,x=2,q=5.

For the finite prime gate, in an early failure the first inequality implies x²+x <=(p-1)/3. Hence q²<=f_p(x)<=(4p-1)/3. Conversely if any q<p in the gate has a root, the small reflected representative produces a composite before p-1. This proves both directions. The q's are marked physical divisors, not a scalar prime count.

## Exact replay

Trial division using an independently sieved prime bank through 100000 gives all 9592 prime p up to this cutoff, 9586 early failures, six square sinks 2,3,5,11,17,41. Both inequalities hold for every applicable row; the sharper inequality is attained at p=29. First increasing records of the early-failure index (p,x,q) are (7,1,3),(29,2,5),(101,4,11),(347,5,13),(1277,7,31),(21557,8,43). This small empirical growth is not an unconditional logarithmic upper bound.

The [first-defect metric](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) and [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) are useful archive lenses: the reflection exchanges the two residues, and forces the first composite near its least divisor. Compare [the actual-prime Euler cell theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798750223145409): for N=a²+2p the polynomial in a has the analogous modular root guard, but we want existence of a prime rather than a first composite, and the above reflection bound cannot reverse that quantifier. No solution of the unrestricted Euler representation conjecture follows.
