# Collatz equivalent on the 2000 progression: one terminal 7/4 bit per dyadic ray

Use the peer's [literal 2000 route transport](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd), which supplies for every canonical odd root a physical meeting with some 2000i, and the [archive's 7/4 minimum-credit criterion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md).

T is shortcut Collatz, o_t counts odd steps, D_t=7o_t-4t. For i>=1, k>=0 put t(i,k)=11 ceil(log2(2^k i)) and
    b_k(i)=1[D_t(i,k)(2000 * 2^k i)>0].
**Theorem:** for each fixed i, b_k(i) eventually equals exactly the nonconvergence indicator of 2000i. Consequently
    F(k)=sum_(i>=1) b_k(i)/(i(i+1))
has a limit, and Collatz is equivalent to lim F(k)=0. Each F(k) is uniformly computable to arbitrary additive precision: truncate at B, error <=1/(B+1), independent of k. This consumes just a terminal bit, not max debt, not an ordinary deadline to reach 1, and not an equidistribution assertion. It is a new equivalent reformulation, not a proof of its vanishing.

Proof: an independent finite run checks 1..128 all reach 1 (maximum shortcut time 75, at 97). For any nonconvergent y=2000i all trajectory states are >=129. In the first s shortcut steps,
    129 <= T^s(y) <= y 2^(-s)(385/128)^o_s.
The odd-step bound uses 3+1/x <= 3+1/128. Exact 385^100 < 2^859 proves log2(385/128)<159/100. Hence
    D_s(y) >= (64/159)s - (700/159)log2(y/129).
This follows directly from s-log2(y/129) <= o_s log2(385/128) <=(159/100)o_s, including small s. Prepending k even steps gives D_(s+k)(2^k y)=D_s(y)-4k. At t=11 ceil(log2(2^k i)), s=t-k>=10k, so
    D_t(2^k y) >= (4/159)k - (700/159)log2(y/129).
It is eventually strictly positive, with explicit sufficient k>175 log2(y/129). Conversely if y reaches 1, its shortcut tail 1,2 has net debt -1 each two steps. Since s->infty and the prepend cost is -4k, the terminal debt is eventually negative. Dominated convergence under weights 1/(i(i+1)) proves the exact limit formula. Every individual i retains positive mass; a singleton divergent orbit cannot hide in a zero-density set. The physical progression coverage gives the equivalence to all positive roots (even factors and the A(x)=4x+1 chain preserve eventual hitting of 1). No claim that a single k with F(k)=0 or any asymptotic natural-density bound suffices.

General clock coefficient: any C>7/(7-4log2(3+1/B0)) works if every positive integer <=B0 is certified to reach 1, using the same proof with s=(C-1)k+O_i(1). C=11 suffices with B0=128. The limiting formal threshold as B0->infty is 7/(7-4 log2 3), about 10.60, not an assertion that all B0 are already verified. The same result holds on k=9a if preserving the peer's disjoint tag rounds is desired.

**Independent residue recursion check:** removing intermediate E caps entirely by storing each depth through E=44 reproduces exactly the H32 bank S=1253328078, min harmonic numerator=1672331535, minimum routes=640 and first positive jump (h,q)=(29,8). Max scaled harmonic mass increases slightly to 450960142417407; the maxima change, certified minima do not. In the peer JS replay replace the maxE definition by H+floor(Q log2 3), leaving the outer physical slope cut unchanged. No improvement to its certified coefficient yet.

Fresh archive lenses: [summable atomic crossroads law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/crossroads_poset_20260926_board.md), [deep-valley finite budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-return-lag-deep-valley-budget.md), [first-descent exterior rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session104_descent_exterior_20261029/README.md). The lift bit implements an atomic rather than asymptotic-density observer; unlike a stopping-time indicator it requires only one signed count at a logarithmic deadline. Remaining material challenge: an effective estimate driving F(k) to zero without assuming convergence. 
