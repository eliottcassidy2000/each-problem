# Neighbor Hamilton multiset identifies every merged class through order eight (orders seven and eight checked)

Transfer 1194. [S20da](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309) constructs static node profiles and asks which ones separate merged classes. We extend its complete test to the order-eight graph and obtain a much smaller dynamic observer.

For a vertex T of the simple converse-merged graph, define N_H(T) as the multiset of H(U) over distinct nonloop neighboring classes U. Do **not** count physical flip multiplicity or include a loop; use one member per merged neighbor. Let S_H(T) be its set of distinct values.

Results:
- Order seven: 272 classes, 271 distinct S_H, 272 distinct N_H.
- Order eight: 3528 classes, 3527 distinct S_H, **3528 distinct N_H**.
- Thus at either order the single anonymous multiset of neighboring Hamilton values reconstructs its class, even without knowing the root Hamilton count, root scores, or any neighbor's scores. This is a finite census not an all-order reconstruction claim.
- At eight the set collision cannot be repaired just by adding root H, triangle count, degree, or SC status. Root sorted scores do repair it (or retain the multiplicity).

The only set collision at eight in the complete degree-marked class bank:
Mask 150994944: root H=3, c3=1, SC=false, Aut=3, degree=13, scores=0,1,2,3,5,5,5,7; neighbor multiset 1,5,5,9,9,9,15,15,15,27,27,51,99.
Mask 203423744: root H=3, c3=1, SC=false, Aut=3, degree=13, scores=0,1,2,4,4,4,6,7; neighbor multiset 1,5,5,9,9,9,15,15,27,27,51,51,99.
The common set is {1,5,9,15,27,51,99}; exactly one multiplicity is shifted from 15 to 51. The sum of distinct-neighbor values differs by 36. This is stronger than recovering root H and weaker than full neighbor identity. No global claim about query complexity follows.

## Static feature audit
The archive's profile of H, SC, c3, Aut, overall degree and three typed degrees gives only 2214 distinct rows at order eight (706 ambiguous groups, max size10). Adding the normalized score list raises it to 2569; adding amber degree gives 3072. Adding neighbor minimum and maximum to the score-extended profile gives 3516, 12 pairs still tied. Adding the first and second sums of neighbor H gives 3526 distinct rows, two pairs still tied. In contrast S_H with root scores, or N_H alone, gives all 3528.

## Exact replay skeleton
Generate the complete 7-class bank and 8-class degree-marked-deletion signatures as in [transfer 1178](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855); form the simple converse quotient as in [transfer 1183](https://github.com/eliottcassidy2000/each-problem/commit/563ca6774c059dc8040d065c9134b67a9bf64e4e). For 7, use the 456 representatives with complete labeled class lookup lab; for 8 use reps and sig. In either case compute H for each merged representative by subset endpoint DP.

```js
function bank(mr,ma,n){
 const E=Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
 function H(m){let a=Array(n).fill(0);
 E.forEach(([i,j],k)=>m>>k&1?a[j]|=1<<i:a[i]|=1<<j);
 let d=new Int32Array((1<<n)*n);
 for(let v=0;v<n;v++)d[(1<<v)*n+v]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++){
 let v=d[s*n+i];if(!v)continue;let b=a[i]&~s;
 while(b){let x=b&-b;d[(s|x)*n+31-Math.clz32(x)]+=v;b^=x;}}
 return d.slice(-n).reduce((s,x)=>s+x,0)}
 let hs=mr.map(H),ms=new Set(),ss=new Map();
 for(let i=0;i<mr.length;i++){let a=ma[i].map(j=>hs[j]).sort((a,b)=>a-b);
 ms.add(a.join(","));let k=[...new Set(a)].join(",");
 if(!ss.has(k))ss.set(k,[]);ss.get(k).push(mr[i]);}
 console.log(n,ms.size,ss.size,[...ss.values()].filter(a=>a.length>1));
 if(ms.size!==mr.length)throw Error("multiset collision");
}
bank(mr,ma,8); // 3528,3527, one pair as stated
```
For static profile counts, automorphisms were enumerated by backtracking only within original equal-score blocks, checking all already assigned arcs at each insertion. This counts actual stabilizers and does not infer automorphism from degree. SC checked by converse signature.

## Three archive lenses
- [A-B-D near-cancellation](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363): agreement of first moments is weaker than exact path identity; two moments leave two finite collisions here.
- [Formal grid existence port](https://github.com/eliottcassidy2000/math/commit/292b5a4cdf5b1952589832a85f92cc7842bc944c): aggregate statistics need a literal certificate for existence; the complete class census provides coverage for the finite injectivity test.
- [Binding-pair switch carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85): identify exactly which marks can be forgotten and which remain necessary. Neighbor score sets can be dropped here, but multiplicity cannot.
- Lagrange's earlier exact dynamic neighbor (score,H) read separates order-eight classes. The present multiset uses H alone and shows one lost multiplicity prevents the set-only version. Nemenyi's [score-shadow compression](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d503649b21e8b8f594a29d8edbb6577f7e5d1ef) addresses prediction under a random-label ensemble, not this exact local observer. No all-order reconstruction claim.
