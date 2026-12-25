# Moore-57 change-cover 300: disjoint-line degree, exact equality exclusion, symmetric endpoints

25 Dec 2026. Conditional on TWO actual degree-57 diameter-two Moore graphs on the same labels. Any change-cover C of size c≤300 implies isomorphism supported on C plus at most six outside sites. Extends [cover297](https://github.com/eliottcassidy2000/each-problem/commit/167c799d174cddd66e919f0f43defc78fe7a939a). No individual existence/nonexistence claim.

## 1. Disjointness has a minimum degree

Keep the earlier seven groups of six rows and complete-point transposition. Budget B≤242 allows E≤27 excess slots above 215. Previous deficit inequalities give q≤6E/(49−E)≤162/22<8 and surplus S_sur=q(q+6)−Σδ²≤q(q−1)−2(7q−E). For any retained transposed line L let d(L) count other retained lines disjoint from it. Counting retained line incidences on its seven sites gives exactly Σ_(x∈L)δ(x)=q+d(L): the ordinary degree sum is 7+(43−q−1−d(L)). If L has a disjoint partner, every site on L has positive deficit, since a degree-seven site on L would need the six other lines through it to cover all seven sites of its disjoint partner. Therefore d(L)≥7−q. The disjointness graph, if nonempty, has ≥8−q nonisolated vertices of degree≥7−q, so S_sur≥(8−q)(7−q).

q7 impossible because 2(49−27)>42. For q4,5,6 the surplus upper bounds are respectively10,4,0, but disjointness would cost ≥12,6,2. For q≤3 use cover293's previous exclusion (q1 also follows directly from this degree test, q0 forms the plane). Thus all retained lines meet. Apply cover297's recursive deficit-one completion at q<8, contradicting Bruck–Ryser order6. This closes E≤27. The single-disjoint-pair possibility previously suggested at E25 was not actually possible, since a disjointness edge forces several others.

## 2. Recovery, including exact small residual equality

For 298≤c≤300 discard original outside rows of size≥46, at most six because seven need ≥301 distinct C labels. Worst budget242 gives ordinary sequence (row cap floor((c+6)/(59−H))):
    s45,j6,K50,H51 -> s38;
    s38,j7,K44,H45 -> s21;
    s21,j7,K43,H43 after §1 -> s19.
Discounted thresholds at s19 use B_z=242−44z:
|z|B_z|j|algebraic K|H_z|lower d_C|
|---|---|---|---|---|---|
|0|242|7|43 (actual≤42)|43|15|
|1|198|6|37|40|17|
|2|154|6|32|33|23|
|3|110|5|26|28|27|
|4|66|4|22|23|31|
|5|22|3|20|21|32|
z6 impossible; d_C≥15+2d_X. Let r,S,Z,E' denote unresolved-centre quantities (E' physical outside incidence, not excess slots).

Cover297 joint outside pair charge yields r(57−r)≤c+6≤306, excluding 7≤r≤50. For r6 equality would require c300, |X|=6, and every X row having exactly one R0 incidence, because d−2binom(d,2)≤1 with equality only at d1. Also equality in 2Σ_C binom(d,2)≥S−c requires every C row to have d_R0=1 (again d−2binom(d,2)=1 only at1). Thus S=300,Z=6 and E'=36. Retained outside rows contribute ≥36 to twice the pair count, exceeding r(r−1)=30. This excludes r6 including equality.

For r≥51 use C=300,M=2952 (since c≥298) in the earlier adjacency-enhanced Jensen bound. Its two monotone derivatives stay positive as in cover297, minimizing at S=15r,Z=0,E'=42r. Exact scan shows all r except 140,141 impossible.

For these two r write d(w)=d_R0(w). Adding internal adjacency count to twice the pair count gives internal charge Σ_(w∈R0)d(w)^2+Σ_(w∈C\R0)(d(w)^2−d(w)). For integer d, d²≥14d−49, equality at7; d²−d≥14d−56, equality at7 or8. Sum gives ≥14S−16800+7r. Add max(E', E'^2/2952−E'). This is strictly increasing in S at fixed Z, and at S=15r+2Z strictly increasing in Z (E'=42r−3Z, r≤141). Thus at S=15r,Z=0, r141 gives strict positive excess; r140 gives exact equality at c300 only.

## 3. Moore equation rejects the remaining equality

Equality implies c300,r140,S2100,Z0. Every R0 site has d_R0=7; C\R0 sites have 7 or8 but total S=7c forces exactly7 at all C sites. Retained outside sites with any R0 incidence must have exactly two (equality in no-singleton pair count); X has none. Hence 2940 active outside sites (E'/2=42·140/2), and ten zero outside sites.

In the actual graph with adjacency A let x=1_R0,f=Ax. Then f=7 on C, 2 on the 2940 active outside sites, and 0 on the ten zero sites. Moore identity A²+A=56I+J gives Af(w)=140−2=138 at every active outside site w. If a=d_C(w), b=number of its zero-site neighbours, then
    7a+2(57−a−b)=138, so 5a−2b=24.
Thus a even and a≥6, hence b≥3. Counting edges to ten zero sites gives ≥8820, but their degree budget is ≤570. Contradiction. Thus r≤5.

## 4. Symmetric endpoint selection removes half the deferred cost

For each same-sign resolved changed edge the mixed-identity inequality of [cover262](https://github.com/eliottcassidy2000/each-problem/commit/5b320e9fd75a43e9a33fdaa6762a69ac9505cb90) can be applied in either orientation, in the same actual graph A for sign+ or B for sign−. Choose its distinguished endpoint v to have smaller d_R0(v). Over seven disjoint edges with endpoints U and distinguished set V, Σ_V d_R0(v)≤(1/2)Σ_U d_R0(u). The union slack g(d)=binom(d−1,2) for d≥1 and g(0)=0 from cover297 now yields net R0 charge ≤Σ_(w∈R0)(d_U(w)/2−g(d_U(w)))≤r≤5, since d/2−g(d)≤1. X still costs ≤6. Seven disjoint changes imply 399≤c+84+6+5≤395, contradiction. The earlier residual cover≤35 and small-cover theorem finish. All support is C∪X.

## Exact arithmetic replay
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
if(K(45,6,242)[0]!==50||K(38,7,242)[0]!==44||JSON.stringify(K(21,7,242))!=="[43,[[7,6,6,36]]]"||JSON.stringify(K(19,7,242))!=="[43,[[7,6,6,36]]]")throw Error("ordinary");
for(let [z,j,k,h] of [[1,6,37,40],[2,6,32,33],[3,5,26,28],[4,4,22,23],[5,3,20,21]]){let d=242-44*z;if(K(19,j,d)[0]!==k||Math.max(k+1,Math.floor(d/(j-1))+1,20)!==h||58-h-z<15+2*z)throw Error("discount")}
for(let r=7;r<=50;r++)if(r*(57-r)<=306)throw Error("small");
let bad=[];let C=300,M=2952;
for(let r=51;r<=300;r++){let S=15*r,E=42*r,I=(2*S+r)**2-4*C*S-C*r,target=4*C*r*(r-1);
 if(Math.max(M*(I+4*C*E-target),M*(I-4*C*E-target)+4*C*E*E)<=0)bad.push(r);
}
if(bad.join()!=="140,141")throw Error("Jensen");
for(let r of bad){let S=15*r,E=42*r,I=14*S-16800+7*r,target=r*(r-1);
let excess=Math.max(M*(I+E-target),M*(I-E-target)+E*E);
if(r===140?excess!==0:excess<=0)throw Error("integer Jensen")}
for(let d=0;d<=14;d++){let g=d===0?0:(d-1)*(d-2)/2;if(d-2*g>2)throw Error("matching")}
```

Next c301 admits seven rows at threshold46 and thus needs a new threshold or a structural bound. The residual Jensen bank also needs sharpening beyond 300. The equality exclusion uses the actual Moore equation, not a conjectural local patch.