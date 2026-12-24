# Pass 246 — July17 Codex S68: consecutive-block two-scale safe mass

Actual source [a80a3d2e6d34c73abc8b3de063ddf760a689fb63](https://github.com/eliottcassidy2000/math/commit/a80a3d2e6d34c73abc8b3de063ddf760a689fb63), LRCC8ConsecutiveWitness; the archived Hunter lower bound for eight consecutive speeds is extended to an exact large-base limit at every block length.

Let μ(a,k) be Lebesgue measure of t mod1 with ||(a+j)t||≥1/14 for 0≤j<k. Define μ_k as area on the 2-torus of {(t,x): ||x+jt||≥1/14 for all 0≤j<k}. Then

    |μ(a,k)−μ_k| ≤ (5/2) k(k−1)/a.

Partition t into the a intervals [r/a,(r+1)/a), write t=(r+x)/a. Freeze each offset jt at jr/a: the actual versus frozen predicates differ only when the phase lies within j/a of either boundary of the danger interval, a set of x-length at most 4j/a. Total error ≤2k(k−1)/a. The frozen integral is a Riemann sum of S(t), the safe x-length at time t; |S(t)−S(t')|≤2Σj|t−t'|=k(k−1)|t−t'| by symmetric-difference bounds on moving intervals. Riemann error ≤k(k−1)/(2a). This is deterministic, not an independence assumption.

## Exact Farey formula
For adjacent a0/b,c0/d in Farey order k−1, put x=bt−a0, y=c0−dt on the interval. The gaps between k marks 0,t,…,(k−1)t, mod1, have lengths x,y,x+y with multiplicities k−b,k−d,b+d−k. Proof: the clockwise candidate successor of index j is j+b for j<k−b, j−d for j≥d, and j+b−d otherwise. The ranges are disjoint since b+d≥k, all images are valid and form a permutation. Their positive forward distances sum to d x+b y=1, so the permutation is a single clockwise tour, yielding the literal gap list. The safe x-length is the sum of positive excesses (gap−1/7)_+. Write T(s,t) for the average of (linear interpolation from s to t −1/7)_+ over [0,1]; it is zero if both ≤1/7, their mean minus 1/7 if both ≥1/7, and otherwise (max(s,t)−1/7)^2/(2|s−t|). Integrating each Farey cell gives exact rational

    μ_k = Σ_adjacent 1/(bd) [
      (k−b)T(0,1/d) + (k−d)T(1/b,0) + (b+d−k)T(1/b,1/d)].

For k=8 this is 429/1715≈0.250146, k=9 1088/5145, k=10 2818/15435, k=11 697/4410, k=12 3427/24255, k=13 8599/67914≈0.126616. These are limits as a→∞, not universal actual measure minima.

## All large-k rational law and periodic third term
For k≥13, the only contributing Farey cells touch a denominator b≤6; both ends cannot be small because b+d≥k. The other denominator is d=k−u, 1≤u≤b, gcd(k−u,b)=1. Each such pair (b,d) appears twice, one for either orientation around a small denominator fraction (for b=1 the two endpoint fractions each supply one). Integrating the two nonzero gap contributions gives the compact exact formula

    μ_k = Σ_{b=1}^6 Σ_{1≤u≤b, gcd(k−u,b)=1}
     (7−b)^2/(49 b²) · [u/(k−u)+(b−u)/(k−u−b)].

This is rational in k on every residue class mod30 (the gcd tests for b=4 need only parity). Expanding the bracket gives b/k + b²/k² + [b³+b u(b−u)]/k³ + O(k^−4), uniformly in the finite bank. Therefore

    μ_k = 48/(35k) + 129/(49 k²) + C(k mod30)/k³ + O(k^−4).

C is given by the same finite sum with bracket replaced by b³+b u(b−u). Exact min 1891/245 at k≡7,13,17,23 mod30; max 411/49 at k≡0 mod30. Summing the first two coefficients uses φ(b) allowed u in each b row. A physical double-scaling consequence: when a/k³→∞, k μ(a,k)→48/35; for a/k^5→∞ the displayed third coefficient also transfers with o(k^−3) error. No uniform fixed-base asymptotic is claimed.

Exact rational replay for μ_k (algorithm outputs table above):
```js
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>add(x,[-y[0],y[1]]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]),div=(x,y)=>R(x[0]*y[1],x[1]*y[0]);
function tail(a,b){a=sub(a,R(1,7));b=sub(b,R(1,7));if(a[0]<=0n&&b[0]<=0n)return R(0);
 if(a[0]>=0n&&b[0]>=0n)return div(add(a,b),R(2));if(a[0]<0n)[a,b]=[b,a];
 return div(mul(a,a),mul(R(2),sub(a,b)))}
function measure(k){let N=k-1,a=0,b=1,c=1,d=N,t=R(0);while(true){
 t=add(t,mul(R(1,b*d),add(add(mul(R(k-b),tail(R(0),R(1,d))),mul(R(k-d),tail(R(1,b),R(0)))),mul(R(b+d-k),tail(R(1,b),R(1,d))))));
 if(c===1&&d===1)break;let z=Math.floor((N+b)/d);[a,b,c,d]=[c,d,z*c-a,z*d-b]
}return t}
for(let k=2;k<=40;k++)console.log(k,measure(k).join("/"));
```
Independently checked all 16,871 Farey cells for k=2,…,55 by evaluating at mediants, sorting actual rational circle positions, and comparing the complete gap multiset with x,y,x+y and their counts. Exact third coefficient verified for all 60 residues modulo 60, yielding the stated period-30 extrema.

Peer connection: the named AP covariance window theorem e7615302f5aeeee0fe789467a75903ae462b134c similarly isolates small-denominator windows but measures empty named sectors rather than translated circle gaps. This two-scale law retains *one physical time for both coordinates*: it proves convergence with a quantified error, not an unwarranted replacement by independent coordinates. It does not solve general LRC or show that unrelated speeds can use the same safe window.
