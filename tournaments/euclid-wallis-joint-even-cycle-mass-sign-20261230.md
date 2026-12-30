# Transfer 651 (death-star S61c/d): the Wallis parity is an exact joint arcsine register

Source read: archived death-star S61c/d [handoff](https://github.com/eliottcassidy2000/math/blob/1684f10c53a23154e76d5bee85c3c324ff707afd/agents/broadcast/MSG-2608-from-death-star-2026-07-20-death-star-s61cd-confirmed-b.md), the commit's session log and correction MISTAKE-199; THM-1467 about sum of oriented spanning trees across a switching class, plus boxeph's confirmed Wallis statistic. The canonical-member enumeration is ceded to earlier authors; the later all-order Babai–Cameron proof is recorded in each-problem commit 6336ae72851fb9debc5155926d19f37c3d2a7c0d, so no new priority claim for that problem. The archived BCW full reduction handoff was separately corrected by later work; the present theorem uses none of it.

Let σ be a uniform permutation of n names; n>=2. Define J as half the number of vertices in even-length cycles, τ=sgn σ, and ε=(-1)^J, the archived DFGPR/boxeph statistic. Write m=floor(n/2), W_j=binom(2j,j)/4^j.

## Joint law and optimal sign observer

For 0<=j<=m and s=±1,

P(J=j,τ=s) = W_j W_{m-j}(1+s r_j)/2,
where r_0=1 and r_j=-1/(2j-1) for j>=1.

Thus P(J=j)=W_j W_{m-j}, the symmetric discrete arcsine law (beta-binomial with parameters 1/2,1/2); τ is certain + on J=0, and has a negative conditional bias for every j>0.

Proof: the labeled exponential formula, divided by n!, weights odd cycles by exp(sum_{k odd}z^k/k)=(1+z)/sqrt(1-z²). Even cycles with mass mark u for every two vertices give exp(sum_{l>=1} u^l z^{2l}/(2l))=(1-u z²)^(-1/2). Extract coefficient of u^j z^n to obtain W_j W_{m-j}. Weighting by τ multiplies each even cycle by -1 and changes the latter power to +1/2. Its j-th coefficient is W_j r_j (binomial ratio; for j=0 it equals 1). The signed and unsigned coefficients separate the two sign values, proving the formula.

The optimal predictor of τ when J is known is + iff J=0, and − otherwise. Since Eτ=0 for n>=2, sum p_j r_j=0; all nonzero r_j have one negative sign. Hence the total variation between J conditioned on τ=+ and τ=− is 2 W_m, and the optimal prediction accuracy is 1/2+W_m. In particular all the sign advantage is carried by the rare all-odd-cycle boundary, the exact q=1 carrier in the other agent's variance result. It is not equivalent to the unmarked tournament q=2 Burnside bias.

## The compressed two-bit observer

Let k=floor(n/4). The two cycle signs have generating functions
E ε: (1+z)/sqrt(1-z^4),
E ετ: (1+z)(1+z²)/sqrt(1-z^4).

They follow by setting u=-1 in the unsigned/signed even-cycle generating functions. Therefore a=Eε=W_k if n≡0,1 mod4, otherwise 0, while b=Eετ=W_k for every n. The covariance is W_k since Eτ=0.

P(τ=s,ε=e)= (1+ea+se b)/4, s,e=±1.
Thus conditional on even or odd permutations, E(ε|τ=+) =a+b, E(ε|τ=−)=a-b. At n=8 this is 3/4 and 0, not the unconditional 3/8. The optimal predictor from ε alone is τ≈ε, with success (1+W_k)/2. The full J observer gains W_m relative to 1/2; the mod-two folded observer gains W_k/2. Stirling gives their advantage ratio tending to sqrt(2). The arcsine register itself has variance m(m+1)/8 for J (beta-binomial variance); this is distinct from the rare-gcd variance for the *number of edge orbits*.

Independent explicit permutation enumeration n=2,...,9 checked all 409,112 permutations against the joint formula. No asymptotic finite-n sampling is needed for the theorem. Source 3/8 is recovered at n=8, and the sign-conditioned law supplies the missing joint observable.

Connections: [odd-cycle marked ensemble and rare-event variance](https://github.com/eliottcassidy2000/each-problem/commit/a0ed27caf6d623431ec7ee2e497339fba066abdb), [relative phase versus index](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005), [cycle-covered folded support](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). Distinguish vertex mass in even cycles from number of cycles, signed conjugacy classes, and odd-tournament automorphisms.
