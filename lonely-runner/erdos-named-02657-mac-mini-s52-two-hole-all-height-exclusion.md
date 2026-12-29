# Two-hole covering frontier: remove the speed cap by clipping the actual safe intervals

Transfer 375/5399, source index 2657, [mac-mini S52, HYP-3732, MISTAKE-088](https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d).
The source correctly retracts a numerical transition at n=12 after recognizing the cap V=72 misses the scale n(n−1). Its proposed Stern–Brocot ray is not itself a proof that every optimal primitive covering set lies on that ray. Here we remove the artificial speed cap in a substantial physical subfamily.

**Exact classification (finite n, unbounded speeds).** Let D=n²−n+1, h=n/D, and let S be a primitive set of n−1 distinct positive integers, covering every divisor q=2,...,n (some selected speed is divisible by q). Suppose S retains at least n−3 elements of {1,...,n−1}. For every 11<=n<=50, M(S)>=h, with equality possible at {1,...,n−2,n(n−1)} (see the [exact dense-core formula](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1)). The same method enumerates all eleven distinct strict beaters in this subfamily over 7<=n<=10. This includes sets at arbitrary height, even though the verification of the n range is finite. No unrestricted LRC claim.

## Removing the artificial height cutoff

Write S=A union {b,c}, A={1,...,n−1} minus two distinct indices, b<c, neither in A (b or c may refill a missing index). Use z=Dt, and restrict to 0<=z<=D/2 by reflection. Let I be the exact union of closed core-safe intervals, i.e. for j in A, ||jt||>=h. A speed v has safe intervals in z coordinates
[(Dk+n)/v,(D(k+1)−n)/v].
Intersect these strips, preserving endpoints as rational numbers. Let W>0 be the largest component length in z coordinates.

On any interval of physical length L, the open dangerous set of speed v has measure at most 2h L+2h(1−2h)/v. Indeed the full periods contribute their duty 2h and the remainder of length f/v (0<=f<1) contributes at most min(f,2h)/v; subtracting the duty leaves at most 2h(1−2h)/v. This is the same translated periodic envelope proved more generally in [Klein's owner-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/e5496e4a11d6b864003e952c479b1e6d74d2c22c).

A strict beater must have the open dangerous sets of b,c cover the entire core-safe interval. Thus
(1−4h)W/D <= 2h(1−2h)(1/b+1/c) <= 4h(1−2h)/b.
Since n>=7 implies h<1/4, this bounds
b <= floor(4n(D−2n)/[(D−4n)W]).
This bound is derived from the actual core component, not chosen in advance.

For each b within that finite limit intersect I with its closed safe strip. Let J be the result, with largest component width W_b. If W_b>0, an interval of that length can be covered by the last speed's open dangerous set only if its length is at most the width 2n/c of one bad component. Hence c <= floor(2n/W_b). A zero-width case would require a separate analysis; the computation explicitly checks that none occurs among the tested b. Similarly W>0 for every tested core (also follows from the one-hole witness in [transfer 373](https://github.com/eliottcassidy2000/each-problem/commit/22e4e3efef1e81dc9353a965c8f68a0a1521607f): one of the two holes is <=n−2 and has a witness of clearance >=1/(n−1)>h).

Keep c in its required divisibility progression: the lcm of missing q not covered by A or b divides c. Check gcd=1 separately. Test whether J contains any safe point for c. On a component with endpoints L,R in z coordinates, this holds exactly iff
ceil((cL+n)/D)−1 <= floor((cR−n)/D).
The closed endpoint convention is essential: even a single common point rules out M<h. Empty intersections are precisely strict beaters by compactness.

Therefore for tested n the finite loop below is exhaustive over ALL positive b,c, even enormous ones, not a bounded ILP. No numerical optimization or presumed Stern–Brocot restriction is used.

## Results

Across n=7..50: 585307 first-outlier reads and 51982 final candidate checks, no zero-width residuals. Maximum calculated first cap 384, largest final cap 4800. For n=11..50 none beats the construction. Per-n data (n, first cap, second cap, first reads, final checks, distinct strict beaters):
```
7 47 70 291 106 5
8 56 96 385 204 4
9 73 126 500 182 1
10 44 160 583 135 1
11 57 198 702 171 0
12 71 240 971 196 0
13 64 286 1071 209 0
14 72 336 1407 380 0
15 123 390 1763 384 0
16 87 448 1915 289 0
17 80 510 2141 331 0
18 78 576 2653 329 0
19 88 646 2882 463 0
20 103 720 3684 605 0
21 142 798 4119 538 0
22 96 880 4252 460 0
23 110 966 4757 612 0
24 165 1056 5782 696 0
25 134 1150 6256 779 0
26 122 1248 7203 817 0
27 203 1350 7922 844 0
28 136 1456 8436 819 0
29 146 1566 8898 907 0
30 149 1680 10361 949 0
31 158 1798 10760 1106 0
32 162 1920 12817 1336 0
33 339 2046 13917 1320 0
34 227 2176 14676 1397 0
35 182 2310 15780 1622 0
36 189 2448 16946 1510 0
37 194 2590 17512 1539 0
38 203 2736 20351 1771 0
39 324 2886 21633 1729 0
40 216 3040 22405 1716 0
41 218 3198 23436 1889 0
42 230 3360 26325 1949 0
43 230 3526 26924 2305 0
44 321 3696 31158 2614 0
45 384 3870 32883 2697 0
46 256 4048 32906 2383 0
47 254 4230 34126 2662 0
48 284 4416 38386 2867 0
49 266 4606 39438 2995 0
50 283 4800 43994 3170 0
```
All strict beaters in this subfamily, including exact maxima checked independently by enumeration of pair-sum breakpoints (a representative maximizing time numerator before reduction is not needed here):
```
7 1,4,5,6,7,11 => 2/13
7 1,4,5,6,7,22 => 2/13
7 1,4,5,6,7,33 => 6/37
7 1,3,4,5,7,24 => 5/31
7 1,2,5,6,7,8 => 2/13
8 1,2,3,4,5,7,24 => 4/29
8 1,4,5,6,7,11,16 => 2/15
8 1,3,4,5,7,11,24 => 2/15
8 1,2,5,6,7,8,39 => 2/15
9 1,2,3,4,5,7,18,40 => 5/41
10 1,2,3,5,6,7,8,9,30 => 4/37
```
Every one happens to be on the source's ray, but this finite observation cannot decide whether the unrestricted optimum always is. For n=11 the known 3/31 witness is outside the retained-core subfamily. For n=6, [S42's exception](https://github.com/eliottcassidy2000/each-problem/commit/3b814da7b5baa05d8099119f177f83b15f1b360c) has M=4/23, an off-ray value. No assertion on the actual all-family optimum at n=6.

## Mechanism connections and next test

- [Opus S217](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e) retains marked transition orbit corrections rather than raw n choose 2, a parallel to deduplicating actual speed sets over many two-hole labels.
- [Codex S5](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e) provides the private q-debt / arc-width separation: adapt it here to two outliers by deriving the first cap from the joint duty bound, then enforcing remaining divisibility in the final cap. This is a literal extension of the arc-width tactic, not a proof of the general private-debt crossing conjecture.
- [KPS S134](https://github.com/eliottcassidy2000/math/commit/359d4da33b68fa3e11d2dfdaf2dea55976ddba61) prunes a marked cube using witnessed impurity and only enumerates the residual; analogous distinction between sound pruning and a source of upper bounds on speed height.
- [Peer's exact two-return window formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/9187736fa0a9e9d5d0df7848243a013191a01c43) similarly keeps relative overlap rather than pricing two windows independently. Our second cap depends on actual J, where the first comb has already intersected the named core components. No tournament/runner equality is asserted.

The new question is whether W_b>=1/(n−2) in z coordinates uniformly for all relevant b (the final cap 2n(n−2) held at every n=10..50), or whether an exceptional core forces a narrower interval. A uniform width bound or direct joint-comb certificate would push from finite n to all n.

## Replay (integer rational arithmetic)

This code uses integer numerators and denominators; exact floor/ceil can be guarded by testing the product inequalities. All operations in this n-range are far below 2^53 (speeds <=4800 and endpoints have denominators at most 384 in the final intersection J; missing q are at most the two holes and n). The floor routine additionally checks exact division via the remainder. To avoid a silent false negative the program throws on a zero-width residual.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function div(a,b){
  let q=Math.floor(a/b);
  if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||
     !(q*b<=a&&a<(q+1)*b))throw Error("division");
  return q;
}
function ceil(a,b){return -div(-a,b)}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function width([l,r]){return [r[0]*l[1]-l[0]*r[1],r[1]*l[1]]}
function maxWidth(A){let w=[0,1];for(let I of A){let d=width(I);if(cmp(d,w)>0)w=d}return w}
function bounds([l,r],v,n,D){
 return [ceil(v*l[0]+n*l[1],D*l[1])-1,div(v*r[0]-n*r[1],D*r[1])];
}
function cut(A,v,n,D){let out=[];for(let [l,r] of A){
 let [a,b]=bounds([l,r],v,n,D);
 for(let k=a;k<=b;k++){
  let L=[D*k+n,v],R=[D*(k+1)-n,v];
  if(cmp(l,L)>0)L=l;if(cmp(r,R)<0)R=r;
  if(cmp(L,R)<=0)out.push([L,R]);
 }
}return out}
function hit(A,v,n,D){return A.some(I=>{let [a,b]=bounds(I,v,n,D);return a<=b})}
for(let n=7;n<=50;n++){
 let D=n*n-n+1,found=new Set(),tests=0,breads=0;
 for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){
  let A=Array.from({length:n-1},(_,k)=>k+1).filter(x=>x!==i&&x!==j);
  let I=[[[0,1],[D,2]]];for(let v of A)I=cut(I,v,n,D);
  let w=maxWidth(I);if(w[0]<=0)throw Error("empty core");
  let B=div(4*n*(D-2*n)*w[1],(D-4*n)*w[0]);
  let missing=[];for(let q=2;q<=n;q++)if(!A.some(s=>s%q===0))missing.push(q);
  for(let b=1;b<=B;b++){
   if(A.includes(b))continue;breads++;
   let J=cut(I,b,n,D),w2=maxWidth(J);if(!w2[0])throw Error("zero width");
   let C=div(2*n*w2[1],w2[0]);
   let step=missing.filter(q=>b%q).reduce((a,q)=>a*q/gcd(a,q),1);
   for(let c=ceil(b+1,step)*step;c<=C;c+=step){
    if(A.includes(c)||[...A,b,c].reduce(gcd)!==1)continue;
    tests++;if(!hit(J,c,n,D))found.add([...A,b,c].sort((a,b)=>a-b).join(","));
   }
  }
 }
 console.log(n,breads,tests,[...found]);
}
```
