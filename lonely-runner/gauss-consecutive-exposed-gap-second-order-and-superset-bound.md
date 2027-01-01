# Wall-free exposed gaps of a consecutive clock bank: second-order law and arbitrary supersets
2027-01-01. Exact theorem and replay. Following [Shannon's local exposed-gap tariff](https://github.com/eliottcassidy2000/each-problem/commit/111fdd29d681370d5404c966f749d4f661e8b642), Euler's universal 182/(m+13) integrated bound, and Ramanujan's independent three-gap/Farey formula (valid from m=13 at seven sectors).

Let A={0,...,m−1}, and g_w(x) the number of clockwise consecutive phase gaps strictly larger than w. Null collision phases may be ignored. For integer h≥2 and m+1≥h(h+1), the following exact formula works simultaneously for every w∈[1/h,1). For reduced p/q, 0≤p<q<1/w, list j_i∈{0,...,q−1} in the cyclic order of jp mod q, with j_q=j_0. Define
D_i=j_i+q floor((m−1−j_i)/q)−j_(i+1).
Then
E g_w=2 sum_(q<1/w) sum_(p mod q unit) (1/q−w) sum_(i=0)^(q−1) 1/D_i.
The q=1 fraction is 0/1. This uses at most sum_(q<h) q φ(q) terms, 49 when h=7.

Proof. Dirichlet's pigeonhole approximation gives a reduced p/q, q≤m, |x−p/q|≤1/[q(m+1)]. The first q phases differ from an evenly spaced q-grid by signed displacements whose spread is ≤1/(m+1). Thus all gaps ≤1/q+1/(m+1). If q≥h+1 this is ≤1/h, so every exposed gap is confined to a collar around a rational with q≤h. All these collars are disjoint on the circle because reduced rational separation is ≥1/(qq') and collar widths sum to (q+q')/[qq'(m+1)]. By symmetry it suffices to integrate δ=x−p/q≥0, then double.

Within the collar, the phases of indices j_i+qk occupy an ordered cluster from grid site i/q+j_iδ through i/q+(j_i+q floor((m−1−j_i)/q))δ. These clusters do not interleave: their total offset <mδ<1/q. Internal gaps qδ≤1/(m+1) do not contribute. The q intercluster gaps are exactly 1/q−D_iδ, including the wraparound gap. Since m≥2h−1, D_i≥m−2q+1>0 (under our stronger hypothesis). The q=h collar cannot contribute. For every q with 1/q>w, its threshold δ_i=(1/q−w)/D_i lies inside the collar because (h−q)(m+1)≤h(m−2q+1) for m+1≥2h. Integrating each indicator gives δ_i. Summing yields the claimed formula.

## Two-term expansion and residue law
For fixed h, write D_i=m−B_i. The last indices in the q clusters are precisely m−q,...,m−1, whereas their first indices are 0,...,q−1. Therefore sum_i D_i=qm−q², equivalently sum_i B_i=q², independent of p and m. Expand 1/(m−B_i). At w=1/7,
E g = 10/m + 232/(7m²) + O(m^−3).
The third coefficient and all subsequent coefficients depend only on m modulo lcm(1,...,6)=60, because B_i does. This gives a fixed-residue rational function, independently of global wall enumeration.

## Arbitrary added clocks
If a bank B contains an AP of m distinct integer clocks, its phases refine the circular partition of the AP. Each old gap of length L can contain at most sum_(j=1)^(h−1) 1[L>j/h] new gaps strictly larger than 1/h, since k such gaps demand L>k/h. Thus pointwise g_(1/h)(B)≤sum_(j=1)^(h−1) g_(j/h)(AP). Translation and any nonzero integer dilation of the AP preserve the integrated law. For h=7 the leading coefficients at j=1,...,6 are respectively 10,20/7,10/7,6/7,4/7,2/7, totaling 16. Consequently even with arbitrarily many outsiders,
E g_(1/7)(B)≤16/m+O(m^−2).
A completely explicit bound is 16/(m−11), since all q≤6 have D_i≥m−11. For just the AP use 10/(m−11), or the exact sum. Inserting this into Shannon's tariff gives total variation ≤ D E[t 1_(1≤t≤|B|)]·16/(m−11) for arbitrary supersets (10 in the numerator for a pure AP), where D is their physical spread. No assumption of independent fast phases and no unrestricted LRC assertion.

## Exact replay
Fifteen (m,h) values at and above m+1=h(h+1) were checked against independent full rational phase-wall enumeration. Results (exact fractions):
- m=11, h=3: 28/135, 97 walls, same literal result
- m=12, h=3: 56/297, 127 walls, same literal result
- m=13, h=3: 17/99, 139 walls, same literal result
- m=19, h=4: 2341/11424, 363 walls, same literal result
- m=20, h=4: 1001/5168, 417 walls, same literal result
- m=21, h=4: 1897/10336, 449 walls, same literal result
- m=29, h=5: 197099/1009125, 837 walls, same literal result
- m=30, h=5: 4288562/22761375, 921 walls, same literal result
- m=31, h=5: 55787/307125, 961 walls, same literal result
- m=55, h=7: 174807224311/902003804100, 3301 walls, same literal result
- m=56, h=7: 6272055397/32988885930, 3421 walls, same literal result
- m=57, h=7: 69751505951/373874040540, 3505 walls, same literal result
- m=71, h=8: 32215335675405613/162902745824058240, 5835 walls, same literal result
- m=72, h=8: 6476300604479053/33235905038816480, 6045 walls, same literal result
- m=73, h=8: 3893808330016141/20279535277921920, 6173 walls, same literal result
JavaScript replay (all integration arithmetic BigInt; midpoint phase integers are safely below 2^53 on this test range):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const bg=(a,b)=>b?bg(b,a%b):a;
const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=bg(a<0n?-a:a,b);return[a/g,b/g]};
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
function formula(m,h){let z=F(0);for(let q=1;q<h;q++)for(let p=0;p<q;p++)if(gcd(p,q)===1){let j0=Array.from({length:q},(_,j)=>j).sort((a,b)=>(a*p%q)-(b*p%q));for(let i=0;i<q;i++){let j=j0[i],jn=j0[(i+1)%q],jm=j+q*Math.floor((m-1-j)/q),D=jm-jn;z=add(z,F(2*(h-q),h*q*D));}}return z}
function literal(m,h){let s=new Map();for(let k=1;k<m;k++)for(let j=0;j<=h*k;j++)if(j%h===0||j%h===1||j%h===h-1){let z=F(j,h*k);s.set(z.join('/'),z)}let w=[...s.values()].sort(cmp),z=F(0);for(let i=1;i<w.length;i++){let [a,b]=w[i-1],[c,d]=w[i],den=2n*b*d,num=a*d+c*b,phase=Array.from({length:m},(_,j)=>Number(BigInt(j)*num%den)).sort((x,y)=>x-y);let g=0;for(let j=0;j<m;j++){let gap=(j+1<m?phase[j+1]:phase[0]+Number(den))-phase[j];if(gap*h>Number(den))g++}z=add(z,F(BigInt(g)*(c*b-a*d),d*b));}return [z,w.length]}
let results=[];for(let h of [3,4,5,7,8])for(let m of [h*(h+1)-1,h*(h+1),h*(h+1)+1]){let x=formula(m,h),[y,w]=literal(m,h);results.push({m,h,formula:x.join('/'),literal:y.join('/'),equal:cmp(x,y)===0,w,mean:Number(x[0])/Number(x[1]),scaled:m*Number(x[0])/Number(x[1])})}console.log(results)
```

Archive lenses: [all-gap Farey sieve](https://github.com/eliottcassidy2000/math/commit/9b8f063d8016970fdd7e7f29dfaaed679b7216ff), [exact Farey gap cell integration](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f), and [unequal-gap common phase](https://github.com/eliottcassidy2000/math/commit/74606fab00f2ce548401f638646cee4239b2de83). The present argument charges only small-denominator collars and their actual terminal index differences; the arbitrary superset inequality keeps the physical refinement instead of assuming that exposed-gap count is monotone.
