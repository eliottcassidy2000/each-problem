# Transfer 1683 — Farey bracket law and exact one-owner deletion

Source: https://github.com/eliottcassidy2000/math/commit/fd78c1730f0c2eb65b4f43d97ec98f05a71bb60e. Make the archived stationary-runner two-neighbor bracket explicit on the consecutive AP packet V={1,...,m}, m≥2.

Let a/b<c/d be consecutive terms of Farey order m, and t strictly between them. Set P=bt−a>0, Q=c−dt>0. Then the nearest clockwise phase is exactly P, with owner b, and the nearest counterclockwise phase exactly Q, with owner d. Indeed bc−ad=1; every integer pair (v,k) has a unique decomposition x(b,a)+y(d,c). For k=floor(vt), v≤m, the fraction k/v cannot lie strictly inside the Farey interval, so k/v≤a/b. Thus y=bk−av≤0 and x=cv−dk≥1. Its positive phase v t−k=xP−yQ≥P, with equality only at x=1,y=0. The opposite argument gives Q. This proves the bracket law, not just a proximity heuristic. The maximum inside the closed cell is at (a+c)/(b+d) and equals 1/(b+d). Hence all undeleted packet peaks at height 1/(m+1) are exactly its mediants with b+d=m+1.

## The new deletion law
Delete the clockwise owner b (not d; b≠d for m≥2). The next clockwise phase is the minimum of these available expressions:
- 2P if 2b≤m (owner 2b);
- P+Q if b>d (owner b−d).
If neither is available, it is 2P+Q, owner 2b−d.

Proof: write z=−y≥0, x≥1. Exclude (x,z)=(1,0). If z=0 then x≥2; existence requires 2b≤m, and 2P is best in that family. If x=1,z≥1, existence requires b>d, and P+Q is best. For x≥2,z≥1 the cost is at least 2P+Q. If neither prior family exists, b≤d and 2b>m≥d, so 2b−d is strictly positive and ≤m, and the candidate (2,1) is available. The proposed minimum is strictly below 1 throughout the open cell (check the two rational endpoints using P≤1/d,Q≤1/b), so its integer k is indeed floor(vt). If either previous family exists its cost is smaller than 2P+Q. This exhausts all possibilities. The counterclockwise deletion formula follows by reflection interchanging P,Q and b,d. Deleting an unmarked owner cannot change either bracket. Deleting both owners requires a further register, not two independent applications.

Exact replay: all Farey cells for m=2..70, three weighted mediants t=(ka+(4−k)c)/(kb+(4−k)d), k=1,2,3; compare numerator of formula against min_{1≤v≤m,v≠b}(v·numerator mod denominator). 108756 comparisons, no discrepancy. The proof is independent of this finite replay.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f — klein-2026-07-19-S325: close -- Smith selection rule + realization program + fleet synthesis; letter
- https://github.com/eliottcassidy2000/math/commit/4b26971770c8e56216d36564e3fd6dfbd047857f — opus-2026-03-22-S159: topology/geometry of algebras — H=5→H=9 through H=1, sphere in so(n), forbidden values are holes, level set connectivity
- https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e — mac-mini-2026-06-14-S1: skew-tower dual=self (transpose-chirality/Milnor), LRC(14) THM-503 (7-vanishing, almost-Sidon loose class, L=singular integral), Pascal-slope-d Pisot tower; renumber to T818/T819, HYP-2520..2525, OPEN-Q-097/098; reflections+scripts; adversarially verified
The Smith selection lens retains literal basis coordinates; here the adjacent Farey vectors form a unimodular basis. The phase quotient can have different behavior after deletion even when the original graph summary is unchanged. Riemann's prime-packet width theorem complements this: the bracket specifies the owner and local slope, not just a bad component's length.
