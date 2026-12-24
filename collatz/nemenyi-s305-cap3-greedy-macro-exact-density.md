# Cap-three greedy mixed Collatz has an exact iid macro law and exponentially small first-drop failure density

Pass 321, S305 (2026-11-13). Source [cap-four exact cylinder proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/CAP4.md). The concurrent cap-three depth-51 hostile demonstrates why uniform bounded descent is difficult. Here we derive an exact **density** law for a specific deterministic cap-three policy, distinct from that worst-case question. Both signs may be chosen; no ordinary Collatz conclusion.

For odd positive n choose the unique sign s≡n mod4 having v2(3n+s)≥2. If this valuation is 2 or 3, use that odd step and end the macro. If ≥4, take the opposite sign (valuation1) and then at the resulting odd y take its high sign: this second step has valuation exactly2. Indeed n≡5 or11 mod16 in the ≥4 case. At n≡5 take minus, giving y≡7 mod8, then minus again; the macro is (9n−5)/8. At n≡11 take plus, giving y≡1 mod8, then plus again; macro (9n+5)/8. Every arithmetic macro thus uses at most two odd steps and no valuation >3.

For a uniform positive odd residue in the natural-density sense (equivalently Haar measure on odd Z2), macro types are independent with distribution
   type A: one a=2 edge, slope 3/4, probability 1/2 (n=1,7 mod8);
   type B: one a=3 edge, slope 3/8, probability 1/4 (n=3,13 mod16);
   type C: a=(1,2) pair, slope 9/8, probability 1/4 (n=5,11 mod16).
Proof: on each of the six shown cylinders the output is an affine map with odd numerator slope and denominator 2^A, where the cylinder's precision is A+1. It maps that cylinder bijectively onto the odd 2-adic integers, preserving normalized Haar measure. In particular the next macro bits are independently uniform, even conditioned on the entire earlier macro transcript. All statements concern finite cylinders and transfer to natural density for positive integer n. The conditional branch with a≥4 is never applied as an actual long-valuation step.

## Exact slope first-hit density

Let u_K denote the probability all first K macro-boundary products of slopes exceed 1. Inside a type C macro, the initial 3/2 slope expands, so no earlier slope drop is missed. Equality to1 at positive depth is impossible (positive powers of 3 vs 2). Use an integer DP on type counts (a,b,c), starting (0,0,0) mass 1, multiply each new type by 2,1,1 respectively; retain only states
       3^(a+b+2c)>2^(2a+3b+3c).
Sum after K and divide by 4^K. This counts every ordered prefix with exact independent weights. Exact numerators at K=1,2,3,4,5,6,10,16,24,32 are
1,1,1,3,5,7,88,8142,2374701,1722079060.
At 32 macros the failure mass is approximately 9.33540929e−11, a density statement, not a uniform bound. Independently exhaust all odd residues modulo 2^(3K+1) for K=1..5, apply the actual two-sign strategy, compare slope threshold at each prefix. The surviving counts are 2,4,8,48,160 out of 8,64,512,4096,32768 respectively; they agree with the DP. No random simulation.

For real positive inputs, the intercept need not be dropped from the theorem: at a fixed K, every at-most-2K-step word has p=3^ell, A≤3K and |b|<2^(3K)3^(2K)/2 in (pn+b)/2^A (sum the prefix sign contributions). Beyond n>that bound +12·2^(3K), every strict slope drop gives an actual strict drop, every strict slope expansion remains above start, and every visited odd endpoint exceeds12. The source's bad-ladder classification therefore excludes 7 and21 in the selected reverse ladders. Thus u_K is also the exact limiting density of failure to find an actual hole-safe first drop using this policy within K macros (at most 2K odd steps). The optimal unrestricted mixed cap-three search can only do better. This says nothing about the worst remaining individual cylinder.

## Rigorous rate

For any θ>0, Markov on the final slope product yields
  u_K ≤ F(θ)^K,
  F(θ)=0.5·(3/4)^θ+0.25·(3/8)^θ+0.25·(9/8)^θ.
At θ=4 this is (4617/8192)^K exactly. Moreover lim u_K^(1/K)=rho=min_(θ≥0) F(θ)≈0.5633772484, θ*≈4.139637534. For the lower exponential rate, tilt the three probabilities by multiplier slope^θ*/F(θ*); mean log slope then zero. Round the tilted proportions to integer type counts with total K, changing O(1) counts from a negative-log type to the positive-log type if needed to ensure final log sum nonnegative. The resulting fixed-type probability under the original distribution is exp(K log rho+o(K)) by multinomial Stirling, since the log-slope sum is O(1). For any word of nonnegative total log sum, a cyclic rotation starting at a minimum partial sum stays nonnegative throughout; rotations preserve iid probability. Therefore the prefix-survival probability is at least 1/K times the nonnegative-total probability, which supplies the same exponential lower rate. Upper/lower agree. This avoids any claim of an exactly arithmetic independent real walk for an individual integer.

Historical connections: S304 three-step signed macro, earlier ZRC shifted-fuel first-hit ballot law, S294 fixed-v valuation layers, S292 independent port stopping instead of a union bound, Hadamard's named mod9 guarded inverse potentials. The independent finite-cylinder macro is an arithmetic density control; the cap-three uniform boundedness question remains open and neither single-sign Collatz conjecture nor physical tournament descent is proved.