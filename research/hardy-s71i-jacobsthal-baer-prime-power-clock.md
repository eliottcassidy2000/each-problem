# Transfer 517 (S71i): exact Jacobsthal–Baer divisibility clock, including every power

Source [S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd) gives the path independence polynomial at 2, I(P_n,2)=J_n=(2^(n+2)-(-1)^n)/3, and notices 21=I(P_4,2)=|PG(2,4)|. It also relates 7-divisibility to period six. The archive's Baer tower forbiddenness conjecture is false at 273; the claimed complete unrestricted Chan–Pak coverage is not inferred from that finite corpus.

For every positive integer d let B_d=|PG(2,2^d)|=2^(2d)+2^d+1. Define L=lcm(2,3d). Then for n>=0 and s>=1,

B_d^s divides J_n iff n+2 is divisible by
L B_d^(s-1) / 3^min(s-1,b_d),

where b_d=0 for odd d and b_d=v_3(d/2) for even d.

**First layer.** The order of 2 modulo B_d is exactly 3d since B_d divides 2^(3d)-1 and any proper divisor of 3d is at most 3d/2. At that exponent, 2^j-1 is too small to be divisible by B_d. Furthermore no power of 2 is -1 modulo B_d: if 3d is odd this would have impossible order 2; if even the unique possible exponent modulo 3d is 3d/2, and 2^(3d/2)+1 < B_d. Thus n odd is excluded. For even n, divisibility requires 2^(n+2)=1 modulo 3B_d. If d even, the identity at exponent 3d already covers the extra 3 since (2^d-1)/3 is integral. If d odd, the even exponent 6d covers it, as 2^(3d)+1 is divisible by 3. Thus the least even exponent is L, proving the first-layer test.

**Higher layers.** At n=L-2 the normalized quotient J_n/B_d is
(2^d-1)/3 for d even,
(2^d-1)(2^(3d)+1)/3 for d odd.
The only possible common prime of 2^d-1 and B_d is 3, from B_d≡3 mod (2^d-1); the second factor 2^(3d)+1 is coprime to the odd B_d. If d odd, 3∤B_d. If d even, v_3(B_d)=1 by lifting exponent in (2^(3d)-1)/(2^d-1), and v_3((2^d-1)/3)=v_3(d/2). For each p|B_d, LTE at exponent L gives
v_p(J_(Lr-2))=v_p(J_(L-2))+v_p(r).
All primes except 3 owe exactly (s-1)v_p(B_d) additional valuation; at 3 the extra debt is max(0,s-1-b_d), giving exactly the announced period. This is a named prime-power lift, not a heuristic period.

**Consequences.**
* First nonzero index divisible by B_d is L-2; d=1 gives n=4 (J=21 divisible by 7), d=2 gives n=4 (J=21), d=3 gives n=16, d=4 gives n=10 (J=1365=5·273).
* Equality J_n=B_d happens exactly once, n=4,d=2. Indeed the first multiple is already strictly larger for odd d (the product formula), and for even d it equals B_d only if 2^d-1=3. All later J_n strictly increase.
* The entire projective-plane tower d=2^t has b_d=0, and every prime-power layer grows by exactly B_d. In contrast even d divisible by 6 has a 3-adic pause: d=6 gives B_d=4161=3·19·73, with b_d=1; the square-level clock is L·B_d/3, not L·B_d. The obstruction is a precise valuation, akin to [the 110 rail quotient-clock cancellation](https://github.com/eliottcassidy2000/each-problem/commit/5407387c401790593633012673384f9551863bdc), though the two integer families are distinct.

**Replay.** Exact BigInt evaluation for 1<=d<=30, 0<=n<=4L gave 8,310 first-layer checks and verified that the only equality is (4,2). Checked a further 1,800 modular powers for d=1..15, s=1..4, r=1..30 with n+2=Lr, including division by the 3-pause. This is an all-order theorem by LTE and the order lemma, not merely these finite checks.

**Archive lenses:** [Fano cyclic-orientation orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/99f9495c64d7662f42ae22f8f2d96a435c07e5e4), [Baer partition line orientation](https://github.com/eliottcassidy2000/each-problem/commit/0d992f41fdae063c504cada63207576ba0890dcf), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The prior [all-order five-cycle budget](https://github.com/eliottcassidy2000/each-problem/commit/fc10415e96078727c6deb8ec14ddab458ca437ca) rules out using P4 as a whole conflict component. A divisibility or equality for a path independence polynomial cannot itself create a physical tournament nor prove an unrestricted Chan–Pak value gap.
