# Every-length nested comparison for four and five extreme reversal matchings

The [fixed-radius localization](https://github.com/eliottcassidy2000/each-problem/commit/438c15dd74758dcbcc5a1900dc35807a73bcbfe3) reduces large n with fixed k to matchings between the first and last k positions. The follow-up second-coefficient argument establishes eventual nesting. Here is a smaller exact run assignment model and a finite coefficient dominance proof for **every middle length L>=1** at k<=5, including all 24+120 patterns for k=4,5.

For permutation p of 0..k-1 selecting reversed arcs (head i, tail p(i)), fix the subset S of reversed arcs actually used in a Hamilton path. Their order partitions the path into r+1 increasing runs, r=|S|. An unused early vertex i may use opening run or a run whose preceding head is <i. An unused late vertex p(i) may use closing run or a run whose next tail is >p(i). Assign every unused endpoint to one such run; no ordering choices remain. For run j take h_j the largest early endpoint in it (including its preceding selected head if any), t_j the smallest late endpoint (including its next selected tail if any). A reversed forward adjacency can only appear between these two at the boundary inside that one increasing run, and then only if p(h_j)=t_j. In that case the run must receive at least one ordinary middle vertex. If b runs require nonemptiness, inclusion-exclusion gives
sum_(u=0..b) (-1)^u binom(b,u) (r+1-u)^L.
This uses distinct actual bins and allows 0^0=1 at L=0. Summing all subsets, orders and assignments computes the coefficient vector of H as a polynomial in powers j^L, j=0..k+1, without enumerating all permutations of the 2k endpoints.

For every adjacent swap of p(i)<p(i+1) to the inverted order q, and every k=2..5, set d_j=c_j(q)-c_j(p). Exact finite coefficient evaluation gives
sum_(j>=a) j d_j >=0 for every a>=1, and the sum at a=1 is strictly positive.
This weighted tail condition implies sum_j d_j j^L>0 for every integer L>=1 by summation by parts applied to the nondecreasing weights j^(L-1). Thus each adjacent inversion-increasing swap strictly raises H. Sorting to the reversed permutation proves the unique nested winner among all extreme matchings at these k and all positive lengths. Raw unweighted coefficient tails already fail for k=4, so the multiplication by j is essential to this particular proof.

Exact nested coefficient vectors from j=0 onward:
k=2 [-1,-1,5,2]
k=3 [1,-11,13,28,6]
k=4 [11,-37,-43,254,180,24]
k=5 [37,49,-971,1480,3522,1320,120].
The minimum positive L=1 gain of adjacent swaps is respectively 2,6,26,182. Verified 1,6,36,240 adjacent swaps for k=2,3,4,5, all weighted tails. These conclusions refer to the extreme matching family, not yet global short-order radius-four/five maxima.

## General explicit eventual extreme-matching threshold
The common leading term is k!(k+1)^L and the coefficient of k^L is (k-1)! sum_i i(k+1-p(i)) for 1-based p. For r=k-1 the required-empty-bin subtraction has magnitude <= k²(k-1)! (k-1)^L: for each unused arc and each order, at most k run assignments put its two endpoints together. For r<=k-2, the total path count is at most (k-1)^L times
B_k=sum_(r=0..k-2) binom(k,r) r! (r+1)^(2(k-r)).
The subleading gap by rearrangement is at least (k-1)! for any nonnested permutation. Hence nesting already wins whenever
(k/(k-1))^L > [k²(k-1)!+B_k]/(k-1)!.
This gives a direct quantitative threshold within the localized family, not necessarily close to sharp, and no unresolved asymptotic error sign.

## Exact replay of weighted tail checks
```js
function perms(A){if(!A.length)return [[]];let o=[];for(let i=0;i<A.length;i++)for(let p of perms(A.filter((_,j)=>j!==i)))o.push([A[i],...p]);return o}
function coeff(p){let k=p.length,c=new Array(k+2).fill(0);
 for(let mask=0;mask<1<<k;mask++){
  let S=[],U=[];for(let i=0;i<k;i++)((mask>>i)&1?S:U).push(i);let r=S.length;
  for(let order of perms(S)){
   let h=Array(r+1).fill(-1),t=Array(r+1).fill(k);
   for(let j=1;j<=r;j++)h[j]=order[j-1];for(let j=0;j<r;j++)t[j]=p[order[j]];
   function rec(z){
    if(z===2*U.length){
     let b=0;for(let j=0;j<=r;j++)if(h[j]>=0&&t[j]<k&&p[h[j]]===t[j])b++;
     let bin=1;for(let i=0;i<=b;i++){c[r+1-i]+=i%2?-bin:bin;bin=bin*(b-i)/(i+1)}
     return;
    }
    let i=U[z>>1];
    if(z%2===0){for(let j=0;j<=r;j++)if(j===0||order[j-1]<i){let old=h[j];h[j]=Math.max(old,i);rec(z+1);h[j]=old}}
    else {for(let j=0;j<=r;j++)if(j===r||p[order[j]]>p[i]){let old=t[j];t[j]=Math.min(old,p[i]);rec(z+1);t[j]=old}}
   }
   rec(0);
  }
 }
 return c;
}
for(let k=2;k<=5;k++){
 let ps=perms(Array.from({length:k},(_,i)=>i)),rows=new Map();
 for(let p of ps)rows.set(p.join(),coeff(p));
 let gain=Infinity,checks=0;
 for(let p of ps)for(let i=0;i<k-1;i++)if(p[i]<p[i+1]){
  let q=p.slice();[q[i],q[i+1]]=[q[i+1],q[i]];
  let a=rows.get(p.join()),b=rows.get(q.join()),s=0;
  for(let j=k+1;j>=1;j--){s+=j*(b[j]-a[j]);if(s<0)throw Error("tail")}
  if(s<=0)throw Error("strict");gain=Math.min(gain,s);checks++;
 }
 console.log({k,gain,checks,nested:rows.get(Array.from({length:k},(_,i)=>k-1-i).join())});
}
```

Archive links: [nested two-tile counts](https://github.com/eliottcassidy2000/each-problem/commit/8d83676c0ec40627fae4b990fa5028aa68598f24) retain empty-run corrections; [ordered path union partitions](https://github.com/eliottcassidy2000/math/commit/3ca609878db0261c20c90bb8da18d413d6a61272) motivates counting actual bins; [rooted triangle majorization](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) motivates weighted cumulative coefficient comparison. All-k adjacent-swap dominance remains a conjecture; the general eventual threshold is proved independently of it.
