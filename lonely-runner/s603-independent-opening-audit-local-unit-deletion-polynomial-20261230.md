# Independent S603 audit and exact local unit-opening deletion polynomial

Source reviewed: [exact first-hit runner opening slope and unit owner tariff](https://github.com/eliottcassidy2000/each-problem/commit/51c16806970098f32204f8360ab60b8abf0e39c1). The archive's nine banks are explicitly listed in [the S602/S603 reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-p0-collapse-additive-chains-s602.md).

## 1. Mathematical review

The universal peak-opening theorem passes. A finite minimum of the sawtooth distance functions is continuous piecewise linear with finitely many pieces, none with slope zero. Its maxima are isolated vertices. For a sufficiently high superlevel, only their immediate two-sided linear pieces remain, so each interval contributes exactly ε(1/s_left+1/s_right). At a peak strictly below1/2 and above0 the active individual distance functions have linear slopes ±v; the left and right slopes of the minimum are respectively their maximum and minimum, so both signs are required. At height1/2 the one-sided slopes still give the opening formula.

The explicit range is valid: cusps occur at k/(2v), while intersections of nonidentical supporting lines st+c, s=±v and c integer, have reduced denominator≤2Vmax. Evaluating f at such rational vertices also gives a rational height of denominator≤2Vmax. Hence every lower vertex differs from tight height1/n by at least1/(2nVmax), and the strict range 0<ε<1/(2nVmax) contains no competing lower vertex. No two peak neighborhoods can join in that range (there would be a lower intervening vertex). Thus the exact, not merely asymptotic, identity holds throughout the claimed range.

On a maximizing unit site a/n, active runners are exactly those with va≡±1 mod n. Sign is fixed by which congruence holds (n≥3); maximum positive slope is the largest owner of residue a^(-1), minimum negative slope the negative of the largest owner of −a^(-1). Both residues must occur. Summing over units, inversion and signed inversion permute unit residues, yielding exactly 2Σ 1/V_u. When all unit maxima are present this is their contribution; equality to the full opening tariff requires no other peaks. The AP upper bound follows because V_u≥u for every canonical positive unit residue; equality requires V_u=u for each. The inclusion-exclusion harmonic expansion follows from Σ_(d|n) μ(d)H_(n/d)/d, with the finite Euler factor identity for Σ μ(d)log d/d; each harmonic error is O(1/n), giving O(2^ω(n)/n).

The original local singleton-owner criterion is correct because remaining opposite walls still jointly block motion if both signs survive; if one sign disappears, move in the increasing direction of the other sign to make all retained clearances strict. The full-Helly warning also holds under its lower-order hypothesis: once removal of any runner allows clearance≥1/(n−1)>1/n, every proper subset has open strictly safe times. It cannot distinguish AP from other floor-tight banks.

## 2. Independent exact interval replay

Intersect literal closed safe bands [(j+θ)/v,(j+1−θ)/v] on [0,1] at θ=1/n and θ=1/n−ε. Using exact reduced BigInt fractions, all nine archived banks give precisely the unit singleton deck at threshold and the exact opening measure at ε=1/(4nVmax):

| n | speeds | ε | tariff | opening measure |
|---|---|---|---|---|
|4|1,2,3|1/48|8/3|1/18|
|5|1,2,3,4|1/80|25/6|5/96|
|5|1,3,4,7|1/140|145/42|29/1176|
|6|1,2,3,4,5|1/120|12/5|1/50|
|6|1,3,4,5,9|1/216|12/5|1/90|
|7|1,2,3,4,5,6|1/168|49/10|7/240|
|8|1,2,3,4,5,6,7|1/224|352/105|11/735|
|8|1,2,3,4,5,7,12|1/384|352/105|11/1260|
|8|1,4,5,6,7,11,13|1/416|2624/1001|82/13013|

The first n8 sporadic has exactly the AP tariff, just like the n6 sporadic: it replaces only a nonunit owner. The two n8 sporadics are distinguished from **each other** by tariff, but the first is not distinguished from AP by tariff. This clarifies the wording in the source; no proof formula needs changing.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],
      add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
      sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
      mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),
      max=(a,b)=>cmp(a,b)>0n?a:b,min=(a,b)=>cmp(a,b)<0n?a:b,str=a=>a.join('/');
function safe(V,th){
 let A=[[R(0),R(1)]];
 for(let v of V){
  let B=[];
  for(let j=0;j<v;j++){
   let l=R(BigInt(j)*th[1]+th[0],BigInt(v)*th[1]),
       r=R(BigInt(j+1)*th[1]-th[0],BigInt(v)*th[1]);
   for(let [a,b] of A){let x=max(a,l),y=min(b,r);if(cmp(x,y)<=0n)B.push([x,y]);}
  }
  A=B;
 }
 return A;
}
for(let V of [[1,2,3],[1,2,3,4],[1,3,4,7],[1,2,3,4,5],[1,3,4,5,9],
 [1,2,3,4,5,6],[1,2,3,4,5,6,7],[1,2,3,4,5,7,12],[1,4,5,6,7,11,13]]){
 let n=V.length+1,eps=R(1,4*n*Math.max(...V)),A=safe(V,R(1,n)),
     B=safe(V,sub(R(1,n),eps)),tar=R(0),expected=[];
 for(let u=1;u<n;u++)if(gcd(BigInt(u),BigInt(n))===1n){
  expected.push(str(R(u,n)));tar=add(tar,R(2,Math.max(...V.filter(v=>v%n===u))));
 }
 if(A.some(([a,b])=>cmp(a,b)!==0n)||JSON.stringify(A.map(x=>str(x[0])))!==JSON.stringify(expected))throw Error('skeleton');
 let measure=B.reduce((z,[a,b])=>add(z,sub(b,a)),R(0));
 if(cmp(measure,mul(tar,eps))!==0n)throw Error('tariff');
 console.log({V,eps:str(eps),tariff:str(tar),measure:str(measure)});
}
```

## 3. Extension: count all local opening deletion sets, not only singleton owners

Assume every unit time a/n is a maximizing site at tight height1/n (not necessarily that these are the only maxima). Let m_u be the positive multiplicity of runner owners of each unit residue u, and q the number of nonunit runners. For any **proper** deletion subset D⊂V, removal opens a local strict-safe interval arbitrarily close to a particular unit time a/n iff D contains the entire owner class of at least one of the two active residues ±a^(-1).

Necessity: if both signs still have an owner, the remaining minimum is≤1/n on each side, locally. Sufficiency: once one sign is completely removed, either move into the side that increases every remaining active distance, or, if both signs disappeared, the retained bank is already strictly good at the unit time. Inactive constraints have positive slack and remain safe nearby by continuity.

As a ranges over units, the active sign residues range over all units. Consequently the minimum number of deletions producing a local strict opening at SOME unit site is exactly min_u m_u. The proper deletion subsets producing such an opening are precisely those containing at least one entire unit residue owner's class.

Since distinct residue owner classes are disjoint, the number of size-d deletion subsets, 0≤d<|V|, opening at least one unit site is the coefficient of X^d in

    (1+X)^|V| − (1+X)^q ∏_(u unit) [(1+X)^(m_u)−X^(m_u)].

The second term counts deleting arbitrary nonunit runners while never deleting all owners of any one unit residue. The formula includes all intersections automatically. For d=1 it counts exactly the unit singleton owners, as in the original local criterion.

This is an exact local-opening deletion polynomial. A deletion not counted here may still create a strictly safe time elsewhere (e.g. at a nonunit peak or a new boundary), so it is not a global deletion-Helly classifier. It exposes the retained unit owner multiplicity information beyond the reciprocal maximum-owner tariff.
