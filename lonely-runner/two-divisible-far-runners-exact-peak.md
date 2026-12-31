# Two divisible far runners: exact marked Farey envelope

Extends the [single-runner top Farey boundary law](https://github.com/eliottcassidy2000/each-problem/commit/1b99ae8d54b2f3dabdab96437a56a04d48d9d936) without an independence assumption. Let q>=3, w=qa, v=qb with integers b>a>=2. Consider V={1,...,q-1,w,v} and maximal simultaneous distance h*=max_t min_(s in V)||st||. Set
```
h0 = a/(qa+1),
j = nearest integer to b/(qa+1).
```
(The choice on a nearest-integer tie does not matter.) Then the exact answer is
```
h* = h0                         if |b-j(qa+1)| >= a,
h* = (b-j)/(qb+1)                if |b-j(qa+1)| < a.
```
In every case the only maximizers mod 1 are t=h* and t=1-h*. This law is for the named two-tail family, not unrestricted Lonely Runner.

## Reduction to one real displacement

For 1/(q+1)<h<=1/q the base-safe Farey windows from the source are centered at primitive u=j'/q, with shoulders of lengths eps/c, eps/d, where eps=1/q-h and c+d=q. Both extra speeds vanish at u modulo 1. Thus feasible displacement magnitude delta on any shoulder is characterized by
```
0<=delta<=eps/min(c,d), ||w delta||>=h, ||v delta||>=h.
```
The widest shoulders (denominator 1), adjacent to 0 and 1, realize the full displacement interval [0,eps]; all others are subintervals. In particular h<=h0 by delta>=h/w. We first show h*>w/[q(w+2)], which is >=1/(q+1) since w>=2q.

Indeed at h=w/[q(w+2)], eps=2h/w. If the fast runner is already safe at delta=h/w, we have a strictly interior displacement. Otherwise write r=v/w>1. The first fast phase r h lies in a bad interval around a positive integer, so r h>1-h and r>(1-h)/h>=q-1>=2. Move to the following fast safe start, increasing delta by at most 2h/v. Then delta<2h/w=eps; furthermore delta< (1-h)/w, since r(1-2h)>2h for h<1/3 and r>2. The slow phase is strictly between h and 1-h. Perturb slightly to get both tail distances >h with delta<eps (in the initially safe case, if at the upper endpoint of a fast safe arc, use the next start, where the same reasoning applies; if at the lower endpoint increase a little). Thus a higher clearance is possible by continuity. This proves the strict bound. Consequently at h* we have eps<2h*/w; all shoulders with denominator >=2 are excluded by the slow runner's necessary delta>=h*/w. Only the two denominator-1 shoulders remain, where t or 1-t equals 1/q-delta.

## Exact peak

At h0, delta=h0/w=eps is forced. Its fast phase is r h0=b/(qa+1). Hence if |b-j(qa+1)|>=a, we attain h0 at precisely the two marked times.

Otherwise the fast phase lies in (j-h0,j+h0), j>=1. Write c=b-j(qa+1), so -a<c<a. On the left side of this fast gap, the slow constraint v delta>=r h and v delta<=j-h imply h<=h_L=j a/(a+b). On the right side, delta<=eps and v delta>=j+h imply h<=h_R=(b-j)/(qb+1). For h in (max(h_L,h_R),h0] the entire feasible displacement range lies strictly inside the fast gap. Both candidates are strictly below h0 under the strict gap condition.

In fact h_R>h_L always in this integer family:
```
(b-j)(a+b) - ja(qb+1)
   = b(a+c)-2ja
   >= b-2ja
   = j((q-2)a+1)+c
   >= (q-3)a+2 > 0.
```
At h_R choose delta=1/q-h_R=(j+h_R)/v. It satisfies delta>=h_R/w since h_R<h0. It is also <=(1-h_R)/w: at h0 the next fast safe start has displacement at most h0/w+2h0/v <(1-h0)/w by the same ratio argument, and decreasing h to h_R decreases the left side (j+h)/v and increases the right side. Thus fast is exactly at its safe start, slow lies within its first live interval. The preceding strict lower bound on h* together with the upper bound h*<=h_R proves h_R>1/(q+1), so the source Farey window is valid at the candidate. This establishes equality.

At the optimum h_R>h_L the left side of the fast gap is impossible; the right side requires delta>= (j+h_R)/v=eps, so the displacement is exactly eps. Consequently the only maximizing times are t=h_R and its reflection, as asserted. No need for a longer clock search or generic optimization.

## Exact computational replay

The following compares every piecewise-linear max-min breakpoint for 2,882 cases q=3..15, w<=100, v<=150. It also counts all maximizing positions in [0,1/2]; affine pieces have nonzero active slopes, so no plateau can be missed. 2,337 base cases and 545 right-gap cases passed, with exactly one position in the half interval.
```js
function maxM(S){
 let ds=new Set;for(let i=0;i<S.length;i++){ds.add(2*S[i]);for(let j=i+1;j<S.length;j++){ds.add(S[i]+S[j]);ds.add(S[j]-S[i])}}
 let a=0,b=1,pts=new Set;let gcd=(a,b)=>b?gcd(b,a%b):a;
 for(let k of ds)for(let j=0;2*j<=k;j++){
  let z=k;for(let v of S){let x=v*j%k;z=Math.min(z,x,k-x)}
  if(z*b>a*k){a=z;b=k;pts.clear()}
  if(z*b===a*k){let g=gcd(j,k);pts.add(`${j/g}/${k/g}`)}
 }
 return[a,b,pts.size]
}
let cases=0,base=0,right=0;
for(let q=3;q<=15;q++)for(let w=2*q;w<=100;w+=q)for(let v=w+q;v<=150;v+=q){
 let a=w/q,b=v/q,j=Math.floor(b/(q*a+1)+.5),n=a,d=q*a+1;
 if(Math.abs(b-j*d)<a){n=b-j;d=q*b+1;right++;}else base++;
 let [x,y,p]=maxM([...Array.from({length:q-1},(_,i)=>i+1),w,v]);
 if(x*d!==y*n||p!==1)throw Error([q,w,v,x,y,n,d,p]);
 cases++;
}
console.log({cases,base,right})
```

The integer obstruction excluding the left-gap branch is specific to both tails divisible by q. Arbitrary phases or q=2 need a different marked analysis. For the full high-clearance measure, each shoulder contributes the intersection of two periodic live windows after scaling, not a product of their lengths.
