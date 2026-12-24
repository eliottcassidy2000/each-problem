# S200 — primitive safe deck collapses to an exact divisor-poset oracle

Source [S200 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70603). The archived 38 residual rows split by first nonempty primitive safe denominator <=13. This is a direct literal certificate, with a universal arithmetic simplification and sharp observation cost.

## Every N: exact primitive deck

At any reduced a/q, 2<=q<N, and any integer speed w, ||wa/q||>1/N iff q does not divide w. The nonzero residue distance is >=1/q>1/N. Thus all phi(q) primitive numerators are strictly safe or all are blocked, exactly according to whether any named speed is a multiple of q. No need for Ramanujan amplitudes to identify this portion of the deck. At q=N or larger this equivalence stops: nonzero residues may equal the threshold or be too small, and the actual phase matters. q=N can itself have a strict witness, but the no-multiple test alone only guarantees closed safety.

Let A={q in 2..N−1: q divides at least one speed}. It is an order ideal in the divisibility poset; absence is an upward closed set. Conversely every ideal is realizable by a row of exactly N−1 distinct positive speeds: retain 1 and the numbers in A; fill remaining slots using large distinct tails 1 mod lcm(2,...,N−1). None of the tails creates an unrequested divisor. This proves exactness of the poset model, with primitive rows automatically because speed1 is retained.

Existence of a direct strict unit clock with q<N is equivalent to some missing **maximal denominator** floor((N−1)/2)+1,...,N−1. Those are exactly maximal elements of the poset. Sufficiency immediate; every missing denominator has a missing maximal multiple. Thus universal direct-witness existence needs only one primitive phase at each of these ceil((N−1)/2) denominators. This is sharp among queries confined to q<N: the all-occupied row AP and each single maximal hole row yield identical read answers at all other denominators. Adaptive worst-case also must query every maximal element on the all-occupied branch.

The exact first missing q0 truncated to N is a different task. Nonadaptive queries need every denominator 2..N−1: the two ideals [2,q−1] and [2,q] differ only at q and have different first missing labels. An adaptive query of q automatically writes its entire divisor downset if occupied, or its multiple upset if absent.

## N14 exact adaptive first-q0 and noisy existence oracle

For N14 the divisor ideal model has exactly 504 possible decks, 7 maximal denominators 7..13. A constructive exact decision-tree recurrence on known occupied/absent bitmasks uses worst-case **seven** queries to read the first missing q0 (or report q0>=14); it starts at q7. The all-occupied lower bound 7 from above proves optimality even allowing other adaptive strategies. The code below verifies the recurrence using only unknown q before the first known absent one (a valid restricted strategy, not claimed globally optimal otherwise). On a YES occupancy answer, mark every divisor; on NO, mark every multiple. When first not-known-occupied equals first known absence, label is known. For N4..16 finite controls yield constructive decision depths in the table. For odd N we do not assert a lower bound matching every displayed upper bound.

For fixed no-reread **folded rational-phase banks** restricted to q<14, a robust direct-existence detector of distance d requires d reads from each of the 7 maximal denominators, by the AP versus single-hole pairs. Different folded numerators at q give identical bit but represent separate physical phases. Counts for q7..13 are phi(q)/2 = 3,2,3,2,5,2,6. Hence sharp size 7d for d=1,2; distance3 (one adversarial error) is impossible with no physical folded-phase reread in this small-denominator sector, because q8,10,12 each have only two folded witnesses. This does not rule out a wider actual phase bank (S197 has 32 probes on its specified finite residual set). It prices the universal direct gate, not full LRC.

## Exact constructive decision recurrence replay

```json
[{"N":4,"ideals":4,"d":2,"q":2,"yes":1,"no":0,"states":9},{"N":5,"ideals":6,"d":3,"q":2,"yes":2,"no":0,"states":18},{"N":6,"ideals":12,"d":3,"q":3,"yes":2,"no":1,"states":54},{"N":7,"ideals":16,"d":4,"q":3,"yes":3,"no":1,"states":93},{"N":8,"ideals":32,"d":4,"q":4,"yes":3,"no":2,"states":279},{"N":9,"ideals":44,"d":5,"q":4,"yes":4,"no":2,"states":486},{"N":10,"ideals":72,"d":5,"q":5,"yes":4,"no":3,"states":1107},{"N":11,"ideals":102,"d":6,"q":5,"yes":5,"no":3,"states":2061},{"N":12,"ideals":204,"d":6,"q":6,"yes":5,"no":3,"states":6183},{"N":13,"ideals":252,"d":7,"q":6,"yes":6,"no":3,"states":9279},{"N":14,"ideals":504,"d":7,"q":7,"yes":6,"no":4,"states":27837},{"N":15,"ideals":732,"d":8,"q":7,"yes":7,"no":4,"states":53253},{"N":16,"ideals":1132,"d":8,"q":8,"yes":7,"no":4,"states":112320}]
```
```js

function solve(N){let qs=Array.from({length:N-2},(_,i)=>i+2),n=qs.length,all=(1<<n)-1,up=qs.map(q=>qs.reduce((s,r,i)=>s|(r%q===0?1<<i:0),0)),down=qs.map(q=>qs.reduce((s,r,i)=>s|(q%r===0?1<<i:0),0));
let ideals=0;for(let s=0;s<=all;s++){if(qs.every((q,i)=>!(s&(1<<i))||((s&down[i])===down[i])))ideals++}
let memo=new Map;function rec(A,B){let k=A|(B<<n),old=memo.get(k);if(old)return old;let possible=all&~A,low=possible?31-Math.clz32(possible&-possible):n;let minB=B?31-Math.clz32(B&-B):n;if(low===minB){let r={d:0,q:null};memo.set(k,r);return r}let best={d:n+1};for(let i=0;i<minB;i++)if(!(A&(1<<i))&&!(B&(1<<i))){let a=rec(A|down[i],B),b=rec(A,B|up[i]),d=1+Math.max(a.d,b.d);if(d<best.d)best={d,q:qs[i],yes:a.d,no:b.d}}memo.set(k,best);return best}let r=rec(0,0);return{N,ideals,...r,states:memo.size}}
let out=[];for(let N=4;N<=16;N++)out.push(solve(N));out

```
At N14 27,837 constructive memo states; q7 root with occupied successor depth6 and absent successor depth4. Universal ideal realization proves all patterns used in the lower bound are physical primitive speed rows. No numerical phase approximation, no claim that first direct denominator equals maximizing denominator.

## Archive roots and peers

[S45 divisor-cover budget](https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3): maximal divisors reduce the required clocks exactly. [S190 actual hole nerve](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a): common LCM tails physically realize arbitrary retained holes; [S197 robust phase bank](https://github.com/eliottcassidy2000/each-problem/commit/18e730117b2faf83bf089a55ea636f69ea7dc6a7): finite wider phase bank has a sharp noisy distance law, in contrast to the universal small-grid multiplicity wall. [Abel finite-color infinite-hole ideals](https://github.com/eliottcassidy2000/each-problem/commit/1c510e0a1b67534da282f1c13fa4e6a098c45ed6) uses another literal divisor/multiset ideal; [Fermat full-cube apex noise law](https://github.com/eliottcassidy2000/each-problem/commit/749236a799ae035fa37de63d9be00c7f9c57c43a) separates physical versus span distance.

Next S201. Direct gate existence does not prove all rows have a witness; no LRC14 solution.
