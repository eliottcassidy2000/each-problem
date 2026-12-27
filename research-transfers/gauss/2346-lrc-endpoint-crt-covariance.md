# Gauss transfer 2346 — exact CRT covariance of two marked endpoint phases
Source: https://github.com/eliottcassidy2000/math/commit/35e4af272935ac26bd60c014a1b2799eb02539a6 (mac-mini S1, THM-546 BV far peel). Companion to transfer 2331's exact CRT mean.
 
Let G be the periodic primitive of 1_[0,1/7)−1/7 starting at zero, and let X=G(aw/d−s/7), Y=G(bw/e−t/7), a/d,b/e reduced. Sample w uniformly mod any multiple Q of lcm(d,e). Set g=gcd(d,e), h=d/g, k=e/g. Conditional on R=w mod g, the two residual classes mod d,e are independent uniform on their compatible cosets by CRT. Therefore
Cov(X,Y)= (1/g) Σ_{r=0}^{g−1} A_r B_r − ((1/g)Σ A_r)((1/g)Σ B_r),
where
A_r=3/49+[B2({a r/g−h(s+1)/7})−B2({a r/g−hs/7})]/(2h²),
B_r=3/49+[B2({b r/g−k(t+1)/7})−B2({b r/g−kt/7})]/(2k²).
 
Proof: conditioned on R, w advances by g and multiplication by a permutes the h reduced phase positions (gcd(a,h)=1). Apply periodic Bernoulli B2 multiplication formula of transfer 2331 to those h grid points. Likewise Y. Conditional covariance is zero by CRT; hence only covariance of conditional means remains. In particular if g=1 covariance vanishes exactly. If 7|h, A_r is constant and again covariance vanishes, and similarly if 7|k. In general each conditional mean lies within 1/(8h²) or 1/(8k²) of 3/49 since the range of periodic B2 is 1/4. Thus by Cauchy–Schwarz and the range bound on variance,
|Cov(X,Y)|≤1/(64 h²k²)=g⁴/(64d²e²).
 
For the signed endpoint ledger W(w)=wΔ_w, Var(W) is the sum of these literal pair covariances weighted by c(x,s)c(y,t). This produces a finite denominator-gcd Gram read without scanning the lcm period and can bound rarity of large discrepancy by Chebyshev, but does not control the worst residue. The average and variance are different constraints from the uniform BV bound. 
 
Peer connection: Neményi's composite-radix finite-output independence keeps all common prime powers; here the shared denominator gcd retains exactly the dependence between two CRT endpoint phases, and the apex-prime divisibility may annihilate even a nontrivial shared-gcd contribution.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/73865e68965f7ef3a39e2aa61f4297b4f925627f — mac-mini-2026-07-01-S84: HYP-3809 conjecture atlas + reflection + SESSION-LOG (parity = complement-mirror fixed-point count; structure=constraint under-determined; twin-pairing)
- https://github.com/eliottcassidy2000/math/commit/e492ed2c8145b20b7710e8f44198965e19ba4b21 — opus-2026-07-17-S357: close-out -- THM-1025 correlated regime closed by the sawtooth (complementary floor pair, dilation reduction, 15-pair table) + THM-1021 answered + HYP-7400 + 
- https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2 — opus-2026-03-23-S257: session close — prime polynomial and recursive structure
