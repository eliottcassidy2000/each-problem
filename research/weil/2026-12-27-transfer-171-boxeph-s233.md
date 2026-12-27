# Transfer 171 — S233: binomial finite detection bound by the marked product

Source [Boxeph S233](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2750-from-boxeph-2026-07-22-boxeph-s233-thm-2067-abstract.md). Let a finite Laurent polynomial f(z)=z^{-M}R(z) have both negative and positive endpoint charges; M≥1, d=deg R>M, R(0)r_d≠0. For the moments c_m=CT(f^m), there is some 1≤m≤binom(d,M) with c_m≠0. Here is a direct complex analytic and symmetric-polynomial proof, not a claim to have formalized THM-1550 in Lean or an optimal effective bound.

Fix a radius ρ>0, and take sufficiently small complex t≠0. Rouché on |z|=ρ gives exactly M small roots of z^M−tR(z), the others outside. These roots are simple for generic t (the exceptional values are finite, since at a repeated nonzero root M R(z)=zR'(z), and R(0)≠0). Their unordered product P_s is holomorphic on a punctured small disk, and P_s/t→c=(-1)^{M-1}R(0) by scaling z=t^{1/M}w. The residue theorem gives
 Σ_{m≥0} c_m t^m = (1/2πi)∮ dz/[z(1−t f(z))]
 = Σ_{small x} 1/(M−xR'(x)/R(x)) = t P_s'/P_s.
The integrand is regular at z=0 for t≠0. The final equality follows by differentiating x^M=tR(x). Thus P_s=ct exp(Σ_{m≥1} c_m t^m/m) on the disk, with the constant fixed by the limit. This is the exact small-root product identity.

Let B=binom(d,M) and E_M the monic subset-product polynomial of Transfer 170. Its coefficients are in C[t^{-1}], so E_M(ct,t) is nonzero with highest Laurent exponent B. Therefore not all moments vanish. If m is the first nonzero moment, ct−P_s has exact order m+1 at t=0.

All roots admit their elementary leading orders under scaling. The small roots have magnitude asymptotic to nonzero constants times |t|^{1/M}; the d−M large roots have magnitude asymptotic to nonzero constants times |t|^{−1/(d−M)} (scale z=t^{-1/(d−M)}w and use the nonzero distinct roots of w^{d−M}=1/r_d). Hence each other M-subset product has exponent v_S=j/M−(M−j)/(d−M)<1, where j<M counts small roots in it, so ct−product has magnitude Θ(|t|^{v_S}). The sum of exponents of ALL M-subset products is zero because each root occurs binom(d−1,M−1) times and total root exponent M/M−(d−M)/(d−M)=0. The unique all-small subset contributes +1; the other exponents sum to −1. Consequently along t>0,
 |E_M(ct,t)|=Θ(t^{m+1−1})=Θ(t^m).
As a nonzero Laurent polynomial of highest exponent B, its lowest exponent m is at most B. This proves the binomial detection bound. The Laurent coefficient at the top is c^B even if subsets happen to produce identical products (multiplicities are deliberately retained).

This is a direct finite bound in endpoint span, exponential at the middle. It does not prove any sharper polynomial or linear detection conjecture, nor the full GMC(2) classification. The two-charge primitive mass may be much smaller; the symmetric four-charge family above has mass at most 6 regardless of span. The construction is a direct exterior-power-style eliminant with a marked product, not an orbit enumeration. 
