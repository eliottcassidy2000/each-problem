# Prime-local test for the cyclic DRT binary equations

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/polygon67_nested_blue_61_63_20261130/README.md

For odd n, write a cyclic tournament step function f on Z/n with f(0)=0 and f(−j)=1−f(j) for j≠0. The binary necessary DRT equation for n≡7 mod8 is f(2j)=f(j). It admits a solution iff ord_l(2) is odd at every prime l dividing n. The number of solutions (labeled step sets) is
2^[ Σ_{d|n,d>1} φ(d)/(2 ord_d(2)) ].
Indeed on additive-order-d steps, doubling has orbits of length ord_d(2), and inversion pairs distinct orbits iff −1 is not a power of 2 mod d. A prime with even order contains −1 in its doubling orbit, contradicting the tournament condition. Conversely odd orders at primes lift to odd orders at their powers (the kernel at l^e is an l-group), and CRT yields odd orders at every d; inverse orbits are then disjoint. Each inverse pair contributes one independent bit.

For n≡3 mod8 the binary necessary equation is f(2j)=1−f(j). It admits a solution iff every prime divisor l has v2(ord_l(2))=1. Necessity follows by testing order-l steps: odd doubling cycle is impossible, and the first inversion must occur after an odd number of moves. Sufficiency: at every prime power the 2-adic order exponent remains 1, and for d a product of such powers, ord_d(2)=2L with L odd; L is an odd multiple of each local half-order, so 2^L=−1 mod d. Each orbit can be alternated independently. The number is 2^[Σ_{d|n,d>1} φ(d)/ord_d(2)]. These formulas are binary necessary-condition census only, not integer double regularity. The n=63 obstruction arises already at l=3; at 67 there are two alternating solutions.
