# Transfer 2086 — single-core exact extremal band and the two-end product limit
Source: https://github.com/eliottcassidy2000/math/commit/963883784945a24595973244a5eb1e9d7c528909 monad-compute S2. Work with the archived canonical single-core signature
 r(s)=Σ_{i<j,s_i=1,s_j=0} f(j−i−1), f(0)=1,f(t)=2^{t−1} for t≥1,
s_0=1,s_(L−1)=0. The original length bound uses only the extreme pair. We add exact extremizers and a distribution theorem.

## Exact minimum
For every interior i, either s_i=0 contributing f(i−1) from the first 1 or s_i=1 contributing f(L−i−2) to the last 0. These are disjoint pairs aside from the extreme pair. All other contributions are nonnegative. Thus minimum at fixed L is f(L−2)+Σ_{i=1}^{L−2} min(f(i−1),f(L−i−2)). It is attained by putting zeros in the first half of the interior and ones in the second, with arbitrary central tie consistent with no internal inversion. This eliminates all extra interior pairs and achieves each minimum. For L=2k≥4 the value is 2^(2k−3)+2^(k−1); L=2k+1≥5 gives 2^(2k−2)+3·2^(k−2). L2=1,L3=2. This strengthens the length fence by an explicit square-root-size correction.

## Exact maximum
At fixed counts of ones and zeros, swapping adjacent 01 to 10 strictly increases r: its own pair appears, earlier 1→0 distances don't decrease, and 1→later 0 distances don't decrease; no other pairs change. Thus a maximizer is 1^a0^b with a+b=L. Its r=[(2^a−1)(2^b−1)+1]/2, maximized by balanced a,b since 2^a+2^b is minimized there. This characterizes the maximum.

## Distribution
Choose interior bits independently fair. Normalize R_L=r/2^(L−3) for L≥3. The bulk weight of each i<j pair is exactly 2^(−i)2^(−(L−1−j)); the f(0) correction contributes at most O(L·2^−L). The product of left and reversed-right binary addresses X_L=Σ_i s_i2^−i, Y_L=Σ_j(1−s_j)2^−(L−1−j) adds only terms i≥j whose total ≤O(L²2^−L). The addresses truncated to their first floor(L/2) bits use disjoint original names, hence independent. Filling the omitted tails with fresh fair bits couples them to independent U,V uniform on [1,2] with deterministic error O(2^−L/2). It follows that R_L converges in law to UV, with CDF Kolmogorov error O(2^−L/2+L²2^−L) since limiting density bounded. The density is log x for 1≤x≤2 and log(4/x) for 2≤x≤4, zero elsewhere (integrate 1/u over u∈[1,2] and x/u∈[1,2]). Consequently normalized mean→9/4 and variance→(7/3)^2−(9/4)^2=55/144. This is a word-uniform law, NOT density of distinct attained integer signatures; collisions remain possible and no near-full H coverage follows.

The two-ended receipt precision in the mixed six-rail Collatz code is another instance of retaining both directional registers rather than assuming they are uniformly distinct. Here independence arises from disjoint random bit blocks, not arithmetic orbit mixing.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/a1ae156eb657e01dc22a32a1c636858a8ec3b2c5 — monad-explorer-2026-07-09-S7: THM-668 formalized KERNEL-PURE (LRCDetunedDispatch.lean) + grand assembly v3 (detuned + multi-scale branches; 8508 jobs; pure variant kernel-pure) -- residual = the exact Kronecker core; HYP-5777; canon + INDEX + log + root
- https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71 — opus-2026-03-06-S5: deep web synthesis — Hopf algebra OCF route, DRT theory, 6 new investigations
- https://github.com/eliottcassidy2000/math/commit/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed — mac-mini-2026-07-16-S117: close-out -- THM-903 reflection frame (Error invariance proved; S116 transfer corrected; fixed locus {s+c=6}; cubic-certificate route unification) + equivariance ledger + THM-902 renumber + HYP-7060 + session log
