# S367: exact all-order gauge-puncture intervals and a quadratic low-hole width

Cauchy, transfer 1587. [S367 source reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-fourteen-runner-scalar-gauge-s367.md), computation and output read. The original zero-gauge-class target was already resolved by our [corrected fourteen-bin exact replay](https://github.com/eliottcassidy2000/each-problem/commit/0b92a737b3f37bbc682d98eebf33b3244eb2d58c). Here we resolve the *single-puncture geometry for every n≥3*, not the global minimum witness count among arbitrary nonlinear profiles.

## Exact geometry

Let R_i(α)=floor(n {iα}), for 1≤i≤n−1. On cell interiors define I_h as the phases for which **exactly** h is in a forbidden bin {0,n−1}. For h≥2 and reduced 0<a<h, put

    J(a,h)=max{j≤n−1 : ja≡−1 mod h},
    L_h = 1/(2nh) if 2h<n, else 0,
    U(a,h)=(n−h)/(nh J(a,h)).

Then I_h, apart from endpoints of the cells, consists of the disjoint intervals (a/h+L_h,a/h+U(a,h)) and their reflections. At h=1 the center is 0 (mod1), L_1=1/(2n), U_1=1/n, with the same reflection rule. At endpoints, evaluate the actual half-open floor convention; the assertion about open-cell interiors is exact. The formula for the Lebesgue measure is therefore

    μ(I_h)=2(n−h)/(nh) · Σ_{n−h≤J<n, gcd(J,h)=1} 1/J − 2φ(h)L_h   (h≥2),
    μ(I_1)=1/n.

Each listed interval has strictly positive length.

Proof: A phase for which h is the sole bad coordinate must lie within 1/(nh) of a/h. That fraction is reduced; otherwise its smaller denominator would have a still smaller distance to an integer. Conversely write α=a/h+δ, 0<δ<1/(nh), and inspect every other coordinate j. If j=mh with m≥2, its fractional part is mhδ. The lower clearance is therefore δ≥1/(2nh) if any such multiple exists; the upper clearance holds automatically. If j is not a multiple, its fractional part is r/h+jδ where r≡ja mod h, 1≤r<h; it does not wrap since jδ<1/h. The lower clearance is automatic. The upper clearance requires δ<(n(h−r)−h)/(nhj). If h−r≥2 this exceeds 1/(nh), since 2n−h>n−1. Thus only residue r=h−1 can bind, and the largest j in that class is J(a,h). In fact J≥n−h by its maximality, so U≤1/(nh). All reduced a produce exactly the listed invertible residues J in the last h indices. When 2h<n, J≤n−1<2(n−h) ensures U>L. If 2h≥n, L=0 and the same conclusion holds. Reflection exchanges the two forbidden bins on the interiors. Distinct intervals cannot overlap in positive length because the sole bad coordinate and its nearest rational center are then fixed. This proves the formulas.

## Every single-coordinate puncture admits an exact multiplicity law

Consider gauge-normalized profile v_i=0 except v_h=d≠0 mod n. Let g=gcd(d,n). Its witnesses occur only in I_h, because no other bin is changed and an unpunctured vector has no witness. The shifts s∈Z/n pass at a fixed cell in I_h in precisely

    n−g shifts when g>1, and n−2 shifts when g=1.

Indeed s d ranges over the multiples of g, each g times. For R_h=0 we must avoid 0,n−1; for R_h=n−1 avoid 0,1. In a proper subgroup only zero is present from either forbidden pair; a full group contains both. Thus the exact number of (s,cell) witnesses equals the stated shift factor times the number of Farey microcells contained in I_h; their total phase mass equals that factor times μ(I_h). The cell number itself is the sum of one plus the count of internal reduced Farey rationals of order n−1 after multiplying each interval by n. Both ends are cell cuts (L from 2h when present, U from J). This is a literal cell count, not randomized sampling.

At n=14 the respective cell counts for h=1,…,13 are

    58,28,32,18,22,8,42,40,48,24,50,12,24.

The unique minimum single-puncture normalized profile is h=6,d=7, giving 7·8=56 witnesses, and μ(I_6)=7/858 per odd shift. At n=15 the counts are 64,32,36,28,36,12,26,48,56,20,62,16,42,12, hence h=6 or14, d=5 or10 gives 10·12=120. These agree with the archived near-blockers. No global minimum beyond the puncture subfamily is asserted.

## Sharper low-hole width: the first large-tail cutoff is linear in n

For h≤(n−1)/2 there is a *single* interval of length at least 1/(4n²) in [0,1/2]. For h≥3 other than 6, reduced residue gaps modulo h are at most h/2: if h is odd use ±1 and (h±1)/2; if 4|h use ±1 and h/2±1; if h≡2 mod4 and h≥10 use ±1 and h/2±2, whose gcd with h is 1. These explicit marks give the claimed gap bound (also for h=3,4). Therefore choose J in [n−h,n−h+h/2]. Then

    U−L=(2(n−h)−J)/(2nhJ) ≥ (n−3h/2)/(2nhn) ≥ 1/(4n²),

since h≤n/2. For h=2 choose J≤n−1, giving width≥(n−3)/(4n²)≥1/(4n²); for h=6 choose J≤n−3 since the maximum coprime gap is 4, giving ≥(n−9)/(12n²)≥1/(4n²) for n≥13. For h=1 use width1/(2n). A reflected positive interval lies wholly in the desired half circle: the rational centers for h>2 have distance at least 1/(2h) from the half-circle boundaries, greater than the displacement 1/(nh); h=1,2 are immediate. 

Consequently a core obtained by deleting **any number** of clocks from [1,n−1] and including one named low deletion inherits this safe interval, even if no other hole is used. If r further integer tails remain and 2r<n, the usual union-bound over this interval gives the all-large-tail cutoff

    B ≤ floor(8r n²/(n−2r))+1,

linear in n for fixed r (in particular r=2, n≥7). This improves the [peer first-cutoff polynomial bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798674064234469) on the low-hole branch. All-high holes and the subsequent already-intersected small-tail interval bank require additional analysis; no unrestricted LRC conclusion.

## Exact replay

```js
function gaugePuncture(n){
 function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
 let a=[];for(let i=1;i<n;i++)for(let r=0;r<=n*i;r++)a.push([r,n*i]);
 a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let F=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]);
 const intervals=Array.from({length:n},()=>[]),counts=Array(n).fill(0),seen=Array(n).fill(0);
 for(let h=1;h<n;h++)for(let a=0;a<h;a++)if(gcd(a,h)===1){
  let L=2*h<n?[1,2*n*h]:[0,1],J=0;for(let j=n-1;j>=1;j--)if((j*a+1)%h===0){J=j;break}
  let U=h===1?[1,n]:[n-h,n*h*J];
  const add=(x,y)=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]];
  let lo=add([a,h],L),hi=add([a,h],U);
  intervals[h].push([lo,hi]);intervals[h].push([[hi[1]-hi[0],hi[1]],[lo[1]-lo[0],lo[1]]]);
 }
 for(let i=0;i+1<F.length;i++){let [x,y]=F[i],[u,v]=F[i+1],m=x*v+u*y,d=2*y*v,bad=[];
  for(let j=1;j<n;j++){let z=Math.floor(n*((m*j)%d)/d);if(z===0||z===n-1)bad.push(j)}
  if(bad.length===1)counts[bad[0]]++;
  let pred=-1;for(let h=1;h<n;h++)for(let [lo,hi] of intervals[h])if(m*lo[1]>lo[0]*d&&m*hi[1]<hi[0]*d){if(pred>=0)throw Error("overlap");pred=h;seen[h]++}
  if((bad.length===1?bad[0]:-1)!==pred)throw Error("puncture "+n+","+i+","+bad+" "+pred)
 }
 return{n,cells:F.length-1,counts:counts.slice(1)}
}
let total=0;
for(let n=3;n<=35;n++){let r=gaugePuncture(n);total+=r.cells;if(n===14||n===15)console.log(r)}
console.log(total)
```

Actual count 116,412 physical open cells checked. All midpoint predicates matched the formula exactly, with no two predicted interiors overlapping.

## Archive transfer

* [THM-622 Farey void reduction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-622-farey-cell-void-reduction.md) keeps rational boundaries rather than a floating margin.
* [S134 Farey roof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_farey_roof_apmaxgap_opus_S134.py) traces the two adjacent rational gap owners. Here the entire single-puncture safe interval is indexed by the largest residue−1 denominator J.
* [First-clearance improvement ratio](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-farey-first-clearance-improvement-ratio.md) prices named Farey-cell length before discarding its denominator. We provide a finite exact μ instead of a limiting law.
* The [two-hole interval compiler](https://github.com/eliottcassidy2000/each-problem/commit/8d9c2370639349cd8cf373db88236792e2955a54) proves the physical scaled family through K=50; our symbolic width lowers the first cutoff for cores with a low hole at every order. It does not replace the physical lift bank or prove subsequent intersections nonempty.
