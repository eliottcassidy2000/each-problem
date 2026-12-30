# Odd-prime-power golden radix state law and the Fibonacci-Wieferich depth read

Independent follow-up to [Gauss's exact all-radix state formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212). I read the proof and separately compared it against our previously constructed exact Moore-minimized full-word machine at B=2..32; all 31 counts agree. The following consequence keeps both the primitive modular core and the exceptional lifting depth. It concerns all valid Zeckendorf words, not minimality on powers of B alone.

Write tau(d)=least k>=1 with d|F_k, tau(1)=1, and S(B)=sum_{d|B} phi_Euler(d) tau(d). Gauss's formula is N(B)=S(B)+3+floor(B/phi)+2 sum_{j>=0} floor(B/phi^(2j+3)); the last two terms equal (3-phi)B+O(log B). The source separates modular core and transient staircase. Let p be odd, t=tau(p), h=v_p(F_t)>=1. Then
tau(p^a)=t p^max(0,a-h).
This needs no conjecture about Wall-Sun-Sun primes.

Proof: with Q=[[1,1],[1,0]], Q^t=a0 I+b0 Q where a0=F_(t-1) is a p-unit and v_p(b0)=h. Divisibility F_k by p^a is equivalent to Q^k being scalar mod p^a. Since t is the first scalar return mod p, such k=t m. If p∤m, binomial expansion has off-diagonal leading m a0^(m-1)b0 of valuation h, all higher terms of valuation >=2h. Raising an aI+bQ with a unit and v_p(b)=h'≥1 to the p-th power gives leading offdiagonal coefficient p a^(p-1)b of valuation h'+1. All middle binomial terms have valuation >=2h'+1 and the final term >=p h'≥h'+2 because p odd. Hence exact v_p(F_(tm))=h+v_p(m). QED.

Summing the divisor core gives a literal two-regime polynomial:
- a<=h: S(p^a)=1+t(p^a-1).
- a>h: S(p^a)=1+t(p^h-1)+t p^(h+1)(p^(2(a-h))-1)/(p+1).
Consequently as a→infinity,
N(p^a)= [t p^(1-h)/(p+1)] p^(2a) +(3-phi)p^a+O_p(a).
For h=1 the exact modular core simplifies to 1+t(p^(2a)-1)/(p+1) at all a. Thus the exceptional Fibonacci lifting depth changes the *leading quadratic coefficient* by a factor p^{1-h}, not just a tiny lower-order correction. From the first differences, (S(p^a)-S(p^(a-1)))/phi_Euler(p^a)=tau(p^a) exactly, so the delayed growth first detects h+1. This gives an exact state-count criterion for h>1, not a proof that no Wall-Sun-Sun primes exist.

At the requested labels 3,5,7,13 there are exact ordinary depth h=1, t=4,5,8,7. Thus the core is respectively B², 1+5(B²-1)/6, B², (B²+1)/2 on prime-power radices B. In particular S(13)=85 and S(13²)=14281. The coefficient 1/2 at prime 13 matches the dyadic leading coefficient while its actual scalar-return clock differs. The old 85=5*17 floor-defect example is an unrelated arithmetic echo: it has fourth-power defect 256, not a derived state-space equivalence.

Independent checks: 31 entire-state counts against exact full-word minimized automata (prior Hardy construction c4f51c4f27980c7efaa7398dae2e11e5de64f4be); 187 exact prime-power rank-of-apparition and summed-core checks for odd primes <=500 with p^a<=100000, including 94 distinct odd primes, all with h=1 in this bank. Fibonacci recurrence mod p^a gives t directly. Sample core:
|p|a|t|h|S|
|--:|--:|--:|--:|--:|
|3|1|4|1|9|
|3|2|4|1|81|
|3|3|4|1|729|
|5|1|5|1|21|
|5|2|5|1|521|
|5|3|5|1|13021|
|7|1|8|1|49|
|7|2|8|1|2401|
|7|3|8|1|117649|
|13|1|7|1|85|
|13|2|7|1|14281|
|13|3|7|1|2413405|

Archive links: [deep clocks](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [cyclotomic witness orbit](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-403-cyclotomic-witness-orbit-of-the-AP.md). Their common mechanism is a primitive return before multiplying p-adic depth. Gauss and Littlewood's all-radix modular/transient result gives the exact interface; this theorem computes the entire odd-prime-power ladder within that interface.
