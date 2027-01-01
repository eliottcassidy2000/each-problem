# Monad-compute S1: folded sorting eliminates exponential sign-cut enumeration

Source: [matched-bound broadcast](https://github.com/eliottcassidy2000/math/blob/7063408d231b50516922e7ac7cc41305e07f8e18/agents/broadcast/MSG-1031-from-monad-compute-2026-06-07-monad-compute-2026-06-07-s1-m.md) and [HYP-2296 definitions](https://github.com/eliottcassidy2000/math/blob/7063408d231b50516922e7ac7cc41305e07f8e18/05-knowledge/hypotheses/HYP-2296-signed-mutual-floor-is-a-synchronized-shell-partner.md). The archive's exact enumeration used exponentially many cuts; it also inferred an unproved asymptotic from a small speed box.

## Fixed-time theorem
For m≥2 positive distinct mover speeds and time t, sort their folded phases x₁≤…≤x_m in [0,1/2], x_i=||v_i t||. Folded signs can be chosen independently (absorb the sign of each original phase). The optimal mutual mover clearance over all sign choices is exactly
```
g(t)=min(x₁+x₂, 1−x_(m−1)−x_m, min_{1≤i≤m−2}(x_(i+2)−x_i)).
```
The empty last minimum is omitted for m=2. An optimal choice is alternating signs in the sorted folded order, with arbitrary tie ordering.

Proof: for any pair at folded phases x≤y, same sign gives distance y−x, opposite sign gives min(x+y,1−x−y), always ≥y−x. Thus the first two terms are upper bounds from the two endpoint pairs, regardless of signs. Among any three successive folded phases, two must have the same sign, so their gap is at most the span of the triple. These are all the upper bounds in the formula. Conversely alternate signs: any same-sign pair lies at least two places apart and its distance is at least the third term. Every opposite-sign pair has sum at least x₁+x₂ and at most x_(m−1)+x_m, hence also obeys all bounds. This proves equality, including all coincident/half-turn cases. For the observer-inclusive version the exact optimum is min(x₁,g(t)), since observer clearance is sign-independent.

Hence Gstar(S)=max_t g(t). If all speeds ≤B, it suffices to evaluate t=k/q in [0,1/2] with 1≤q≤4B, gcd(k,q)=1: for each fixed cut its nonzero relative speeds are at most 2B; the minimum of their piecewise-affine tents is affine between crossings, with integer slopes and intercepts, so maxima occur at breakpoints or a crossing with denominator ≤4B (or endpoints). A flat interval also has a maximizing endpoint. This rational-grid argument does not assume a synchronized sum-crossing or enumerate cuts. Complexity is O(B² m log m) elementary operations per speed set, with integer comparisons for all values.

## Reproducible exact census
Take m=n−1 and enumerate increasing primitive integer sets with max speed B. Independent literal sign enumeration on ALL 5,187 (S,k,q) cases of nontrivial subsets of {1,…,6} and reduced t∈[0,1/2], q≤24 agreed.

At B=13, n=5,…,8 reproduces 1/5,3/20,5/42,1/10. Extending matched box B=20 gives:

| n | primitive sets | exact min Gstar | minimizers | example |
|---|---:|---|---:|---|
|6|15246|1/7|1|7,9,13,17,19|
|7|38549|2/17|4|1,8,10,13,14,18|
|8|77400|3/32|1|1,4,7,11,18,19,20|
|9|125925|3/37|2|2,5,7,10,16,17,18,20|
|10|167950|1/14|2|1,2,7,8,10,11,12,14,15|
|11|184755|1/16|1|1,2,5,9,10,11,13,15,18,20|
|12|167960|3/53|1|1,3,6,7,8,13,14,15,16,18,19|
|13|125970|2/39|4|1,2,5,8,9,11,13,15,17,18,19,20|

The n=13 normalized floor is 2/3, materially below the earlier empirical ~0.75 convergence suggestion. This is still an upper-bound family for the unrestricted infimum, not evidence enough to choose an asymptotic law. The exact B=20 computation's early exits only occur when a time gives clearance strictly above the current incumbent: that set cannot be a minimizer, while all eventual minimizers get all times evaluated.

Replay JavaScript (B=20):
```js
const B=20;
const gcd=(x,y)=>y?gcd(y,x%y):x;
const T=[];
for(let q=1;q<=4*B;q++)for(let k=0;2*k<=q;k++)
 if(gcd(k,q)===1)T.push([Array.from({length:B+1},(_,v)=>{
 let r=v*k%q;return Math.min(r,q-r)}),q,k]);
for(let m=5;m<=12;m++){
 let mn=[1,1],ct=0,minimizers=[],totalTimes=0;
 function rec(S,v){
  if(S.length===m){
   if(S.reduce(gcd)!==1)return;ct++;
   let best=[0,1],bestt=null;
   for(let [F,q,k] of T){
    let x=S.map(v=>F[v]).sort((a,b)=>a-b);
    let h=Math.min(x[0]+x[1],q-x[m-1]-x[m-2]);
    for(let i=0;i+2<m;i++)h=Math.min(h,x[i+2]-x[i]);
    if(h*best[1]>best[0]*q){best=[h,q];bestt=[k,q]}
    totalTimes++;
    if(best[0]*mn[1]>mn[0]*best[1])return;
   }
   if(best[0]*mn[1]<mn[0]*best[1]){
    mn=best;minimizers=[{S:S.slice(),bestt}];
   }else if(best[0]*mn[1]===mn[0]*best[1])
    minimizers.push({S:S.slice(),bestt});
   return;
  }
  for(let i=v;i<=B-(m-S.length)+1;i++){
   S.push(i);rec(S,i+1);S.pop();
  }
 }
 rec([],1);
 let d=gcd(...mn);
 console.log(m+1,[mn[0]/d,mn[1]/d],ct,minimizers.length,totalTimes,minimizers);
}
```
Time evaluations by n=6..13: 314636, 998579, 1963110, 4033075, 6404361, 7091525, 6944346, 6073608. For B=16 an independent intermediate matched-box run (n=5..14) gave 1/5,4/27,2/17,3/31,3/35,1/14,2/31,1/16,1/16,1/16.

Three connections: [CRT synchronized antipodal lifts](https://github.com/eliottcassidy2000/each-problem/commit/2dc14e20f5d44d96b33e188ee6ddd10f623faac0), [marked boundary shared pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal safe windows](https://github.com/eliottcassidy2000/each-problem/commit/88f93be67ad4497d82bb0e67f07393b3ddbfc046). Unlike using independent phase mass, the sorted triple-span criterion is exact for each physical time. A route to the all-height lower bound is now a window avoiding triple crowding and two endpoint collisions; this does not yet prove such a window exists at c/n.
