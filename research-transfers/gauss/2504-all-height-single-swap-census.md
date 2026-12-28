# Transfer 2504 — an all-height single-swap census via explicit punctured-AP witnesses

Source: mac-mini S56, https://github.com/eliottcassidy2000/math/commit/f3e5dacce8b060d6943cae808466d7dfc172ca72. The proposed cutoff 2(q−1) for tight one-swaps had only bounded evidence. Here is a rigorous all-height reduction for every punctured AP, including its previously troublesome low half, and an exact q=14 census.

Let B={1,…,q−1} minus r. If 2r≥q, take phase t=1/r: since no other multiple of r is in B, clearance is ≥1/r>1/q (for r≥2; q≥4). If 2r<q, choose D≥q+r minimal coprime to r; certainly D≤q+2r−1≤2q−2 by choosing D≡1 mod r (for r=1 simply D=q+1). Let t=k/D with kr≡1 mod D. No speed in B has residue 0 or ±1 at this phase: the only integers in [1,D−1] mapping to ±1 are r and D−r≥q. Hence clearance ≥2/D>1/q. This is a direct lower-bound witness for every missing position.

Write h=1/q, V=max B and witness clearance ≥j/D, where j=1 in the high half, 2 in the low. The open interval of radius (j/D−h)/V is strictly B-safe by Lipschitz continuity. A new speed w has bad components of length 2h/w even when the bad arcs are closed. If w>VD/(jq−D), the entire open interval cannot lie in one bad component; a strictly safe time exists. This caps every possible non-strict single swap by O(q²), not the conjectured linear bound, but is proved and needs no equidistribution.

At q=14 choose the above smallest D, test every new speed 14≤w≤floor(VD/(jq−D)). For each test, enumerate t=a/(s+s') over unordered distinct speeds s,s' and 1≤a≤floor((s+s')/2); if M>h a strict witness occurs at such a point by the opposite-slope argument, or at h=1/2 which is also a pair-sum phase (all speeds odd). Test q*min(s*a mod d,d−s*a mod d)>d for every s. The 365 exact tests leave only r=12,w=24 without strict witness. The already accepted GW exact upper bound then gives equality. Table (r,D,k,j,upper):
1,15,1,2,15; 2,17,9,2,20; 3,17,6,2,20; 4,19,5,2,27; 5,19,4,2,27; 6,23,4,2,59; 7,7,1,1,13; 8,8,1,1,17; 9,9,1,1,23; 10,10,1,1,32; 11,11,1,1,47; 12,12,1,1,78; 13,13,1,1,156.
This proves the AP/GW single-swap classification at every height, not general tightness rigidity. Co-finite residue support does NOT imply a literal single-swap speed set; many lifts can preserve residue support.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/11b49814c792dda6e82fc5fad361bf41258578ec — hyperbola witness: a fixed positive margin converts large-scale uncertainty to a finite check
- https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65 — diameter floor: retain the physical span as the Lipschitz price
- https://github.com/eliottcassidy2000/math/commit/4dd0bebaa377311ce1f6e7d571c2cc024724ae17 — adaptive-split measure floor: a safe collar yields an explicit new witness without assuming independence

## Cross-thread extension: explicit repetition height tariff for the reversible ballot bank
Parmenides' distinct-factor bound used physical height and congruence modulo D^L; one can also read a sharp divisibility obstruction for a literal repetition of a macro word. Write one macro step x→(Mx+B)/D with gcd(M,D)=1, and suppose a length-k exact offset word repeats m consecutive times starting at x. Its composite is x→(M^k x+C)/D^k. Differences Δ_j between successive word-boundary states satisfy Δ_j=(M/D)^{kj} Δ_0. If the returns are nonfixed, integral final Δ_{m−1} forces D^{k(m−1)} | Δ_0. With 0≤B≤Bmax and β=Bmax/(M−D), the bound Δ_0≤(ρ^k−1)(x+β) follows by composing the affine upper bound. Consequently
m≤1+floor(log_D((ρ^k−1)(x+β))/k).
For the gap bank use signed offset absolute bound and β=max|δ|/(M−D), giving |Δ_0|≤(ρ^k−1)(x+β) for positive x. This is independent of phase density and excludes long powers below a concrete height; it does not bound the complexity of an arbitrary nonperiodic trajectory from above. In the 19-step ballot bank D=524288, M=531441, so even two copies of a k-block word require x+β≥D^k/(ρ^k−1). The same two-scale divide-and-descent read underlies the punctured AP proof: bound the literal address before using a coarse symbolic observation.
