# S20l: exact near-regular score-neutral metric and the Gray block obstruction

Chronological archive pass 67/5413, index 868, actual S20l [script](https://github.com/eliottcassidy2000/math/blob/fff54300820cabc790265bf4cdfa12ee598471d4/04-computation/gray_code_tournament_s20l.py), [output](https://github.com/eliottcassidy2000/math/blob/fff54300820cabc790265bf4cdfa12ee598471d4/05-knowledge/results/gray_code_tournament_s20l.out) and [127-line space-filling reflection](https://github.com/eliottcassidy2000/math/blob/fff54300820cabc790265bf4cdfa12ee598471d4/07-reflections/space-filling-tournaments.md) fully read. The proposed score-class-contiguous Gray order fails already in every nontrivial regular odd-order class: all its vertices are isolated under score-multiset-preserving single flips. The actual n=3 Gray autocorrelation is negative despite the general printed “high” claim. The printed arc-flip contraction sign is reversed for H(T')−H(T): the correct difference is paths using the new arc minus paths using the old. Contracting a directed arc as an ordered block also generally gives a digraph with distinct incoming and outgoing interfaces, not an ordinary tournament; two (n−1)-vertex DPs do not imply a generic fourfold or O(n) speedup.

There is nevertheless a sharp positive metric theorem for the even nearly regular score stratum. This is about sorted scores, not Hamilton-neutral fibers such as [Cauchy's SCC-factor theorem](https://github.com/eliottcassidy2000/each-problem/commit/da184d45f67cda3081ddcf44b990e5926b9cfbe0).

**Theorem.** On the fixed named 2m vertices, take all tournaments with exactly m outdegrees m and m outdegrees m−1. Form a graph by single arc flips retaining that sorted score multiset. This graph is connected, regular bipartite of degree m(m+1)/2, and its metric d_S satisfies
    d_H(T,T') ≤ d_S(T,T') ≤ (5/3)d_H(T,T'),
where d_H is ordinary arc Hamming distance. The worst distortion 5/3 is attained at order six, and is attained at every even order ≥6. For a single directed cycle of length ℓ in T, reversal has distance exactly ℓ if its vertices have both scores, and exactly ℓ+2 if all its vertices have the same score. This is not a proof that the stratum has a Hamiltonian Gray cycle.

## Proof

Call the score-m vertices high, the others low. A flip preserves the histogram iff the original arrow points from high to low; it exchanges those two scores. Regard high status as a token and a permitted flip as moving it along an arrow into an empty vertex. Counting arcs out of the high shore gives m²−binom(m,2)=m(m+1)/2 cross high-to-low arcs, so the neutral graph is regular of that degree; it is bipartite as a subgraph of the orientation hypercube. In particular it has a perfect matching and, for m≥2, a spanning 2-factor by regular bipartite matching decomposition.

Adjoin one named root v with v→every high vertex and every low vertex→v. This gives a regular tournament on 2m+1 labels, with degree m at all vertices. A permitted score-neutral flip corresponds precisely to reversing a directed triangle through v. The extension is bijective.

For a directed cycle on original vertices, reversing all its arcs preserves individual scores. If its vertices have mixed tokens, perform each cycle-edge flip once in an admissible order: at a vertex initially high its outgoing flip must precede its incoming flip, at a vertex initially low the opposite. These precedence conditions form a cycle of comparisons on the edge names, with both directions present, hence no directed cycle. Take a topological order. Every flip then has a high source and low target, and all status bits return to their initial values. The lower Hamming bound shows exactly ℓ moves. If all are high, choose a cycle vertex a with an outgoing arc to some low b; such an arc exists because a has m wins and there are only m−1 other high vertices. Flip a→b, making the cycle mixed, perform the ℓ-cycle reversal, and flip b→a back. All other arcs restored. The all-low case uses an incoming arc from a high vertex, since each low has m losses. No cycle arc could be the first flip in the monochrome case, and any extra edge must be flipped an even number of times to restore its original value. Thus exactly ℓ+2.

More generally the difference arcs between the two regular extensions, oriented as in the first, form a balanced directed graph: outgoing minus incoming changed arcs at each vertex is its degree difference, zero. Decompose into edge-disjoint directed simple cycles. Process them in sequence. For a cycle containing v, deleting v gives a directed path between a high source (v→a) and a low target (b→v). The same precedence condition on consecutive path edges is acyclic; the path's end conditions are exactly the initial tokens necessary to allow the first/last edge. Flipping each original path edge once transfers one token from a to b and reverses the extended cycle as required. Cycles away from v are handled by the mixed/monochrome argument. Intermediate helper arcs restore themselves and do not affect the rest. Thus every original differing edge is flipped exactly once via these cycle reversals plus two extra flips per monochrome cycle, each such cycle consuming at least three original differing edges. Total ≤d_H+2 floor(d_H/3)≤5d_H/3. Connectivity follows. Sharpness at n=6: delete 0 from Paley(7), its high shore is {1,2,4}, itself a directed triangle. Reversing it has Hamming cost 3 and neutral cost 5. Extend any regular tournament of odd order N by two vertices a,b, with a→b and a beating exactly (N−1)/2 old vertices while b beats their complement. Each old vertex gets one additional win, and both new vertices have (N+1)/2 wins, so the extension is regular and keeps the old marked root and its directed high-shore triangle. Iteration proves sharpness at every even order ≥6.

The odd-order contrast is immediate: an all-equal score histogram changes under every single flip, so each labeled regular orientation is an isolated point in the sorted-score-neutral graph. For odd n≥3 there are at least two such orientations (any cyclic regular tournament and its distinct converse). Hence the archived proposal to visit all members of each score class in one contiguous one-arc Gray segment fails.

## Exact finite audit

Enumerated all labeled nearly-regular boards at n=2,4,6, with class sizes 2,24,2640 and graphs of degrees 1,3,6. BFS from every board at order six checks all 6,969,600 ordered pairs. Maximum ratio at n=6 is 5/3 and diameter 15; n=4 max ratio 1, diameter 6. No asymptotic Hamiltonicity inference.
```js
let n=6,es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
let m=es.length,H=n/2,boards=[],near=new Map();
for(let b=0;b<1<<m;b++){let s=Array(n).fill(0);
 for(let k=0;k<m;k++){let[i,j]=es[k];s[(b>>k)&1?i:j]++}
 if(s.every(v=>v===H||v===H-1)){boards.push(b);near.set(b,s)}
}
let idx=new Map(boards.map((b,i)=>[b,i])),G=boards.map(b=>{let a=[],s=near.get(b);
 for(let k=0;k<m;k++){let[i,j]=es[k];if(!((b>>k)&1))[i,j]=[j,i];if(s[i]===H&&s[j]===H-1)a.push(idx.get(b^(1<<k)))}
 return a
});
let tested=0,rat=[0,1],diam=0;
for(let i=0;i<boards.length;i++){
 let seen=new Int8Array(boards.length);seen.fill(-1);seen[i]=0;let qu=[i];
 for(let j=0;j<qu.length;j++){let k=qu[j];for(let v of G[k])if(seen[v]<0){seen[v]=seen[k]+1;qu.push(v)}}
 if(qu.length!==boards.length)throw Error("conn");
 for(let j=0;j<boards.length;j++){let z=boards[i]^boards[j],d=0;while(z){z&=z-1;d++}
  let dist=seen[j];if(3*dist>5*d)throw Error("ratio");
  if(d&&dist*rat[1]>rat[0]*d)rat=[dist,d];diam=Math.max(diam,dist);tested++}
}
console.log(tested,rat,diam)
```

Fresh archive sources read: [23 to 161 shortest route](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/h23_sevenfold_flip_return_20261130/DISTANCE.md) distinguishes unrestricted metric and monotone constraint; [metagraph information-flow observer](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/metagraph_flow_observers_20261116/README.md) requires literal path/port information; [matching boundary return](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/boundary_carry_returns_20261103/PROOFS.md) retains the bipartite port count rather than quotient H. A root triangle is the exact physical move here, not an isomorphism or an arbitrary coefficient change. The near-regular metric gives a traversable even score stratum in contrast to Cauchy's H-neutral component decomposition, but no Chan–Pak proof.
