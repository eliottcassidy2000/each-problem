# Degree57 change-cover 273: the order-six projective plane is the exact next obstruction

25 Dec 2026. Extends [cover272 discounted partial-star theorem](https://github.com/eliottcassidy2000/each-problem/commit/c3dadaffc6122664d6b30543a3c28c396d1a8a55). If two actual Moore-57 graphs have change cover c≤273, they are isomorphic by a permutation supported on the cover plus at most five outside rows. The new boundary is precisely a forbidden finite projective plane, not a presumed relation to the degree itself.

It suffices to treat c=273. Set omitted rows X to original size≥49: six have union ≥294−15=279>273, so |X|≤5. Excess budget is 215. Retained row cap passes (s,j,K,H)=(48,6,52,53), (46,6,50,51), (34,6,39,44), followed by s≤18. As previously, all alignment and singleton exhaustion use the common named Gram.

For budget215 and s18, the seed bound with j7 gives K=43 with unique maximizing parameters (k,a,b,B0)=(7,6,6,36). The equality in the feasible nonstar inequality costs exactly
    (7−2)+6(6−1)+36(6−1)=215.
Therefore a feasible nonstar clique of size43 with a seed of size≤7 would have seven groups of six rows each, besides the seed; every row has size exactly7, as its lower bound is7 and the budget is exhausted. The seven groups are indexed by the seven seed sites. Within a group all six rows contain that seed site and their six other sites are disjoint. Across groups every row meets every row of the other group exactly once, not at seed sites. Since the six offseed sites of a row meet six distinct rows of each other group, they belong to the same 36-site offseed pool of each group. Thus the union consists of exactly 43 sites: the seven-point seed and 36 other points. There are 43 seven-point rows and any pair meets exactly once. No pair of points is repeated; the pairs covered number 43·binom(7,2)=binom(43,2), so every point pair is covered. This is a finite projective plane of order6. The [Bruck–Ryser theorem, original 1949 paper](https://doi.org/10.4153/CJM-1949-009-2) excludes order6 because 6≡2 mod4 and 6 is not a sum of two integer squares. Therefore the actual feasible nonstar bound drops from43 to42.

Use the same partial-star completion method, now at H0=43 (minimum seed budget floor(215/6)+1=36). For an unresolved centre with z omitted neighbours, available budget is B_z=215−47z. The exact discounted thresholds at s18 are:
|z|B_z|j|K|H|d_C lower|
|0|215|7|42 (actual)|43|15|
|1|168|6|33|34|23|
|2|121|5|26|31|25|
|3|74|5|22|23|32|
|4|27|3|19|20|34|
z5 is impossible by the original excess budget. All thresholds exceed the residual size18. Hence, as in cover272, long partial stars recover the entire column in both graphs, even at different omitted incidences. After exhaustion d_C≥15+4d_X. Let r,S,Z,E be as previously, so S≥15r+4Z, Z≤r+10, E=57r−S−Z. The two physical count inequality is
    r(r−1)≥ S²/273−S+max(E,E²/2977−E).
The earlier no-private bound excludes 6≤r≤51 because r(57−r)≤283. For r≥52, the right side increases in S≥15r+4Z (linear derivative 2S/273−2; quadratic derivative 2S/273−2E/2977, E≤42r). At S=15r+4Z it also increases in Z≥0: the two derivatives are 8S/273−9 and 8S/273+1−10E/2977, both positive on this range. Thus lower it by S=15r,Z=0,E=42r. Exact scan 52..273 shows excess >450 throughout. This leaves r≤5. The sharp same-sign matching upper bound remains c+84=357, strictly less than the lower358 with t,r≤5. The rest of the cover272 argument applies unchanged; the final small cover is ≤34.

Exact arithmetic certificate:
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
if(JSON.stringify(K(18,7,215))!=="[43,[[7,6,6,36]]]")throw Error("equality");
for(let [z,j,k,h] of [[1,6,33,34],[2,5,26,31],[3,5,22,23],[4,3,19,20]]){let d=215-47*z;if(K(18,j,d)[0]!==k||Math.max(k+1,Math.floor(d/(j-1))+1,19)!==h||58-h-z<15+4*z)throw Error("discount")}
for(let r=52;r<=273;r++){let S=15*r,E=42*r,C=273,M=2977;if(Math.max((S*S-C*S+C*E-C*r*(r-1))*M,(S*S-C*S-C*E-C*r*(r-1))*M+C*E*E)<=0)throw Error("large r")}
```
This is a genuine finite-geometry obstruction embedded in the conditional graph-change calculation. It does not imply the nonexistence of either individual Moore graph; 274 remains open in this method.
