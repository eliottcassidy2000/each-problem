# Critical composition-square gain in the cycle product: high floor need only B ≳ q log k

This combines Hadamard's new composition-square bound (denominator binom(L,r+1)+2 binom(L,r+2)) with the [full rail product](https://github.com/eliottcassidy2000/each-problem/commit/51f142937d29c5edc555a4b7f822f3fd8c428dff). The former used B≫kq to pass from excess height to product; here a split on occupancy gives the extra logarithmic factor already for B≥q O(log k).

Consider a distinct positive odd k-cycle with mean outgoing accelerated valuation λ=n/k. Let W be the r valuation labels immediately preceding a uniformly marked odd vertex, q=3^r. The word determines its destination residue mod q, by killing the initial coordinate in r affine steps. Let p_w be the fraction of marked vertices with word w and m_w=kp_w. Every such group has distinct odd vertices, spaced by at least 2q. Groups are disjoint even if multiple words map to the same residue.

Choose integer L=ceil(λr)+2, wgt(w)=(L−sum W_j)_+, Wmax=L−r, and D=binom(L,r+1)+2 binom(L,r+2). Then E wgt>=2 by E sum W_j=λr, and sum of wgt(w)^2 over all positive compositions is exactly D (expand u²=u+2 binom(u,2) and hockey-stick sum). Assume D<=k/2 and B>=q max(2,Wmax).

**Finite theorem.** Writing f(x)=log(1+1/(3x)), the actual cycle product satisfies
```
log product <= k f(B) − kq/(24B²).
```
Proof: for group occupancy m, the full rail loss estimate bounds its average loss by
(1/[2(3+1/B)B])·q(m−1)/(B+q(m−1)).
Separate high word groups with m>B/q from low ones. Let θ be marked mass of high groups.
1. If θ>=1/Wmax, high groups have q(m−1)>B/2, so average loss≥1/(24B) (B≥1). Total loss≥k/(24B Wmax)≥kq/(24B²).
2. Otherwise high groups contribute <1 to E wgt (because wgt<=Wmax), and low groups contribute ≥1. Cauchy gives Σ_low p_w²≥1/D≥2/k. Therefore Σ_low p_w(m_w−1)=kΣ_low p_w²−Σ_low p_w≥1. For low groups q(m−1)<=B, so their average loss≥q(m−1)/(16B²). Summing gives loss≥kq/(16B²), stronger than claimed.

Thus the gain is retained whether the composition collisions spread out or concentrate in one oversized group. No approximation, Jensen, or independence of parity words is needed.

When λ→log_2 3, write G=λ logλ−(λ−1)log(λ−1). Stirling gives D=Theta(exp(rG)/sqrt(r)) uniformly for λ in a compact neighborhood of log_2 3. Choosing r=floor((log k+0.5 log log k−C)/G) for a sufficiently large absolute constant C yields D<=k/2 and q=Theta(k^(log 3/G)(log k)^(log 3/(2G))). Wmax=O(log k). Thus the new necessary product subtraction is Ω(k^(1+log3/G)(log k)^(log3/(2G))/B²) whenever B>=C' q log k. This improves on the B≫kq premise for the same composition-square gain. If λ varies, use its actual G in the exponent; no unproved uniform period-to-floor relation is asserted. The inequality remains a conditional height/period bound, not an exclusion of all nontrivial cycles.