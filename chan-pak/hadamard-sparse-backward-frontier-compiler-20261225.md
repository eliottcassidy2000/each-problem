# Sparse backward-arc frontier compiler for absolute Hamilton counts

The [order-25 prime chain](https://github.com/eliottcassidy2000/each-problem/commit/b842ec777ba78b7072afaf408c13de34f950b9f7) has an enormous subset bank but backward **vertex frontier width only six**. This gives an exact fixed-parameter algorithm on the entire single-backward-parent family, using arbitrary precision integer counts.

## Theorem and proof

Order the vertices 0,...,n−1. All edges go forward except each vertex j may point to at most one earlier vertex b_j. Set b_j=−1 if there is no backward edge. Let A_j be the set of vertices at most j which are a backward parent of some vertex greater than j, and let w=max |A_j|.

Process vertices in increasing order. Restrict any Hamilton path to the directed edges actually chosen whose two endpoints have been processed. This is a spanning disjoint union of directed paths (including singleton vertices), never a cycle. A component is represented by its start and end. A start not in A_j cannot receive an edge from any unprocessed vertex, so it must be the start of the final Hamilton path. Thus at most one such start is permitted. An end not in A_j points to every future vertex; its identity is irrelevant, but keep its component association. Replace each inactive endpoint by -1. Starts are distinct, including at most one -1.

When introducing vertex j, choose zero or one prior component end as its predecessor, excluding the end b_j; choose zero or one prior component start as its successor, which must be b_j. If both are chosen, they must be in distinct components, otherwise a directed cycle would form. Merge those paths with the new vertex; leave other paths unchanged. Forget newly inactive endpoint identities and reject states having two inactive starts. Sort components by their starts. Every partial path forest maps to exactly one such state. Every transition is a literal endpoint choice, and all realizations of a state have exactly the same transition options, because forgotten ends point to all future vertices. Consequently counts add exactly, by induction. At the final cut only a single (-1,-1) component represents a Hamilton path. No partial component can disappear without being represented. No double counting: each full path determines a unique chain of its restrictions.

There are at most w+1 components, with distinct starts chosen from A_j plus the anonymous start. Each end is in the same alphabet, with repeated anonymous ends allowed. Thus there are at most 2^(w+1)(w+1)^(w+1) states, and at most 2(w+2) transitions per state. Up to ordinary state sorting and BigInt costs this is linear in n for fixed w, rather than exponential in n. The method generalizes to several backward edges per vertex by keeping the entire active set and allowing any compatible successor. It is not an assertion that w stays bounded along an infinite prime chain.

## Replay

```js
function H(ports){
let n=ports.length+3,back=[-1,-1,0,...ports],last=Array(n).fill(-1);for(let j=0;j<n;j++)if(back[j]>=0)last[back[j]]=j;
let S=new Map([["",1n]]),sizes=[];
for(let j=0;j<n;j++){
 let N=new Map();
 for(let [key,count] of S){
  let P=key?key.split(";").map(x=>x.split(",").map(Number)):[];
  let B=P.findIndex(x=>x[0]===back[j]&&back[j]>=0);
  for(let a=-1;a<P.length;a++){
   if(a>=0&&P[a][1]===back[j]&&back[j]>=0)continue;
   for(let b of (B<0?[-1]:[-1,B])){
    if(a>=0&&a===b)continue;
    let Q=P.filter((_,i)=>i!==a&&i!==b).map(x=>x.slice());
    Q.push([a<0?j:P[a][0],b<0?j:P[b][1]]);
    let dead=0;
    for(let q of Q){for(let k=0;k<2;k++)if(q[k]>=0&&last[q[k]]<=j)q[k]=-1;if(q[0]<0)dead++}
    if(dead>1)continue;
    Q.sort((x,y)=>x[0]-y[0]);let k=Q.map(x=>x.join(",")).join(";");
    N.set(k,(N.get(k)||0n)+count)
   }
  }
 }
 S=N;sizes.push(S.size)
}
return {H:S.get("-1,-1")||0n,peak:Math.max(...sizes),sizes}
}
let ports=[0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10];
for(let l of [0,3,15,20,21,22]){
 let r=H(ports.slice(0,l));console.log(l+3, String(r.H),r.peak)
}
```

|order|Hamilton paths|peak state count|
|--:|--:|--:|
|3|3|2|
|6|23|7|
|18|540940991|12923|
|23|227413927423|12928|
|24|704769431657|12928|
|25|6232326841723|12928|

Independent endpoint-subset dynamic programming checked every one of 985 backward-parent inputs (including sink options) for sizes 3–7. All agree. The large values independently agree with the earlier even-path selector. The path forest is the physical boundary register, not a score, spectrum, or signed count.

Connections: [literal cut-response tariff](https://github.com/eliottcassidy2000/each-problem/commit/3a825de0fba50842e721c73fbfc4285caab0ae01), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [insertion boundary](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). A named start and end pairing is essential; counting components without those endpoints does not determine their admissible merges.
