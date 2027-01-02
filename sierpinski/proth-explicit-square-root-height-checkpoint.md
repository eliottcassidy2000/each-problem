# Explicit square-root height fence and an executable Proth checkpoint

AI-assisted proof. Builds on [fixed-carry positivity](https://github.com/eliottcassidy2000/each-problem/commit/d8ab4fc8b5702b08efd15061897f46f6daee4b79) and [Euler's direct ratio audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798872582229079). No prime witness.

For odd noncube k>=3 put L=ceil(log2(2k)). Assume n>=10000L and N=k2^n+1 composite. Let h=v2(p−1) for any proper nontrivial divisor, d=n−3h,r=4h−n, so n=4d+3r. Then an explicit safe bound is
    4h <= n + max(40L, floor(sqrt(Ln/2))+5L+1).
(The integer square root can be implemented by testing 2s²<=Ln.)

Proof. For r<=40L nothing is needed. For r>40L the previous [5/19 fence and actual carry chart](https://github.com/eliottcassidy2000/each-problem/commit/2eb9f0308ca8e378bc476ca0a7852c84f480341a) imply d>=4r−100L>r. Its smaller coefficient a<=2kU, with U=2^d and t=2^r, yields c=(a³−kU)/(1+a tU)>0 because t>4k and the excluded k noncube; c,z odd, a z=c+kU, a²=tUc+z, cz²<4k²U/t. Thus the corrected Cassini chart applies. S=t z²−2k>=tz²/2, S>4k. Binet roots have λ_-<=4k²/(t z²)<=2^(2L)/(t z²), A<=2U. For each positive u_j, u_(j−1)>u_j/λ_-. If u_(j+1)=−w<0, then
    w<=4 k^(2j) z/(t u_j).
If t>8 k^(2j+1), the initial integer bound u_j>=1 gives w<z/2. The marked congruence w≡k u_j mod z and opposite parity imply u_j>z/(2k), hence w<8 k^(2j+1)/t<1. Zero excluded when d>v2(j+1). Hence choose J=floor((r−4)/(2L)), positive here. For 1<=j<J, t>8 k^(2j+1) and d>v2(j+1). Induction gives u_J>=1. Binet yields
    1<=2U[2^(2L)/(t z²)]^J,
    d>=J(r−2L)−1 >= r²/(2L)−3r.
The last follows from J>=(r−4)/(2L)−1 and L>=3. Thus n>=2r²/L−9r, so r<sqrt(Ln/2)+9L/2 (quadratic formula). This is covered by the displayed integer bound. It applies to all proper divisors, under the supplied previous explicit 5/19 theorem and its chart derivation.

**Primality checkpoint.** For a given k,n define H=floor((n+max(40L,isqrt(floor(Ln/2))+5L+1))/4); cap H at n−1 only if the uncapped H<n. When the bound gives H<n, for any unit a modulo N, if a^(N−1)=1 but a^(k2^H)≠1 mod N, then N is prime: if composite every prime-power factor has 2-primary unit order at most 2^H; the Fermat return constrains its odd part to k; CRT would force the early checkpoint to be 1. For an actual prime the fraction of units with the checkpoint nontrivial is exactly 1−2^(H−n), as follows from the cyclic group of order k2^n. A Jacobi −1 base returning to 1 at the checkpoint certifies compositeness immediately. These are deterministic consequences (the fraction is a group census, not a model of candidate primes). For example at n=1,000,000, all five coefficients have L<=18, H<251000. No new candidate is certified prime by this theorem alone.