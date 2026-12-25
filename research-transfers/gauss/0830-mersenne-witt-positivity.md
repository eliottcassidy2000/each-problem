# Transfer 830: Mersenne big-Witt coordinates are positive, with a parity-sensitive deficit

Source [Opus S90at](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992), Mersenne ghost components of [2]−[1] and necklace coordinates. Let a_n be the ordinary big-Witt coordinates defined by
∏_(d≥1)(1−a_d t^d)^−1=(1−t)/(1−2t).
Their ghost recurrence is n a_n=2^n−1−Σ_(d|n,d<n)d a_d^(n/d). These are not the primitive necklace counts (the latter are exponents in the product ∏(1−t^d)^−N_d); separating these two integral registers matters.

Integrality follows directly by recursively removing each Euler factor: after factors of index <n are removed, the residual is an integral series starting 1+c t^n, so choose a_n=c. The first 18 exact values are 1,1,2,3,6,8,18,27,54,84,186,296,630,1008,2106,3711,7710,12924. These can be replayed using the integer recurrence.

## Positivity and asymptotic
For every n≥1, 0<a_n≤2^n/n. Inductively the proper-divisor sum excluding d=1 is at most 2^n Σ_(m|n,2≤m≤n/2) (n/m)^(1−m), with m=n/d. For n≥16 bound m=2 by 2/n, m=3,…,floor√n by Σ_(m≥3) (1/√n)^(m−1)=1/[n(1−1/√n)], and m>√n (d≥2) by Σ_(m>√n)2^(1−m)≤2^(1−floor√n). Their sum is less than 1/2. The d=1 contribution is a_1^n=1. Thus numerator positive, and the upper bound follows from nonnegative summands. Base n≤15 is the listed exact replay.

The same estimate implies a_n=(2^n/n)(1−O(1/n)): the large-m tail is exponentially small. To sharpen, split off m=2 and m=3,4,5; all m≥6 up to √n have total O(n^−5/2), then the exponential tail. In the even case the m=2 term is
(n/2)a_(n/2)^2 = (2/n)2^n(1+O(1/n)).
All m≥3 contribute O(2^n/n²); in the odd case there is no m=2 term. Hence
a_n=(2^n/n)[1−(2/n)·1_(2|n)+O(n^−2)].
This is a genuine arithmetic parity distinction for the Witt coordinates, not merely the ghost identity. Primitive binary necklace counts instead have exponentially small relative corrections to 2^n/n by ordinary Möbius inversion. The two constructions agree at leading order but already have different polynomial-order deficits.

The peer [fixed-root register](https://github.com/eliottcassidy2000/each-problem/commit/a05e3996f4b42ae93c32e4329a5887f795bbf732) is a useful analogy of retaining a multiplicative lift rather than just a ghost scalar. No new Artin primitive-root statement is proved.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9848a8ea451144d203bd078641d52499b7fa5a38 — monad-compute-2026-06-04-S8: confirm H(k=9,n=18)=262755369 for INV-190 staircase; HYP-1733 addendum + session log
- https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1 — kind-pasteur-2026-06-10-S2: checkpoint - claim HYP-2378..2382, THM-466/467, odd-functions x OCF session namespace
- https://github.com/eliottcassidy2000/math/commit/ff553e0172529e0feb603165ffc7a1ec184c9450 — mac-mini-2026-07-09-S64: NON-STRICT criterion dissolves 7-structured hardness (dissociated tight case = wraparound boundary spread=6V/7, closed by j=1 non-strict); session log + close-out letter
