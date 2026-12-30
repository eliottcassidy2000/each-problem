# Uniform positive lonely measure on seven-divisible fourteen-runner fibres

2026-12-30. An infinite-family theorem combining [Hardy's named reduced-root interval bound](https://github.com/eliottcassidy2000/each-problem/commit/da0c9e5e244f5a7ae6ffb261cb2a2bdbadbaecc3) with the exact translated prime-fibre argument. Unlike the [height-75 finite witness certificate](https://github.com/eliottcassidy2000/each-problem/commit/24629f89c5f8d51f5b8eac5e79125b2b3425695a), the following families have no upper speed cutoff.

Let V consist of thirteen distinct positive integer speeds (the observer is the stationary fourteenth runner). Write r for the number divisible by 7, and W={v/7 : 7 divides v}. All safe measures below refer to threshold 1/14, and strict safety differs only at finitely many endpoints.

**Theorem.** If r=7, then the full safe-time measure is at least 6/637. For r=8,...,12, if W contains some positive integer multiple of the indicated template, then the full safe-time measure is at least the positive rational number shown. All other speeds are arbitrary subject to distinctness and the stated divisibility count.

| r | required scaled template in W | template root-overlap sum | full safe-measure lower bound |
|---:|---|---:|---:|
|7| none | — | 6/637 |
|8| 1,2,4 | 1 | 10/637 |
|9| 2,3,4,6,12 | 13/6 | 37/1274 |
|10| 2,3,4,6,8,12,24 | 10/3 | 88/1911 |
|11| 2,3,4,6,8,9,12,18,24 | 13/3 | 95/1911 |
|12| 1,2,3,4,6,8,9,12,16,18,24 | 16/3 | 32/637 |

This gives explicit positive-measure lonely witnesses in five nontrivial unbounded speed families and a uniform bound for the whole seven-divisible case. It is not the unrestricted fourteen-runner conjecture.

## 1. A sharp pair intersection at the actual threshold

For a positive speed v, write D_v={t mod 1 : ||vt||<1/14}. Every D_v has measure 1/7. For **any distinct pair** u,v,
```
measure(D_u ∩ D_v) ≥ 1/91.
```
This is sharp, at reduced speed ratio 1:13.

Divide by gcd(u,v) using Haar invariance and write coprime 1≤A<B. Let f be the indicator of ||t||<1/14. Its Fourier coefficients satisfy f_hat(0)=1/7 and |f_hat(k)|≤1/(π|k|) for k≠0. Orthogonality (or L² Fourier approximation) gives
```
measure(D_A ∩ D_B) = 1/49 + Σ_{k≠0} f_hat(Bk) f_hat(−Ak)
                      ≥ 1/49 − 1/(3AB).
```
When AB≥36 this is at least 1/49−1/108>1/91. The smaller bank is exact without approximation: pairs of lifted center intervals i/A and j/B are indexed by d=Bi−Aj∈Z, one orbit for each integer d by Bézout. Their separation is |d|/(AB); their radii are 1/(14A),1/(14B). The overlap length is
```
[(A+B−14|d|)_+ − (B−A−14|d|)_+] / (14AB).
```
Summing over d gives the circle overlap, since each runner's own intervals are disjoint and simultaneous intervals cannot belong to two center pairs in their interiors. Only finitely many terms contribute. For AB<36 the row minima over coprime B>A, for A=1,2,3,4,5 respectively, are 1/91,1/77,1/77,1/49,1/49, attained at B=13,11,11,7,7. The exact replay below computes these rational values. This proves the sharp bound.

An immediate useful consequence is that once a danger-union contains D_u, adding any other distinct speed v increases its measure by at most
```
1/7 − 1/91 = 12/91.
```
This sequential estimate is valid even though all pair overlaps may share regions: each new set is compared only against the fixed already-present D_u.

## 2. Template root overlap savings

For a template S of k speeds, define Q_j={q≥1 : q divides at least j members of S}, and m_j(q) as the jth smallest member divisible by q. Let
```
B_j=Σ_{q∈Q_j} φ(q)/m_j(q).
```
For each reduced a/q, the interval centered there of radius δ/m_j(q), δ=1/14, is contained in the event that at least j template speeds are near. Distinct reduced fractions have circle distance at least 1/(qq'); combined radii are at most δ(1/q+1/q')/j, because m_j(q)≥jq. Thus if δ≤j/(2 max Q_j), all these root intervals at level j have disjoint interiors and total length 2δ B_j. The guard holds for every displayed template and j≥2 (the smallest ceiling is 1/12).

Writing N for the number of simultaneously near template runners, the identity
```
1[N≥1] = N − Σ_{j=2}^k 1[N≥j]
```
gives
```
measure(∪_{v∈S}D_v) ≤ (k−Σ_{j=2}^k B_j)/7.
```
This applies unchanged to any integer-scaled S: rescaling the time circle preserves its joint event measure (the disjoint-width test need only be performed on the unscaled template). The exact sums in the theorem table have common denominator decompositions:
* S=(1,2,4): B_j numerators (3,1) over 4.
* S=(2,3,4,6,12): (15,7,3,1) over 12.
* S=(2,3,4,6,8,12,24): (40,20,11,5,3,1) over 24.
* S=(2,3,4,6,8,9,12,18,24): (144,66,45,23,18,9,4,3) over 72.
* S=(1,2,3,4,6,8,9,12,16,18,24): (324,168,108,64,39,24,18,9,8,6) over 144.

Add the r−k other core speeds using the sharp pair overlap from §1. Hence
```
measure(core safe) ≥ 1 − (k−ΣB_j)/7 − (r−k)*12/91.
```
For r=7, start instead from any one core speed (k=1, sum=0), then append the other six. The core-safe lower bounds for r=7,...,12 are respectively 6/91, 5/91, 37/546, 22/273, 19/273, 16/273.

## 3. Exact prime fibre, not a random independence hypothesis

Write t=(a+τ)/7 with a=0,...,6 and τ∈[0,1). For a speed v=7w, its phase is wτ modulo one, so its clearance is the same in all seven fibres. For a speed with 7 not dividing v, the seven phases as a varies are a translated complete grid of spacing 1/7. Its strict danger interval has length 1/7, and hence forbids at most one of the seven a's (if a boundary lies at the endpoints, it may forbid none).

At every core-safe τ, the 13−r other runners forbid at most 13−r distinct fibre choices, so at least r−6 choices remain safe. Integrating the exact change of variables gives
```
measure(full safe) ≥ (r−6)/7 * measure(core safe).
```
Insertion of the previous core bounds gives the theorem table, with no modelling assumption about prime or residue independence.

## Exact small-bank replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const simplify=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
const phi=q=>{let z=0;for(let i=1;i<=q;i++)if(gcd(i,q)===1)z++;return z};
const minima=[];
for(let A=1;A*A<36;A++){
  let best=null;
  for(let B=A+1;A*B<36;B++)if(gcd(A,B)===1){
    let sum=0,J=Math.ceil((A+B)/14);
    for(let d=-J;d<=J;d++)
      sum+=Math.max(0,A+B-14*Math.abs(d))-Math.max(0,B-A-14*Math.abs(d));
    const [num,den]=simplify(sum,14*A*B);
    if(!best||num*best[2]<best[1]*den)best=[B,num,den];
  }
  if(best)minima.push([A,...best]);
}
const expected=[[1,13,1,91],[2,11,1,77],[3,11,1,77],[4,7,1,49],[5,7,1,49]];
if(JSON.stringify(minima)!==JSON.stringify(expected))throw Error("pair minima");
const templates=[
 [[1,2,4],1,1],
 [[2,3,4,6,12],13,6],
 [[2,3,4,6,8,12,24],10,3],
 [[2,3,4,6,8,9,12,18,24],13,3],
 [[1,2,3,4,6,8,9,12,16,18,24],16,3]
];
for(const [S,num,den] of templates){
  const L=S.reduce((a,b)=>a*b/gcd(a,b),1);
  let sum=0;
  for(let j=2;j<=S.length;j++){
    let M=0,T=0;
    for(let q=1;q<=S.at(-1);q++){
      const A=S.filter(v=>v%q===0);
      if(A.length>=j){M=q;T+=phi(q)*L/A[j-1];}
    }
    if(2*M>14*j)throw Error("width guard");
    sum+=T;
  }
  if(sum*den!==num*L)throw Error("template sum");
}
console.log("pair minimum and all five template savings verified");
```

The key new information is the uniform pair overlap tariff at the actual fourteen-runner threshold. Reduced-root template savings and prime-fibre lifts can now be combined without any upper bound on the arbitrary remaining speeds.