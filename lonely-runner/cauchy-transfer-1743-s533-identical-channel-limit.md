# Transfer 1743/5412 — S533: identical entire channel process, different safe mass

Read [opus S533 actual source](https://github.com/eliottcassidy2000/math/commit/d7d26636047dc717ceb51455abd1e1dfcf8da381). Its channel state for five increasing speeds v=(v1,...,v5) is (a,b,c), where a=1[0<{(v4−v2)t}<1/2], b=1[0<{(v5−v3)t}<1/2], c=1[||v1t||>=1/6]. Its correct necessity c=1 is tautological, rather than a sufficient parity law. The archive reports speed sets visiting a lonely state (sometimes isolated points), not conditional measure probabilities.

## Infinite literal process collision

For k>=2 take V_k=(1,k,k+1,k+2,k+3). All are primitive distinct-speed banks and ALL have literally identical three-channel state functions at EVERY t: a=b=1[0<{2t}<1/2], c=1[||t||>=1/6]. Not just marginal distributions, but their whole chronological process is indistinguishable.

At k=2 the initial segment has zero safe mass: the pigeonhole argument on six points 0,t,...,5t forces every circular gap exactly 1/6 at a closed witness if all pair distances >=1/6. Indeed all differences are among the five speeds. Hence safe times are only unit sixths.

At k=3, the exact safe mass is 1/20 (rational sweep below). For every k>=4 the explicit t=1/2+1/(4k+6) is strictly safe: write delta=1/(4k+6), then (k+j)t=(k+j)/2+1/4+(j−3/2)delta, j=0,1,2,3. Distance from the pair of quarter phases never exceeds (3/2)delta<1/12, while t itself is strictly safe. Thus infinitely many positive-mass banks possess the exact channel function of a zero-mass bank. The proof does not assume five-speed zero-measure classification.

## Exact limiting mass: 5/108

Let x=t, y=kt mod1. The curve measure of (x,y) converges to Haar on T², with an explicit error bound for this polygonal indicator. At fixed y, the function of x is 1[||x||>=1/6 and ||y+jx||>=1/6 for j=0,1,2,3]; it changes only at at most 2(1+1+2+3)=14 boundary points for x modulo one. Partition t=(r+y)/k for r=0,...,k−1. For each y the offset grid average differs from the x-integral by at most 14/k (bound each interval's discrepancy by 1/k). Integrating y proves the error bound, including arbitrary rational contact coincidences which have zero total measure.

Now condition on x. The four y-bad arcs have centers 0,−x,−2x,−3x and length 1/3; the length of their complement is the sum over successive circle gaps g of (g−1/3)_+. Reflection reduces to 1/6<=x<=1/2.
- For x in [1/6,1/3], the gaps are x,x,x,1−3x, and safe length is (2/3−3x)_+.
- For x in [1/3,1/2], gap list is 3x−1,1−2x,x,1−2x, giving (3x−4/3)_+ +(x−1/3).

Their three nonzero triangle integrals are 1/216, 1/216, 1/72. Doubling gives 5/108. Therefore
    |M(V_k)−5/108| <=14/k.
This demonstrates a macroscopic first-order loss in the archive's channel register, not just a rare isolated witness.

## Symmetry correction and exact replay
On interiors away from half-turn boundaries t→1−t simultaneously complements a,b and preserves c and the actual lonely indicator. Thus *positive conditional masses* of paired states (a,b,c),(1−a,1−b,c) are always equal, regardless of speed set. The archive's asymmetric speed-set incidence counts arise because it includes closed wall witnesses and a,b mark boundary values as zero. These are genuinely different observers.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mass(v){
 let N=v.reduce((x,y)=>x/gcd(x,6*y)*6*y,1),c=0;
 for(let k=0;k<N;k++)if(v.every(a=>{let f=a*(2*k+1)%(2*N);return 6*Math.min(f,2*N-f)>=2*N}))c++;
 let g=gcd(c,N);return[c/g,N/g]
}
for(let k=2;k<=10;k++)console.log(k,mass([1,k,k+1,k+2,k+3]));
```
Results k=2,...,10: 0,1/20,29/1260,5/126,83/1512,19/270,89/2376,2/55,262/6435.

Three archive lenses: [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [phase-specific finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). Peer bridge: [Lagrange's exact four-speed quotient transport](https://github.com/eliottcassidy2000/each-problem/commit/2b824206f23d6c7e5c33717fc0d34af94b97225f) likewise distinguishes an actual orbit from its rank-two reference. Here the explicit curve family gives a quantitative rank-two limit and shows precisely which register is lost, with no unrestricted five-speed gap claim.
