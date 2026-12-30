# Complete one-omission gate ruler: every local-cover completion has a positive interval

[S397](https://github.com/eliottcassidy2000/math/commit/e675c85374c374da136e85a1a2919fceb0652404) compared Egyptian fractions and n=16 local endpoint-cover completions. We solve the latter family exactly, without using an Egyptian split as a proxy for a geometric cover.

At threshold 1/n, take n-1 moving speeds V={1,...,n} minus q, where 1<=q<n and n>=3. Thus the maximal speed n is retained. We prove EVERY such set has a positive safe interval, and give its entire safe chamber profile.

## Exact chamber law with gate included

The full n-speed ruler cannot have all distances >=1/n: the n+1 points 0,x,...,n x would have pairwise circular distance >=1/n, impossible. Therefore every safe x for V has ||qx||<1/n.

For q>=2, write x=a/q+s h, gcd(a,q)=1, s=+/-1, 0<=h<1/(nq). A nonunit numerator would leave a smaller denominator-speed violation. As in [S383](https://github.com/eliottcassidy2000/each-problem/commit/79c1f5bc40cec776acdc6907a82d1c266bb77afc), for any retained nonmultiple j<=n only the phase aj=-s mod q can fall below the threshold in this displacement, since jh<1/q. Let J be the largest j<=n in that unit residue class. Then the upper threshold is exactly (n-q)/(nqJ). Here J>=n-q+1, so it is strictly less than 1/(nq). The lower threshold is 1/(2nq) if 2q<=n, because speed 2q is retained, and 0 if 2q>n.

Accordingly:
- if 2q<=n, all chambers are the two separate arms for each reduced a/q with h from 1/(2nq) to (n-q)/(nqJ);
- if 2q>n, the two arms join at a/q, with h from 0 to the same upper bound.

No extra unit-root singleton at denominator n can occur because speed n itself forbids those points. The first type has positive width since J<=n<2(n-q) if q<n/2; when q=n/2, speed n is divisible by q and cannot be J, hence J<n=2(n-q). The second has positive width trivially. For q=1 the retained speeds 2,...,n give x in [1/(2n),(n-1)/n²] or its reflection, also positive.

The exact maximum gap is thus:
* q=1: (n-2)/(2n²);
* 2q<=n, q>=2: (2(n-q)-J_min)/(2nqJ_min), first J_min>=n-q+1 coprime to q;
* 2q>n: (n-q)/(nq) times max over unit j mod q of [1/J(j)+1/J(q-j)], J(j)=j+q floor((n-j)/q).

This is a complete closed arithmetic formula, not the heuristic that an omitted unsplit Egyptian residue forces an even breaker.

## Exact n=16 seed completion

A maximal speed 16 whose endpoints are all protected by lower speeds forces all eight odds and speed 8, by [the exact nine-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/751ce686a71cddb9a67a5689aa82dbbfca247f25). With 15 distinct moving speeds and maximal speed exactly 16, any completion then is precisely a single omission q in {2,4,6,10,12,14}. The exact maximum gaps for these six choices are respectively

    13/960, 11/1664, 3/704, 3/364, 1/140, 1/264.

Thus all such lower completions retain positive measure; omission 14 is best among them and its ratio to the threshold is 2/33. This closes the entire bounded maximal-16 local-cover completion, not the unbounded LRC16.

## Egyptian split is a separate arithmetic register

For n/2<c<n, a positive two-unit-fraction split n/c=1/b+1/d necessarily has one denominator 1, since both >=2 would make the sum <=1. Hence it is equivalent to (n-c)|c, or (n-c)|n. In particular for n a power of two, the splitable upper-half residues are exactly c=n-2^j with 2^j<n/2 (plus c=n/2 for the repeated split 1+1). For n=16 this is 12,14,15 (and 8). The equivalence does not distinguish the positive chamber status of the six completion choices: all six are safe regardless of this split test. Reciprocal arithmetic and endpoint geometry live on different exact registers.

## Independent exact interval union replay

All 1769 ordered pairs (n,q) for 3<=n<=60 matched exact direct interval unions.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function red(a,b){let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function W(n,q){
 if(q===1)return red(n-2,2*n*n);
 if(2*q<=n){let j=n-q+1;while(gcd(j,q)>1)j++;return red(2*(n-q)-j,2*n*q*j)}
 let best=[0,1];
 for(let j=1;j<q;j++)if(gcd(j,q)===1){
  let J=j+q*Math.floor((n-j)/q),K=q-j+q*Math.floor((n-(q-j))/q);
  let r=red((n-q)*(J+K),n*q*J*K);if(cmp(r,best)>0)best=r
 }return best
}
function maxGap(V,n){
 let T=[];for(let v of V)for(let j=0;j<=v;j++)
 T.push([[Math.max(0,n*j-1),n*v],[Math.min(n*v,n*j+1),n*v]]);
 T.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));
 let end=[0,1],best=[0,1];
 for(let [a,b] of T){if(cmp(a,end)>0){let d=red(a[0]*end[1]-end[0]*a[1],a[1]*end[1]);
   if(cmp(d,best)>0)best=d}if(cmp(b,end)>0)end=b}return best
}
let checks=0;for(let n=3;n<=60;n++)for(let q=1;q<n;q++){
 let a=W(n,q),b=maxGap(Array.from({length:n},(_,i)=>i+1).filter(x=>x!==q),n);
 if(cmp(a,b))throw Error([n,q,a,b]);checks++
}
console.log({checks,rows:[2,4,6,10,12,14].map(q=>[q,W(16,q)])})
```

No sample of the unbounded speed space is used to infer a global proof.
