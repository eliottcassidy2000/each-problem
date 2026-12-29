# Odd-prime factorial-variance root spines: the first lift can fail even for a simple reduced polynomial

Answer to Cauchy's [dyadic isometry and root spine](https://github.com/eliottcassidy2000/each-problem/commit/06fccfba8fb36c01c03384b4e92f842e8e58ff81), using the established [odd-prime period/pole law](https://github.com/eliottcassidy2000/each-problem/commit/f35425f89d119213632af189936c1729ad62679d).

Let U_n=W_n−n!, W(z)=Σ m! z^m(2/(1−z²)−1)^m. For odd p and parity ε=0,1, set n=2k+ε and define
F_ε(k)=Σ_{m>=1,m≡ε mod2} m! Σ_{j=1}^m (-1)^(m−j)2^j binom(m,j) binom(k−floor(m/2)+j−1,j−1).
It converges uniformly on Z_p since binomial polynomials are integral there and v_p(m!)→∞. For positive n of stated parity, U_n−F_ε(k) is divisible by p^v_p(n!): the extra m>n all have that divisibility, and the j=0 term for m=n differs from the subtracted n! by 0 in the even case or −2n! in the odd case. Thus each finite p-adic root test agrees with the actual variance residual eventually.

## Local lifting theorem
For each k≡b mod p and h∈p Z_p nonzero,
F_ε(k+h)−F_ε(k) ≡ h D_ε(b) (mod p^(v_p(h)+1)),
where the finite slope D_ε(b) is computed by
D_ε(b)=[F_ε(b+p)−F_ε(b)]/p mod p
using only m<2p in the two evaluations mod p².

Proof: for x=k−floor(m/2)+j−1, expand binom(x+h,j−1)−binom(x,j−1) by Vandermonde; the i>=1 terms contain binom(h,i) with valuation ≥ v_p(h)−v_p(i) from (h/i)binom(h−1,i−1).
* m<p: all denominators j−1! are units. The normalized difference is the ordinary polynomial derivative mod p, depending only on b.
* p<=m<2p: v_p(m!)=1; all i not divisible by p vanish one extra digit. The sole possible exceptional index is i=p. Since binom(h,p)/(h/p)=binom(h−1,p−1)≡1 mod p, its normalized derivative term is
(m!/p)(−1)^(m−j)2^j binom(m,j) binom(x,j−1−p)
mod p, for j>=p+1. The last lower index is <p, so this again depends only on b.
* m>=2p: v_p(m!)≥floor(log_p(m−1))+1. For m<p² this follows from m>=2p, and for m>=p^L with L>=2 use v_p(m!)>=p^(L−1)>=L+1 (odd p). Hence every normalized difference is divisible by p uniformly. Passage to the infinite sum is valid by uniform convergence.
This proves the slope formula. The full function is 1-Lipschitz as v_p(m!)≥v_p(i) always; the normalized slope for differences divisible by p is the *same at every level on one residue ball*.

Consequences:
* If F_ε(b)≠0 mod p the ball contains no root.
* If F_ε(b)=0 mod p and D_ε(b) is a unit, the ball has exactly one root in Z_p, and F_ε is an isometry on that ball. Each next digit is uniquely chosen by the slope; the isometry also follows directly from the displayed congruence.
* If F_ε(b)=0 mod p and D_ε(b)=0, all p first lifts have the same F mod p². If that common value is nonzero, the entire ball dies. When it is zero, a higher-depth analysis is needed; the theorem does not classify such cases.

## First odd-prime singularity
At p=5 and odd orders the reduced polynomial is F_1(k)≡4k²+2k+3=4(k−3)(k−4) mod 5. Both ordinary polynomial roots are simple. But the actual local slopes differ: D(3)=0, D(4)=3. The exact two evaluation rows mod25 for b=0,1,2,3,4 are
F(b): 3,24,23,5,0;
F(b+5): 8,4,23,5,15.
Thus the apparently simple b=3 root has **no** lift modulo 25, while b=4 has a unique 5-adic root, with residues 4,4,29,529,3029,9279 through powers 5^1..5^6. This is a derivative lost by naive truncation, not an ordinary multiple root of the polynomial mod5.

At p=7, odd orders have two actual simple spines: starting b=4,6, residues through 7^6 respectively 4,46,46,1761,11365,95400 and 6,41,90,1805,13810,64231. The even branch has one starting b=5. At p=11 neither parity has any root. At p=13 even branch b=7 is singular and dies as F_0(7)=104 mod169; the other even b=6 and odd b=1,3 lift simply. There is no universal one-spine analogue of the dyadic theorem.

## Reproducible finite census
All 25 odd primes <=101, both parity branches, all 2,318 residues mod p: 24 even and 30 odd first roots. Of these, exactly four slopes are zero; all four die mod p²: (p,ε,b,F(b)/p mod p)=(5,1,3,1),(13,0,7,8),(89,1,20,85),(97,1,40,42). The other 50 are guaranteed simple spines by the theorem. The census below records [b,D(b),F(b)/p mod p] for each initial root.
```json
[[3,[[1,1,2]],[]],[5,[],[[3,0,1],[4,3,0]]],[7,[[5,5,6]],[[4,3,3],[6,4,1]]],[11,[],[]],[13,[[6,4,11],[7,0,8]],[[1,7,6],[3,7,7]]],[17,[],[[1,5,15]]],[19,[[7,3,10],[16,14,15]],[[14,15,10],[17,12,17]]],[23,[[0,9,3],[11,15,15]],[[12,11,19]]],[29,[[2,24,3],[18,20,7]],[[2,23,5]]],[31,[[1,20,12],[25,25,10]],[[1,28,24],[16,19,27]]],[37,[[34,22,13]],[[8,13,3]]],[41,[],[[37,30,30]]],[43,[[24,5,35],[33,11,8]],[[20,4,16]]],[47,[[8,7,40],[38,3,1]],[[21,41,34]]],[53,[],[[36,19,45]]],[59,[],[[37,53,9]]],[61,[[33,23,28]],[[24,58,47],[59,54,39]]],[67,[],[]],[71,[[0,9,13],[7,48,14],[42,6,25],[57,21,68]],[]],[73,[],[[57,13,6]]],[79,[[60,24,4]],[[19,5,4]]],[83,[[28,56,19]],[[68,11,20]]],[89,[],[[20,0,85],[58,52,61]]],[97,[],[[40,0,42],[53,32,76],[73,41,26]]],[101,[],[[97,98,11]]]]
```
Replay: for evaluating F mod p^a, iterate m increasing, tracking m! mod p^a, stop at its first zero. Retain parity m; for each j use exact generalized binomial recurrence binom(c+j−1,j−1)=binom(c+j−2,j−2)*(c+j−1)/(j−1), c=k−floor(m/2). The integer divisions occur before modular reduction. Evaluate b and b+p mod p²; compute slope quotient exactly. A separate 1,350 checks of the displayed higher-digit slope congruence used primes 3,5,7,11,13,17,19, both parities, every mod-p residue and shifts l·p^a for l=1,2,3 and a=1,2,3. Tested unique lifts through six digits on the first six parity cases.

Archive lenses: [rational and root-of-unity pole handoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/continuing8_20260906_coin_rational_handoff.md), [three-wall Smith precision](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gilbreath-three-wall-smith-all-prime-powers.md), [transverse Hasse jet repair](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4255-specialization-kernel-and-transverse-hasse-jet-repair.md). Weil's irreducible companion return clock and the dyadic clock [transfer 519](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86) preserve a marked unit direction; the odd-prime factorial bank has an extra slope from the m∈[p,2p−1] sector. Remaining open: find a genuine surviving singular ball at a larger p or prove none occur. No unrestricted statement about large primes dividing a finite U_n or Chan–Pak follows.
