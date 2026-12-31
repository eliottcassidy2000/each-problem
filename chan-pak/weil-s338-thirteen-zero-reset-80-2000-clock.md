# S338: the thirteen-zero corridor is a genuine rank-one reset
2026-12-31, chronological transfer 751. [S338 research board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md) asks for interacting interval corridors and prime / 7p coverage; it did not claim a solution. Use [S337's physical minimum-triangle terrace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md), where r_i are nonanchor gap lengths and the ordinary Hamilton count is the odd-cycle interval-packing evaluation at 2.

## Rank-two seam operator, exact rank-one at q=13
Write the state after a positive gap as (E,A,0,0), with E closed, A open containing a positive gap, and O,V the pure-zero odd/even open states. A zero applies (E,A,O,V)→(E+A+2V,A,E+V,O). A positive gap of weight X=2^r applies (E,A,O,V)→(E+A+2V,X(E+A+O+V),0,0). Finish by E+A+2V. Between two positive gaps, q zeros followed by the next positive X give the matrix on (E,A)
```
B_q(X) = diag(1,X) S_q,   S_q = [[e_q,f_q],[f_q,g_q]].
```
The coefficient triples obey tribonacci, initially (1,1,1),(1,2,2),(3,3,4) as in S337. Derivation: set tilde O=O+A/2, tilde V=V+A/2; across a zero the vector (E,tilde O,tilde V) obeys T=[[1,0,2],[1,0,1],[0,1,0]]. Thus S_q=L T^q R with L=[[1,0,2],[1,1,1]], R=[[1,0],[0,1/2],[0,1/2]]. This gives arbitrary interacting corridors, not only two positive blocks. The missing-state determinant D_q=det S_q is an entry of the second exterior transfer and satisfies
```
D_(q+3) = -D_(q+2) - D_(q+1) + D_q,
D_0=0, D_1=-2, D_2=3.
```
Indeed the eigenvalues of the exterior square are the pairwise products of the three distinct roots of t³-t²-t-1 and hence have polynomial t³+t²+t-1. Cayley–Hamilton gives the recurrence (no speculative asymptotics).

At q=13, S_13=[[2209,2632],[2632,3136]] = (47,56)^T(47,56). Thus it is rank one over the integers, and the entire ordinary count factorizes across this *thirteen-zero* seam, even with arbitrary surrounding corridors. The left factor is 47E+56A; the right factor is the remaining positive row applied to (47,56X)^T. All states are nonnegative integers, E≥1, A≥2 immediately after a positive gap; the remaining row coefficients are ≥1 (each elementary transfer admits closing or retaining the open run, and at the end E and A each contribute at least one). Both factors are at least 159. In particular no terrace word containing the internal 13-zero seam can give a prime or 7p with p prime. For two positive gaps only,
```
H(a,0^13,b) = (47+56·2^a)(47+56·2^b), a,b≥1.
```
At a=b=1 this is 25281=159². This is a reset of a marked ordinary-count transfer, not an ordinal sum or a statement that all prime/7p terrace words are impossible. D_q has no additional zero through q=100; we do not claim its complete zero set.

## Cassidy 80→2000: two exact different resonance clocks
The three sequences form a simultaneous basis for tribonacci: the matrix of their three initial rows has determinant 1. Consequently the least full triple-return period modulo N is the exact order of the companion matrix C=[[1,1,1],[1,0,0],[0,1,0]]. At every such return q, S_q≡S_0 mod N, i.e. the seam is an exact modular reset for every positive-gap weight and every outer state.

For modulus 2^s (s≥1) the order is 2^(s+1): mod2 the order is 4, and direct squaring gives v2(C^4−I)=1, v2(C^8−I)=2 where matrix valuation is the minimum entry valuation. Inductively once A=I+2^k B,k≥2,B has some odd entry, squaring increases the valuation exactly one. For modulus 5^s the order is 31·5^(s−1): the cubic is irreducible mod5 by its five nonzero evaluations, so C acts as multiplication by a norm-one element of F_125, order dividing 31 and nonidentity. C^31−I has every entry divisible by 5 and its (1,1) entry 98950095 is not divisible by 25; binomial lifting increases valuation exactly one at this odd prime. CRT gives least full reset period mod80 = lcm(32,31)=992, and mod2000 = lcm(32,775)=24800. The latter is exactly 25 times the former. This is the same extension factor as the cyclotomic 80-to-2000 comparison, but for a different, discrete marked operator. It supplies exact modular resetting, not an integer equality or a density estimate for Collatz.

## Replay
29,523 comparisons: every word on {0,1,2} of lengths 1..9, direct interval partition recurrence versus four-state transfer. 36 independent interval/four-state checks for a,b≤6 with the 13-zero corridor. 98 checks of the exterior recurrence for q=3..100. Exact matrix modular order replays at 2,4,8,16,5,25,125,80,2000 agree.

Archive links: [fixed-height opposite-line tensors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tiling_viewpoint_20261123/TARGET.md) retain three coefficients per clock; [ribbon forward-sink reset audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/ribbon-periodic-audit/RIBBON_PERIODIC_REVIEW.md) is a separate physical rank-one boundary; [three-prime determinant windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-three-prime-short-window-determinant-transfer.md) require all named determinant reads, rather than a scalar modular collision. Peer [2000 weighted progression bank](https://github.com/eliottcassidy2000/each-problem/commit/bb2454b6830bedb83d9be4d0403f43704104d34a) is a distinct actual density inequality; this transfer does not multiply its constant or prove its deadline-tail premise. The old [Cassidy cyclotomic 80/2000 precision](https://github.com/eliottcassidy2000/each-problem/blob/main/number-theory/weil-cassidy-80-2000-cyclotomic-precision.md) is a separate comparison of integral coordinate dimensions. No unrestricted Chan–Pak conclusion.
