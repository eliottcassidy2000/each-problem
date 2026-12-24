# Pairwise-intersecting odd cycles: a larger extremal family

Source: [kind-pasteur March 14 S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). Its order-eight random sample stopped at 54 cycles. The printed "exhaustive" tables even list (10,0) at order six alongside a different file excluding H=21, so they should not be used as certificates.

**Exact result.** The largest number of odd directed cycles in a tournament with no two vertex-disjoint ones is 16, 34, 70, 142, 286 at orders 6, 7, 8, 9, 10 respectively. In particular order eight is 70, not 54. A bronze distinction: the optimum need not have a common vertex on all cycles.

**All-order construction.** In the five-vertex core 0,1,2,8,9 use restricted order-ten masks [4,17,26,3,9] in that listed order. Replace the order-ten labels 3 through 7 by an arbitrary transitive shore of size m; 0,1,8,9 dominate the shore and the shore dominates 2. The core has seven odd cycles, all through 2 except the triangle 1→9→8→1; hence all meet. A cycle using a shore vertex must pass through 2. A new cycle cannot avoid all of 1,8,9: the only other possible entrance would be 0, but 0→2. Thus every new cycle meets the exceptional triangle too. Its shore vertices form a single contiguous block and are forced in transitive order. The simple core paths from 2 using 1,8,9,0 before entering the shore have counts (3,6,6,3) by number of those vertices 1 through 4, by direct permutation of the four labels. Both parity totals are 9. Each nonempty subset contributes exactly nine odd cycles, so the count is 7+9(2^m−1)=9·2^m−2. No claim of the upper bound beyond the verified orders.

**Upper-bound replay.** Rédei supplies a directed Hamilton path; relabel so every i+1 beats i. Insert each next vertex with that fixed edge and prune exactly when two disjoint cyclic triangles appear. Every odd directed cycle contains a cyclic triangle in its vertex set (a triangle-free tournament is transitive); therefore the pruning is equivalent to excluding disjoint odd cycles, and is hereditary. Count simple odd cycles by DFS with smallest vertex as start. Counts of surviving labelled charts: 323, 1326, 5066, 19080, 72457. These are not isomorphism counts. Historical roots: S66 finite active core, S58 odd packing ledger, S65 support bound. Compare Gauss S192: retaining a named interface (here the core entrance and the exceptional triangle) makes the substitution law exact.

```js
function run(n){
 let A=new Uint32Array(n),tri=[],best=-1,witness=[],hist={},count=0; const N=(1<<n)-1;
 function cycles(){let total=0;
  function dfs(s,v,avail,k){if(k>=3&&(k&1)&&(A[v]&(1<<s)))total++;for(let b=avail&A[v];b;b&=b-1){let p=b&-b;dfs(s,31-Math.clz32(p),avail^p,k+1);}}
  for(let s=0;s<n;s++)dfs(s,s,N^((1<<(s+1))-1),1);return total;}
 function ins(k){if(k===n){count++;let z=cycles();hist[z]=(hist[z]||0)+1;if(z>best){best=z;witness=[...A];}return;}
 const m=1<<k;
 for(let x=0;x<m;x++){if(k&&!(x&(m>>1)))continue;let old=tri.length,ok=true;
  for(let y=x;y&&ok;y&=y-1){let a=y&-y,i=31-Math.clz32(a);for(let z=A[i]&(m-1)&~x;z&&ok;z&=z-1){let mask=m|a|(z&-z);for(let t=0;t<old;t++)if(!(tri[t]&mask)){ok=false;break;}if(ok)tri.push(mask);}}
  if(ok){A[k]=x;for(let i=0;i<k;i++)if(!(x&(1<<i)))A[i]|=m;ins(k+1);for(let i=0;i<k;i++)A[i]&=~m;A[k]=0;}tri.length=old;
 }}
 ins(0);return {n,count,best,witness,hist};
}
for(const n of [6,7,8,9,10,11]) {const {count,best,witness}=run(n);console.log(n,count,best,witness);}
```
