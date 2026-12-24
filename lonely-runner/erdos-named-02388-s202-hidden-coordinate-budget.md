# S202 — Hidden-coordinate ledger as a sharp divisor-ideal reading budget

[Historical S202, HYP-3039](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46247) requires exposing or certifying a hidden coordinate before scalarizing. Its primitive safe deck rung becomes an exact reading problem through [S200](https://github.com/eliottcassidy2000/each-problem/commit/deb58dca8654919aa8aceaa5b40b2398db00895b). Here we distinguish the full coordinate, first hole, and existence. All results concern q<N, not overall LRC.

## Full deck: lower and upper bounds for every N

Let n=N−1 and P={2,…,n} ordered by divisibility. Every ideal I is physically realized by an N−1-speed row (S200). Querying any primitive phase with denominator q<N returns the same ideal-membership bit at q, up to complement. For an ideal I, every maximal member and every minimal nonmember can be toggled individually, leaving an ideal, so any exact adaptive algorithm on I must query all these boundary elements. This gives the general lower bound max_I(|Max I|+|Min(P\\I)|). In particular I={2,…,floor(n/2)} yields the explicit lower bound n−floor(floor(n/2)/2)=n−floor(n/4) for n≥4: all q>floor(n/2) are minimal absent and occupied q>floor(n/4) are maximal occupied.

For an upper bound partition P into chains of successive doublings, starting at 2 and each odd integer at least 3. Along a chain of length L the ideal is a prefix with L+1 possibilities; binary search reads at most ceil(log2(L+1)). Sum this cost over chains. The actual divisibility between chains can only reduce the budget. Neither claim needs independence assumptions.

At N14 the chain partition is {2,4,8}, {3,6,12}, {5,10}, {7}, {9}, {11}, {13}. The upper cost is 2+2+2+4=10. The ideal {2,3,4,5,6} has ten independently flippable boundary elements {4,5,6,7,8,9,10,11,12,13}. Hence exactly TEN adaptive reads are necessary and sufficient for the entire direct deck, versus SEVEN for q0 (S200) and SEVEN for existence. Both lower and upper are analytic, not a search conjecture.

## Coarse first-hole sidecar and entropy

N14 has exactly 504 ideals; their q0 fibers in order 2,…,14 have sizes
48,72,96,96,64,64,32,16,8,4,2,1,1.
Here q0=14 denotes all occupied. A fixed binary code for the complete deck needs exactly 9 bits; a first-hole code needs 4; conditioned on known q0, a fixed-width residual sidecar needs exactly 7 bits (maximum fiber 96), though a variable-length enumerative code may do better. A one-bit existence classifier leaves a 503-element negative/positive ambiguity on the open branch. These are representation budgets; they do not imply corresponding physical query depths. A full exact minimax recursion independently returns ten reads (27333 cached states, one first query q4 with remaining depth9 either outcome).

For direct existence, a distance-two physical no-reread bank is possible with 14 distinct folded primitive phases. For full-deck identification even distance TWO is impossible within q<N: choose an ideal containing all proper divisors of q but no multiples of q, then toggle q alone. Such two physical rows differ only at denominator q, so each q needs d distinct physical reads for distance d. At q=2 only 1/2 exists; at q=3 only 1/3 after folding. Thus no wider bank of primitive phases below N can fix even one erasure on full-deck identification (or distinguish one-error corruptions). It can fix an erasure on existence. Hidden-coordinate recovery really has a different physical resource ceiling, independently of the coding method.

## Replay

```js
let N=14,qs=Array.from({length:N-2},(_,i)=>i+2),n=qs.length,all=(1<<n)-1;
let up=qs.map(q=>qs.reduce((s,r,i)=>s|(r%q===0?1<<i:0),0)),down=qs.map(q=>qs.reduce((s,r,i)=>s|(q%r===0?1<<i:0),0));
let counts={},maxB=0;
for(let I=0;I<=all;I++){
 if(!qs.every((q,i)=>!(I&(1<<i))||(I&down[i])===down[i]))continue;
 let q=qs.find((q,i)=>!(I&(1<<i)))||N;counts[q]=(counts[q]||0)+1;
 let b=qs.filter((q,i)=>I&(1<<i)?(up[i]&I)===(1<<i):(down[i]&~I)===(1<<i));maxB=Math.max(maxB,b.length);
}
let memo=new Map;function f(A,B){if((A|B)===all)return 0;let k=A|(B<<n);if(memo.has(k))return memo.get(k);let d=n;for(let i=0;i<n;i++)if(!((A|B)&(1<<i)))d=Math.min(d,1+Math.max(f(A|down[i],B),f(A,B|up[i])));memo.set(k,d);return d}console.log({counts,maxB,depth:f(0,0)});
```

## Historical and peer echoes

S202's S78 address-retention principle, S134 visible/hidden fold warning and S549 anti-wedge debt separate the first-hole, full-deck, and global clocks. [S197 physical no-reread bank](https://github.com/eliottcassidy2000/each-problem/commit/18e730117b2faf83bf089a55ea636f69ea7dc6a7) succeeds with richer q>14 phases; [S201 Haar closure](https://github.com/eliottcassidy2000/each-problem/commit/62715d7046ae90194cdfb7dc514ebd2d892c1806) shows the closure quotient can hide individual hole inventories. The peer S6102 shared-bits self-affine geometry similarly denies treating two physical readings as independent; our identical numerator bits make that obstruction exact. Next: q≥N read capacity must break duplicated q2 and q3 bits on physically realizable rows without assuming the whole speed row is known. 
