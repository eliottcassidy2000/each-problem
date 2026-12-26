# Transfer 1559 — two-coordinate Fibonacci algebra, not a semiring on N

Source: https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c (Oracle May 7 S1).
The archived identity F_a (*) F_b=F_(a+b-1) is a valid multiplication on formal Fibonacci-index monomials, but cannot be bilinear for ordinary addition on natural numbers: 1=F_2, 2=F_3, 1(*)1=2, whereas 1(*)2=3 rather than 4. The correct object is a marked quadratic semiring.

Lift F_a (a>=2) to phi^(a-1) in Z_{>=0}+Z_{>=0} phi, where phi²=phi+1. Read x+y phi by e=x+y. Since phi^(a-1)=F_(a-2)+F_(a-1) phi, e takes it to F_a. Multiplicative lift exactly adds the shifted indices; all nonnegative coefficient arithmetic is closed. A general lift of N has (x,y) satisfying x+y=N and x<=y. These are precisely the lifts attainable by unrestricted multisets of Fibonacci terms: necessity holds for each monomial; for sufficiency take x copies of F_3 (lift phi²) and N-2x copies of F_2 (phi). Consequently the full fiber is a literal interval of floor(N/2)+1 points, and retaining its exact position costs ceil(log2(floor(N/2)+1)) worst-case bits. This is a real sidecar, not a scalar identity.

For canonical Zeckendorf digits a_i>=2 nonconsecutive, y=sum_i F_(a_i-1). Binet gives y-N/phi=sum_i (-1)^{a_i}phi^{-a_i}; the even positive tail is strictly less than phi^-1, and odd negative tail strictly greater than -phi^-2. Hence
 y=floor((N+1)/phi).
The canonical lift is (N-y,y). For two lifts with reads N,M and second coordinates y,z, direct multiplication gives
 e(UV)=NM+yz.
Thus the archived operation after canonical normalization at each product is exactly
 N (*) M = NM+floor((N+1)/phi)floor((M+1)/phi).
It is commutative but not associative: (1(*)4)(*)4=40, 1(*)(4(*)4)=41. The unreduced two-coordinate ring multiplication is associative. The first nontrivial carry 1+1=2 changes the lift 2phi to phi²; the lost coordinate is the true obstruction. Iterated formal squaring does yield F_(2^j+1), but it lives in the marked ring, not a new distributive arithmetic on ordinary natural numbers.

The q-Burnside G_n(2)=7,21 echoes remain counts of a different action, not a proof of the strict tournament forbidden set. Likewise any independence polynomial at 2 is odd; it cannot encode all positive integers as stated. The preceding positive-tie compiler fixes this by changing the underlying path problem, not by declaring every OCF value possible.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0559a173ff4430e93ef4563c9eaea7436c453582 — mac-mini-2026-07-05-S55b: HYP-4222 verdict + session log
- https://github.com/eliottcassidy2000/math/commit/33e8e6f2960acf1791e648bf7dbd11e1079730e7 — opus-2026-07-19-S392: close-out -- THM-1215 extremals live in the D=1 sieve branch; D>=2 is the rescue and is not tight (hard-stratum min 2/19, 1.474x margin) + 2 scripts + HYP-7780 + session log
- https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6 — opus-2026-03-16-S90ar: universal zone, deficit triangle, phi^2=phi+1 as k=2 case
