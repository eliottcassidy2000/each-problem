# Covering-bank equioscillation can have arbitrarily many binders

Transfer [mac-mini 2026-07-04 S40](https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a). The archived finite tests observed exactly two binding runners for every tested covering family. Two opposing slopes suffice to certify a peak, but exactly two active runners is not a universal statement, not even with the literal denominator-cover gate. This is a structural correction, not a challenge to the archived numerical tests or a disproof of uniqueness at the actual covering minimum.

Let N>=3, k>=2, A={1,...,N−1,kN}. By the consecutive-core result (or the proof below), M(A)=k/(kN+1)=h and exactly two peak times h and 1−h attain it. Exactly two runners bind there: 1 and kN.

Take any t>=3 (number of desired binders), and set r=N+t−2 (number of speeds). Let D=kN+1. Choose k divisible by lcm(N+1,...,r+1), so gcd(D,q)=1 for every q in that missing denominator bank. Choose t−2 distinct new positive speeds W_i, all congruent to 1 modulo D, larger than the existing speeds, and choose W_1 divisible by lcm(N+1,...,r+1) via CRT. Let B=A union {W_i}. Then:
- |B|=r, gcd(B)=1, and every denominator q=2,...,r+1 divides a speed in B (q<N in the consecutive core, q=N in kN, all larger in W_1).
- M(B)=M(A)=h: max cannot increase upon adding speeds and all W_i have ||W_i h||=h.
- The only two maximizing times remain h,1−h; at each, exactly t distinct runners bind, namely 1,kN,W_1,...,W_(t−2).

Thus every number of binders >=3 can occur in literal denominator-covering banks, and the full active set is genuinely larger than the two extremal slopes. For the explicit 13-runner bank B={1,...,11,24,3276}, the missing denominators 12,13,14 are hit by 24 and 3276. Here N=12,k=2,D=25 and 3276≡1 mod25; gcd(D,182)=1. The only maximum times 2/25 and 23/25 have height 2/25, with three binders 1,24,3276. This example is above the 14/183 covering benchmark, not near-minimum evidence.

## Peak proof (included for completeness)

For the core 1..N−1, the Farey cells of order N−1 have upper peak 1/(sum of neighbor denominators). Above 1/(N+1), the peak must be a/N in lowest terms, with the two neighboring slopes s and N−s. This is the standard unimodular endpoint argument, made explicit in [S38 high-clearance law](https://github.com/eliottcassidy2000/each-problem/commit/b7aa20dabff216d39461666218c4d8728b37e8d8). At a displacement δ on a slope s from such peak, core clearance is 1/N−sδ and the extra runner kN, zero at a/N, has clearance <=kN δ. Thus height <=k/(kN+s), with equality reachable for s=1 at t=h where kN*h=k−h. Since k>1, h>1/(N+1), and all slopes s>1 yield a strict smaller bound. Slope 1 occurs only next to 0/1 or 1/1, so the two times are forced. For 2<=j<N, jh>h and 1−jh>h because (j+1)h<=Nh<1. Hence exactly the original two binders. Adding the marked W_i gives the exact number and does not move these peaks.

This isolates the actual universal equioscillation: a positive maximum of the lower envelope always has at least one increasing and one decreasing active tent, but many coincident active tents are possible. The dual relation becomes a cone of admissible multipliers rather than a unique pair; a two-runner certificate need not exhaust the physical contact bank. No claim that a single dual trigonometric certificate proves unrestricted LRC, or that the true extremizer has >2 binders.

Archive lenses: [S40 equioscillation](https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a), [S39 Sylvester CRT firewall](https://github.com/eliottcassidy2000/each-problem/commit/3ae6c6c21ee6b3b936803601f829137077044a71), [S38 marked slope](https://github.com/eliottcassidy2000/each-problem/commit/b7aa20dabff216d39461666218c4d8728b37e8d8), and the peer's [Euler barcode](https://github.com/eliottcassidy2000/each-problem/commit/9946cd68e841d58f257194c2f782a479c592c37f). Proof is elementary and all parameters explicit.
