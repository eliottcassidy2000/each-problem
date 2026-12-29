# S134 transfer 505: complete induced gain-six endpoint classification

Chronology index 5150, 2026-11-01 S134. Source [bounded insertion gaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md). The source settles gains two and four, leaves six open. This transfer closes gain six at all orders by a finite certificate with proved cutoff. No assertion of global Chan–Pak completeness.

**Theorem.** If A is an induced subtournament of T and H(T)-H(A)=6, its endpoint pair belongs to exactly
```
(3,9), (5,11), (9,15).
```
All three occur. The maximum order of the canonical nonsingleton-SCC core of T is exactly 7.

## Reduction

Use the source's cited Moon vertex-pancyclicity and odd-cycle deletion identity. For one deletion x with positive gain 2K, the affected strong component C has m<=2K/a+2, where a is the product of H of all unaffected SCCs, an odd divisor of K, and H(T-x)=a H(C-x). For K=3 there are only a=1 or a=3.

If a=3, the unaffected nonsingleton core must be one directed triangle: Busch or the S133 sharp floor excludes any larger strong block with H=3. The affected K_C=1 possibilities are precisely the source's gain-two endpoints (1,3),(3,5), with component sizes 3 or 4. Multiplication gives (3,9),(9,15), and core sizes 6 or 7.

If a=1, m<=8. Fix a directed Hamilton cycle 0→1→...→m−1→0, starting at the named deleted vertex 0. Every marked strong tournament has such a presentation by Hamiltonicity of strong tournaments (also a special case of the cited vertex-pancyclicity theorem). Enumerate every orientation of the remaining binom(m,2)−m unordered pairs. All presentations are strong. For each, count odd simple cycles through vertex 0 by DFS, anchored at 0, aborting as soon as there are more than three. Every summand in
```
K = sum_(D odd simple cycle through 0) H(C−V(D))
```
is positive, so this abort is exact. For at most three cycles use the subset DP to compute each complement H, then retain K=3. Independently compute H(C), H(C−0) by subset DP and check their difference is six. Since m<=8, all possible odd lengths are 3,5,7; DFS may stop at length 7. It distinguishes directed cycles by their actual ordered word, not by vertex support.

### Exact exhaustive receipt
```json
[{"n":3,"total":1,"surv":0,"pairs":{}},{"n":4,"total":4,"surv":0,"pairs":{}},{"n":5,"total":32,"surv":6,"pairs":{"5,11":{"count":4,"witness":[6,12,8,17,7]},"3,9":{"count":2,"witness":[14,28,8,16,5]}}},{"n":6,"total":512,"surv":6,"pairs":{"9,15":{"count":6,"witness":[6,4,8,19,39,15]}}},{"n":7,"total":16384,"surv":0,"pairs":{}},{"n":8,"total":1048576,"surv":0,"pairs":{}}]
```
Counts are presentations, not isomorphism classes. The pairsets give (3,9),(5,11),(9,15), with maximum affected strong order 6. Outgoing rows of witnesses are the displayed bit masks. In particular the (9,15) core order 7 is realized by a triangle joined to a strong four-vertex board of H=5, deleting a vertex of that board leaving H=3.

For arbitrary induced extension, insert missing vertices in any order. All steps have nonnegative even gains. Zero gains preserve the nonsingleton core order (the inserted vertex is a singleton SCC of the enlarged tournament), by the source's deletion equality criterion. Positive steps of total 6 have composition 6, 2+4, 4+2, or 2+2+2. The known gain-two pairs (1,3),(3,5) and gain-four pairs (1,5),(5,9) permit only 3→5→9 in the two-step case, and no three-step case. The terminal gain-four core has size at most 5 by S134. Thus no further endpoint appears and the maximum core order 7 is sharp. QED.

## Standalone replay (JavaScript, exact integers throughout)

```js
for(let n=3;n<=8;n++){
 let all=(1<<n)-1,A=new Int32Array(n),free=[];
 for(let i=0;i<n;i++)A[i]|=1<<((i+1)%n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
   if(!(A[i]>>j&1)&&!(A[j]>>i&1))free.push([i,j]);
 let pairs={},surv=0,total=2**free.length;
 let idx=new Int32Array(1<<n);
 for(let i=0;i<n;i++)idx[1<<i]=i;
 for(let z=0;z<total;z++){
   if(z===0) for(let [i,j] of free)A[j]|=1<<i;
   else { // consecutive Gray masks: flip the least significant 1 of z
     let [i,j]=free[31-Math.clz32(z&-z)];
     A[i]^=1<<j; A[j]^=1<<i;
   }
   let cycles=[];
   function dfs(v,used,len){
     if(cycles.length>3)return;
     if(len>=3&&len%2&&(A[v]&1))cycles.push(used);
     if(cycles.length>3||len>=7)return;
     for(let m=A[v]&~used;m;){
       let b=m&-m;m^=b;dfs(idx[b],used|b,len+1);
       if(cycles.length>3)return;
     }
   }
   for(let m=A[0];m&&cycles.length<=3;){
     let b=m&-m;m^=b;dfs(idx[b],1|b,2);
   }
   if(cycles.length>3)continue;
   let memo=new Map([[0,1]]),endMemo=new Map;
   function P(s,v) {
     let k=s*n+v;if(endMemo.has(k))return endMemo.get(k);
     if(s===(1<<v))return 1;
     let sum=0;
     for(let m=s^(1<<v);m;){
       let b=m&-m;m^=b;let u=idx[b];
       if(A[u]>>v&1)sum+=P(s^(1<<v),u);
     }
     endMemo.set(k,sum);return sum;
   }
   function H(s){
     if(memo.has(s))return memo.get(s);
     let h=0;for(let m=s;m;){let b=m&-m;m^=b;h+=P(s,idx[b])}
     memo.set(s,h);return h;
   }
   if(cycles.reduce((s,m)=>s+H(all^m),0)!==3)continue;
   let h=H(all^1),F=H(all);
   if(F-h!==6)throw Error("deletion mismatch");
   surv++;let key=h+","+F;
   pairs[key]??={count:0,witness:Array.from(A)};
   pairs[key].count++;
 }
 console.log(JSON.stringify({n,total,surv,pairs}));
}
```

## Connections

* [S134 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md) retains the actual source/witness pair rather than composing arbitrary scalar edges.
* [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) is literal in the unaffected C3 factor, which must not be discarded.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates the anchored cycle DFS that avoids false count matches from unnamed paths.
* The peer's [mixed-register two-probe repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798502973776049) is a concrete constructive response to the obstruction: a numerical output-density proof must preserve actual old arcs if it is to imply induced containment. Here bounded positive induced steps fail much more strongly than the factorial bound alone.
