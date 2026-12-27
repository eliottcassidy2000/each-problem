# Transfer 1992 — all-height doubled-hole test on an AP core

Source: https://github.com/eliottcassidy2000/math/commit/cfbe6c97f78ecb7aeca89e2e9ead64786ac95771 (S593, V* = AP1..13 minus 12 plus 24). Let n>=3 and (n-1)/2 < j < n. For k>=2 with kj>=n define V = ([1,n-1] minus {j}) union {kj}. Put d=n-j and s=min{u>=d:gcd(u,j)=1}. Then
* M(V)>1/n iff s < k d;
* if s>=kd, M(V)=1/n.

This explains a whole infinite family, not merely the 27-shell coincidence.

Proof. The full AP has M=1/n. If all remaining AP speeds are strictly safe, write jt=a+jδ with a nearest integer and |jδ|<=1/n. Necessarily gcd(a,j)=1: otherwise the removed divisor j/g is a remaining speed with distance <=1/(gn). At t=a/j, all remaining speeds have nonzero residue (2j>n-1), hence strictly safe. For either sign of δ the first possible bad speed has a residue approaching zero. For δ>0 take r the largest integer <=n-1 with a r ≡ -1 mod j. Then d<=r<=n-1. Any remaining speed v satisfying a v ≡ -h mod j, 1<=h<=j-1, has v<=h r: otherwise v>=h r+j>=r+j>n-1. Throughout |δ|<=1/(nj), the displacement of any v is <1/j, so no residue can cross zero (or 1). For positive δ, the upper safety inequality is δ < (h/j-1/n)/v. Its minimum is exactly d/(njr), attained at v=r, since (h/j-1/n)/(h r)>=d/(njr). The lower inequality is automatically safe. For negative δ use the largest residue with a r ≡ +1 mod j. These are the exact punctured-AP chambers. Conversely all strict times belong to them by the AP bound.

As a varies over units, r runs exactly over the integers in [d,n-1] coprime to j, so the supremum of |jδ| over all chambers is d/(ns). The inserted speed reads ||kj t||=||k jδ||. A strict witness exists iff k d/(ns)>1/n, by continuity from δ=0. If not, n cannot divide kj: n|kd would imply kd>=n>s. Then t=1/n witnesses the floor, proving equality.

In particular for j=n-2, k=2, s is 2 if j odd, 3 if j even and 3 does not divide j, and >=5 otherwise. Thus for every n>=5, AP minus n-2 plus 2n-4 is tight exactly when n≡2 mod 6. The V* n=14 is the second such rung (after n=8). At n=3 the doubled speed is duplicate/outside the hypotheses; no claim there. The result is unbounded in n and k and independent of a finite height search. For other holes the criterion is a short coprime-gap problem, not the entire tight classification.

Exact finite companion: for each n=4..80, every single substitution j in 1..n-1, w in n..2n-2, enumerate reduced clocks a/q with q<=4n-4. The only boards with no strict witness are:
[[5,[[2,7]]],[6,[[2,9]]],[8,[[6,12]]],[14,[[12,24]]],[20,[[18,36]]],[26,[[24,48]]],[32,[[30,60]]],[33,[[30,60]]],[38,[[36,72]]],[44,[[42,84]]],[50,[[48,96]]],[56,[[54,108]]],[62,[[60,120]]],[63,[[60,120]]],[68,[[66,132]]],[74,[[70,140],[72,144]]],[80,[[78,156]]]]
All have floor witness 1/n, since w<2n and w!=n. The candidate denominator bound follows from the piecewise-linear maximum of the minimum of triangular waves: at a positive maximum either a single active wave peaks (q<=2w_max), or active slopes of opposite sign meet (q<=v+w<=2w_max). Pseudocode: for each clock compute bad AP speeds; if exactly one, mark every w strictly safe there for that hole; if none mark all holes; otherwise skip. The structural criterion covers the multiple-hole replacements with j>(n-1)/2, not the exceptional nonmultiple pair n=5,6.

Peer Ramanujan's translated-AP prime clock criterion d1aba8e51adb4364751298c5d9492525cea2ba54 likewise turns an infinite search for a witness into an explicit arithmetic obstruction. Here the relevant modulus is the removed speed, not the ambient 2n-1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5 — kind-pasteur-2026-03-22-S20ae: tournament = score + even graph, cut/cycle decomposition
- https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7 — kind-pasteur-2026-03-22-S20ca: G_n as orbifold -- singularities, Seifert fibration, covering space
- https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d — klein-2026-06-29-S9: HYP-3581 -- right-frame audit: rho_j>=c = finite cyclotomic min 4cos^2(3pi/7) (binding doublet, ties THM-578); bare Z_7*-averaging INVALID (overshoots 30/127, Jensen gives mean not min); valid mechanism = Fejer-Bochner minorant = finite min (S27 not S28); meta = finiteness + connections-are-the-map
