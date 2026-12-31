# Optimal named covariance decoding despite multiplicative CRT wheel aliases

2026-12-31. Independent extension of [Fermat's actual wheel-alias and ternary grammar note](https://github.com/eliottcassidy2000/each-problem/commit/60ef14b3bd11df5b9020520b0d6798ebc6ed4bd9), especially its question about fewer queries than isolated local correlations.

## Model and universal lower bound
Let W be a fixed odd squarefree product of known primes. The unknown centered wheel F forbids the pair +/-d_p modulo each p, with d_p nonzero. Set m_p=(p-1)/2 and encode +/-2d_p as the unique representative x_p in 1,...,m_p. The exact shift-correlation query C(h)=sum_x F(x)F(x+h) has local factors:
- p-2 when h=0 mod p;
- p-3 when h=+/-x_p mod p;
- p-4 otherwise.

The p=3 class is predetermined and can be omitted by setting h=0 there. A query fixes one candidate (or none) at each other prime. Normalize C(h) by the known product of p-2 at zero coordinates and p-4 at nonzero coordinates. The answer is the product of weights w_p=(p-3)/(p-4)>1 over precisely the hit coordinates. CRT makes every candidate vector an actual query.

Write M=max_p m_p. At least M-1 reads are needed in the worst case, even adaptively, with the entire wheel model and every other coordinate given. Indeed, fix those other coordinates and answer misses at the largest prime until there are fewer than two unused possibilities. Every query can eliminate at most one. Any decision tree with fewer than M-1 queries has a transcript consistent with at least two different x_p.

## Scheduling away aliases
Call a set S safe if the 2^|S| subset products of w_p over S are distinct. A simultaneous read whose nonzero coordinates lie in S identifies ALL its coordinate hits. Equivalently S contains no union of two disjoint nonempty distinct subsets giving equal products: cancel the common subset from any alias. This is an exact conflict hypergraph with hyperedges such unions, not a count of local guard collisions.

A sufficient optimal nonadaptive schedule of M-1 slots is to assign m_p-1 distinct slots to each prime p so that every slot's set of assigned primes is safe. Query the distinct candidates 1,...,m_p-1 in those slots; an all-miss prime has its last candidate. The conflict condition may be stronger than necessary for global transcript uniqueness, but removal of aliases at each slot is enough. If all subset products are distinct, put every prime in its first m_p-1 slots.

## Sharp result for Fermat's actual six-prime bank
For p=(7,11,13,17,19,29), m=(3,5,6,8,9,14). The 64 subset products have exactly 63 distinct values; the ONLY collision is
w_7 w_19 = w_11 w_13 w_17 w_29 = 64/45.
Every proper subset of the prime bank is therefore safe. Schedule each prime in its first m_p-1 slots except p=7, which uses slots 5 and 6. Before slot 5, p=7 is absent; after slot 4, p=11 is absent. Thus every slot is safe. The following 13 shifts modulo W=9376367 solve the full inverse problem:
```
2678963,5357926,8036889,1339485,4749074,6585007,9245236,
8202194,6143137,1616615,6466460,1939938,6789783
```
The lower bound at p=29 is 13, so this is OPTIMAL even against adaptive schemes. The 39 isolated local probes are unnecessary (2+4+5+7+8+13). The conclusion identifies every sign class, not the translation of an uncentered wheel; correlations cannot identify the latter. Direct exact replay produced 90,720 distinct 13-read transcripts for all 3*5*6*8*9*14 possible centered classes.

## General adaptive near-optimal bound
Without any assumption on the multiplicative aliases, let r be the number of nontrivial primes. In each round choose one previously untested candidate for each unresolved coordinate. Read the full normalized product. If it equals 1, every test misses; if it equals the product of all the participating weights, every test hits. Otherwise recursively bisect the participating primes into a balanced binary tree. Query one child's product and infer the other by division. Recurse only on mixed nodes, whose product is neither 1 nor the full product of that node. On any fixed tree level the mixed nodes are disjoint and each contains a hit. Thus a round with h hits uses at most 1+h ceil(log2 r) queries. In that round resolve all hit coordinates, eliminate each missed candidate, and infer the final untested candidate if only one remains. No more than M-1 rounds are necessary, and the total number of hits across rounds is at most r. Therefore
M-1 <= optimal worst-case query complexity <= M-1 + r ceil(log2 r).
For r=0 no queries are needed. A M-1 slot conflict-free schedule attains the lower bound if one exists. This is an actual sparse adaptive read comparison, not an asymptotic count of primes or a theorem about every Euler target.

## Reproducible exact replay
```js
const ps=[7,11,13,17,19,29], W=ps.reduce((a,p)=>a*p,1), ms=ps.map(p=>(p-1)/2);
function gcd(a,b){return b?gcd(b,a%b):a}
const products=new Map();
for(let mask=0;mask<64;mask++){
 let a=1n,b=1n;for(let i=0;i<6;i++)if(mask>>i&1){a*=BigInt(ps[i]-3);b*=BigInt(ps[i]-4)}
 let g=gcd(a,b), k=`${a/g}/${b/g}`;if(!products.has(k))products.set(k,[]);products.get(k).push(mask);
}
const aliases=[...products].filter(([k,v])=>v.length>1);
if(products.size!==63 || aliases.length!==1 || aliases[0][0]!=='64/45' ||
 aliases[0][1].sort((a,b)=>a-b).join(',')!=='17,46')throw Error('alias');
const qs=Array.from({length:13},(_,i)=>ps.map((p,j)=>j===0?(i===4?1:i===5?2:0):(i<ms[j]-1?i+1:0)));
const hs=qs.map(r=>r.reduce((s,c,j)=>{let p=ps[j],v=W/p,k=1;while(v*k%p!==1)k++;return(s+c*v*k)%W},0));
const seen=new Set();
function rec(x){
 if(x.length<ps.length){for(let i=1;i<=ms[x.length];i++)rec([...x,i]);return}
 let key=qs.map(r=>r.reduce((a,c,j)=>a*(c===0?ps[j]-2:c===x[j]?ps[j]-3:ps[j]-4),1)).join(',');
 if(seen.has(key))throw Error('collision');seen.add(key)
}
rec([]);if(seen.size!==90720)throw Error('count');console.log(hs,seen.size);
```

Next: Does the prime-structured multiplicative alias hypergraph ALWAYS admit a capacity schedule with M-1 slots (or is there an explicit minimal prime bank where that sufficient schedule fails)? The related problem of full transcript injectivity could still hold when individual slots alias. Neither claim implies actual primality at an allowed site, and the universal 8n+3 conjecture remains open.
