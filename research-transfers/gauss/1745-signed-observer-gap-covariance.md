# Transfer 1745 — exact signed observer-gap second moments

Source https://github.com/eliottcassidy2000/math/commit/fe62f3b64f480a5943ae0cd39ea996aa01dfccee (S516/THM-384). Status: exact full-period two-side law for integer speeds, not pointwise forcing.

At threshold λ=1/n, away from the finite contact/tie times, let R_v(t)=1[0<{vt}<λ] and L_v(t)=1[1−λ<{vt}<1]. The two adjacent gap flags are long iff respectively all R_v=0 and all L_v=0. Ties need separate closed tests as in THM-384. Define unsigned blocker X_v=R_v+L_v and signed imbalance Y_v=R_v−L_v. Their means over t∈[0,1] are 2λ and 0. For v,w positive integer speeds write a=v/g,b=w/g,g=gcd(v,w), and B_2(x)={x}²−{x}+1/6. Then the exact covariances are
Cov(X_v,X_w)=[B_2((a−b)λ)−B_2((a+b)λ)]/(ab),
Cov(Y_v,Y_w)=2 min(||aλ||,||bλ||)/(ab),
Cov(X_v,Y_w)=0.
In particular the signed covariance is strictly positive iff n divides neither reduced speed. Unlike the signed covariance, the unsigned one can be negative, according to the two residue signs. This distinguishes the physical two sides rather than treating their obstruction counts as independent.

Proof. For R_1, Fourier coefficients for nonzero k are c_k=(1−exp(−2πikλ))/(2πik); for L_1 they are c_(−k). Matching integral frequencies between v and w gives only multiples bℓ,aℓ. Since the Fourier series product is absolutely summable here, the standard cosine identity Σ_{ℓ≥1} cos(2πℓx)/ℓ²=π² B_2(x) yields
Cov(R_v,R_w)=[B_2(0)−B_2(aλ)−B_2(bλ)+B_2((a−b)λ)]/(2ab);
Cov(R_v,L_w)=−[B_2(0)−B_2(aλ)−B_2(bλ)+B_2((a+b)λ)]/(2ab).
Reflect t→1−t exchanges the two sides, proving mixed signed/unsigned covariance zero. Sum and difference give X covariance as above and Y covariance with numerator 2B_2(0)−2B_2(aλ)−2B_2(bλ)+B_2((a−b)λ)+B_2((a+b)λ). This expression is invariant under independently replacing either fractional part by its reflection. Put u=||aλ||≤w=||bλ||≤1/2 without loss. Expand the quadratic pieces for w−u and w+u to obtain exactly 2u. Thus the stated min kernel is literal, not a bound.

For totals X=Σ X_v, Y=Σ Y_v, their covariance is zero and Var(Y)=Σ_{v,w}2 min(||aλ||,||bλ||)/(ab); in particular same-side imbalance accumulates positively except the exact divisibility holes. The underlying time functions remain dependent; zero covariance of X and Y does not prove independence or a source hit.

Replay: n=3..16, 1≤v≤w≤14. Grid Q=n lcm(v,w). Cut at (nj+k)Q/(nv) for k=0,1,n−1,n and similarly w. Evaluate signed indicators at each exact doubled midpoint, sum integer interval masses for X_vX_w,Y_vY_w,X_vY_w; cross-multiply by n² ab or n ab with polynomial residue numerators. 1,470 exact checks agreed. This is a full-period law and does not capture isolated equality source hits.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05 — opus-2026-03-22-S155: EXACT OCR(7) — 13 primes in denom, supersingular DISPROVED, 8 new primes, tournament primes INFINITE in OCR sense
- https://github.com/eliottcassidy2000/math/commit/61c81d5b5886eebaa0121d5b57fcba548cdb1174 — opus-2026-10-13-S30: close-out - audit applied (MISTAKE-603: lines vs geodesic vertices, cocycle form for p >= 5, depth-0 proof, sizes 529, signed colours, attributions, readings, MISTAKE-602 mechanism), line classification script, note section 9, letter
- https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1 — opus-2026-06-02-S568: even-n LRC proof program — floor-tight-transversal target, unified + verified n=4..14, n+2-uniform 3-branch route (HYP-2093)
