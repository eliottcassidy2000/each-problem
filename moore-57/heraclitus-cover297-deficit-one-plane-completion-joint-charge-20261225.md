# Moore-57 change-cover 297: recursive partial-plane completion and joint deferred-pair charge

25 Dec 2026. Conditional on TWO actual degree-57 Moore graphs: any change cover of size at most 297 gives isomorphism supported in that cover and at most six outside labels. Extends [cover293](https://github.com/eliottcassidy2000/each-problem/commit/652bf36a1cb22de78da3ae62bb2a09500f03b353), [cover285](https://github.com/eliottcassidy2000/each-problem/commit/4f6ec68b4ae7382d8236d6e70c33cb3b19b35903) and [cover272](https://github.com/eliottcassidy2000/each-problem/commit/c3dadaffc6122664d6b30543a3c28c396d1a8a55). No individual existence/nonexistence assertion.

## 1. Completion by any deficit-one site

Consider a partial plane on 43 sites with 43−q seven-site lines, pairwise intersecting in exactly one site, with any site pair on at most one line. Define deficit δ(x)=7−degree(x)≥0 (the upper degree follows from the disjoint six other sites through x). Then Σδ=7q and Σδ(δ−1)=q(q−1), the latter by counting line pairs. If 0<q<8 there must be a deficit-one site u: otherwise Σδ(δ−1)≥Σδ=7q, contradiction.

There are exactly six retained lines through u. Their union comprises u and 36 other sites. The six still-noncollinear sites form a set N. Add the line {u}∪N. A previous line through u meets it in u; any previous line not through u meets the six through u in six distinct sites, leaving exactly one point not collinear with u. Thus every previous line meets the new one exactly once. In particular no pair of its sites was previously collinear. Induct at q−1. This completes a projective plane of order six, contradicting Bruck–Ryser. This lemma requires pairwise intersecting retained lines; no claim about arbitrary disjoint partial configurations.

## 2. The 24-excess-slot frontier

For the unique equality shape of K=43 (seed size7; seven groups of six rows), use the complete-point notation from cover293. Budget B≤239 permits at most E=24 exceptional rows beyond baseline215. Retain q=36−|P| missing complete points. In the transposed chart the retained 43−q lines have seven sites each, and all 43 physical sites have deficits δ_i with
Σδ=7q, Σδ²≤q(q+6), Σδ²≥49q²/E, Σδ(δ−1)≥2(7q−E).
Thus q≤6E/(49−E)≤144/25<6. For q=5 the last bound is ≥22>20, impossible. Hence q≤4. If two retained lines are disjoint, all their sites have positive deficit and the two corresponding columns consume at least 2(7−q) of the total surplus q(q+6)−Σδ². For q≤3 use cover293 (q=0 or1 already completes directly). For q=4 the surplus is at most 12−2(28−24)=4, less than 6 for the disjoint line pair. Thus all retained lines intersect; apply §1. K≤42 at this unique equality shape.

## 3. Recovery, including the revised cut for seven large rows

It suffices to cover 294≤c≤297, using worst budget239 and c+6≤303. Discard rows of size ≥46; seven would have union ≥7·46−21=301>297, so X≤6. The ordinary recovery sequence, with cap floor((c+6)/(59−H)), is
s45,j6,K50,H51 -> s37;
s37,j7,K43,H44 -> s20 (two possible algebraic equality shapes, no refined exclusion at this pass);
s20,j7,K43,H43 after §2 -> s18.
Exhaust singleton rows. The discounted partial-star budgets now subtract 44z, since every omitted incidence costs at least46−2. The worst-case table at B=239 is:
|z|B_z|j|algebraic K|H_z|d_C lower|
|---|---|---|---|---|---|
|0|239|7|43 (actual ≤42)|43|15|
|1|195|6|37|40|17|
|2|151|6|31|32|24|
|3|107|5|26|27|28|
|4|63|4|21|22|32|
|5|19|3|19|20|33|

z6 impossible. In particular d_C(v)≥15+2d_X(v). Define r,S,Z,E as before. Every nonzero retained outside row has degree≥2 into R0. Write d_x=d_R0(x) at each x∈X. For the internal pair bank use 2Σ_C binom(d_R0(w),2)≥S−c (d≤1+2binom(d,2)); retained outside pairs contribute at least E. Charge the discarded pair bank, too:
r(r−1)≥S−c+E+2Σ_X binom(d_x,2)=57r−c−Σ_X(d_x−2binom(d_x,2))≥57r−c−6.
Consequently r(57−r)≤303, excluding every 6≤r≤51.

For 52≤r≤297 use the prior adjacency-enhanced Jensen bound with C=297,M=2956 (3250−294), S≥15r+2Z, E=57r−S−Z. Its two branches are increasing in S (2(S+r/2)/297−2>0, 2(S+r/2)/297−2E/2956>0). At S=15r+2Z, E=42r−3Z they are increasing in Z: derivatives 4(S+r/2)/297−5 and 4(S+r/2)/297+1−6E/2956 are positive. Set Z=0 and check exact integer excess for r52..297. Thus r≤5.

## 4. Joint matching charge, not independent worst-case tariffs

Use the same actual graph as the cover285 matching inequality. If seven disjoint same-sign resolved changes exist, U has fourteen endpoints and V is the seven distinguished endpoints. For each C site w put d=d_U(w); the slack of the union-plus-pairs estimate is exactly g(d)=0 for d=0 and binom(d−1,2) for d≥1. Retain it rather than discard it:
Σ_U d_C(u)≤c+84−Σ_X binom(d_U(x),2)−Σ_C g(d_U(w)).
The R0 term from the mixed identity is Σ_(w∈R0)d_V(w). Because V⊂U, this term minus the corresponding union slack is at most Σ_(w∈R0)(d_U(w)−g(d_U(w)))≤2r≤10. This uses precisely the same physical sites, including when R0 contains no member of U. The net X charge is at most six as before. Therefore the matching inequality implies 399≤c+84+6+10≤397, contradiction. Maximal matching bounds and the earlier small-cover theorem finish as in cover293, with residual cover ≤35.

## Exact integer replay
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
if(K(45,6,239)[0]!==50||K(37,7,239)[0]!==43||JSON.stringify(K(20,7,239))!=="[43,[[7,6,6,36]]]"||JSON.stringify(K(18,7,239))!=="[43,[[7,6,6,36]]]")throw Error("ordinary");
for(let [z,j,k,h] of [[1,6,37,40],[2,6,31,32],[3,5,26,27],[4,4,21,22],[5,3,19,20]]){let d=239-44*z;if(K(18,j,d)[0]!==k||Math.max(k+1,Math.floor(d/(j-1))+1,19)!==h||58-h-z<15+2*z)throw Error("discount")}
for(let r=6;r<=51;r++)if(r*(57-r)<=303)throw Error("small r")
for(let r=52;r<=297;r++){let S=15*r,E=42*r,C=297,M=2956;
 let internal=(2*S+r)**2-4*C*S-C*r,target=4*C*r*(r-1);
 if(Math.max(M*(internal+4*C*E-target),M*(internal-4*C*E-target)+4*C*E*E)<=0)throw Error("large r")
}
for(let d=0;d<=14;d++){let g=d===0?0:(d-1)*(d-2)/2;if(d-g>2)throw Error("deferred charge")}
```

Next c298 allows E25 and q4 with a single possible disjoint retained line pair (the two lines consume all six surplus units); q5 at E25 would have zero surplus and complete by §1. It is the disjoint pair, not general four-line completion, that is the new obstacle. The overall degree-57 existence question remains open.