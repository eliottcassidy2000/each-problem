# S205: exact one-step score observer and failure of scalar Markov lumping

Source [six-perspective S205](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3). The labeled single-arc flip walk lumps on tournament isomorphism classes and on the converse quotient. S205 further suggests lumping by score or Hamilton path count. These scalar observations are NOT Markov lumpings in general. The exact missing one-step score register has a simple closed form.

## The one-step theorem

For a tournament let N_a count vertices of outdegree a; let B_ab count directed arcs from a vertex of outdegree a to one of outdegree b. Flipping such an arc updates the histogram by
Delta=-e_a-e_b+e_(a-1)+e_(b+1).
The probability of the update is B_ab/m, m=binom(n,2). Thus given N, the full B determines the distribution of the next score histogram, including neutral flips.

Conversely that transition row and N determine B uniquely. Cumulative Delta has +1 at a-1 and -1 at b, zero elsewhere. For nonneutral updates these two positions recover (a,b) uniquely, even when a=b. Neutral updates are exactly a=b+1. Their individual B entries are recovered using B_ab+B_ba=N_a N_b for a!=b, since the opposite ordered pair is nonneutral. Diagonal entries equal binom(N_a,2). This proves an exact minimal transition register in the sense of equality of one-step laws at fixed N: two boards agree on it iff they have the same B. This does not say B itself is Markov.

## Concrete obstructions and infinite family

Use integer masks with bits ordered lexicographically by unordered pairs i<j, bit 1 meaning i->j. At n=5 masks 8 and 10 have identical sorted score (1,1,2,3,3) and H=9. The first one has a neighbor of H=1, the second none. Their H-neighbor distributions:
- 8: 1,5,5,9,9,9,9,11,11,15.
- 10: 3,3,5,5,9,9,11,13,13,13.
The first also has a transitive score neighbor (0,1,2,3,4), the second none. Appending any ordered string of source vertices preserves the original H and score agreement. Every Hamilton path has those sources first; flipping any arc touching a new vertex cannot repair a nontransitive inner tournament. A one-flip transitive repair therefore still exists in only the first class. Hence for EVERY n>=5, score, H, and joint (score,H) partitions fail strong lumpability; this also disproves the corresponding converse-invariant joint observer (transitive class is self-converse).

At n5 masks 28,41 have the same N and same B (nonzero B entries: B_12=1, B_21=2, B_22=3, B_23=1, B_31=1, B_32=2). Their next N laws agree, but their next (N,B) laws differ. Thus even the exact one-step register is not a sufficient Markov state. For example the next state with unchanged score histogram and B row array
0,0,0,0,0, 0,0,0,1,0, 0,3,3,0,0, 0,0,3,0,0, 0,0,0,0,0
is attainable from mask 41 but not mask 28.

Even the mean of H after one flip is not a function of H alone: masks 40 and 76 both have H=15 but the ten neighbor H sums are 108 and 120. Exactly E[H_next|T]=(1-(n-1)/m)H(T)+A_1(T)/m, where A_1 counts ordered spanning paths with exactly one backward adjacent arc. This counts the probability each path survives or becomes directed. It is a named one-backward register, not a linear "mean reversion" model determined by H.

## Finite equitable refinement

Starting with score, H or their joint label, iteratively split each class by the ordered multiset of previous neighbor class labels (including multiplicities and loops, exactly m darts). This is canonical Markov refinement, not simple graph adjacency. The first unchanged count is a stable partition; H respects converse so cannot separate two converse classes.

| n | ordinary classes | successive score blocks | successive H blocks | joint |
|---:|---:|---|---|---|
|3|2|2|2|2|
|4|4|4|3|4|
|5|12|9,11,12|7,10|11,12|
|6|56|22,37,55,56|19,34|40,56|
|7|456|59,168,414,456|77,272|242,456|

For joint label one step reaches the ordinary isomorphism partition at all tested orders through seven, while H alone reaches exactly the merged-converse partition. This is finite evidence only (no all-order observability theorem).

### Replay

```js
let out=[];
for(let n=3;n<=7;n++){
 let m=n*(n-1)/2,N=2**m,e=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=e.length;e.push([i,j])}
 let perms=[];
 function rec(p,b){if(p.length===n){let k=[],s=0;for(let l=0;l<m;l++){let [i,j]=e[l];k.push(1<<idx[p[i]][p[j]]);if(p[i]>p[j])s^=k[l]}perms.push([k,s]);return}
  for(let j=0;j<n;j++)if(!(b>>j&1))rec([...p,j],b|1<<j)}
 rec([],0);
 let cls=new Int32Array(N).fill(-1),rep=[];
 for(let b=0;b<N;b++)if(cls[b]<0){let id=rep.length;for(let [k,s] of perms){let x=s;for(let l=0;l<m;l++)if(b>>l&1)x^=k[l];cls[x]=id}rep.push(b)}
 let adj=rep.map(b=>e.map((_,i)=>cls[b^1<<i])),sc=[],H=[];
 for(let b of rep){let d=Array(n).fill(0),a=Array.from({length:n},()=>Array(n).fill(0));
  for(let k=0;k<m;k++){let [i,j]=e[k];if(b>>k&1)d[i]++,a[i][j]=1;else d[j]++,a[j][i]=1}
  sc.push(d.sort((a,b)=>a-b).join(","));let h=0;
  function go(p,s){if(s===(1<<n)-1){h++;return}for(let j=0;j<n;j++)if(!(s>>j&1)&&a[p][j])go(j,s|1<<j)}
  for(let i=0;i<n;i++)go(i,1<<i);H.push(String(h))}
 function labels(s){let map=new Map;return s.map(x=>{if(!map.has(x))map.set(x,map.size);return map.get(x)})}
 function refine(s){let c=labels(s),counts=[new Set(c).size];for(let t=0;t<20;t++){let v=labels(c.map((x,i)=>x+":"+adj[i].map(j=>c[j]).sort((a,b)=>a-b).join(",")));let k=new Set(v).size;if(k===counts.at(-1))break;counts.push(k);c=v}return counts}
 out.push({n,iso:rep.length,score:refine(sc),H:refine(H),both:refine(sc.map((x,i)=>x+":"+H[i]))});
}
```

S205's degeneracy developed separately in [loop and parallel excess](https://github.com/eliottcassidy2000/each-problem/commit/789b2ae426aaefbfd5695223d6d63ce02d4caba2) and peer [leading merged edge deficit](https://github.com/eliottcassidy2000/each-problem/commit/cc584597eed35303dad042abfb81613e075418b4). The corrected theory keeps distinct walks distinct: [S201 weighted flip spectrum](https://github.com/eliottcassidy2000/each-problem/commit/564d81df9748304bc4afa2cd2904972e9f293f4f), [S202 exact tiling matching](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870), [S203 status-colored triangle asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/eed0a92f404b6b1ac0ac7489a3e1a7050983c2b1). The archived six views cannot all be one Markov quotient.

Three historical joins: [signed boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [two-root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The [peer conditional cut score](https://github.com/eliottcassidy2000/each-problem/commit/3f20fb9b4b19e210fbb9ef9cff8a85dafe23f57f) likewise uses literal crossing incidences. No Chan–Pak theorem follows.

## Addendum: no hidden global cube isometry preserves H

For n>=3 the entire H-preserving isometry group of the labeled orientation cube is exactly the usual signed action of S_n x C2 (vertex permutations and global converse). This does not exclude equitable bisimulation that is not induced by a cube symmetry.

An isometry of a binary Hamming cube permutes coordinates and flips a fixed subset. (Fix the zero word by a translation; then images of unit words identify the permutation, and their distances determine every word.) In the Walsh expansion of H=sum over all permutations product of (1+s_ij)/2 on the path edges, every nonzero degree-two coefficient corresponds to adjacent edge slots sharing a vertex. Disjoint edges cancel by reversing either detached oriented block in the linear ordering. For incident edges directed outward from their common vertex, the two path traversals have negative product and contribute exactly -2(n-2)!/2^(n-1). Equivalently the support is the line graph L(K_n), with signed coefficients.

For n>=5 its maximal cliques of size n-1 are precisely vertex stars, and every coordinate belongs to exactly two of them. This forces the coordinate permutation to come from a vertex permutation. For n=4 the extra octahedral symmetry exchanges star triangles and cycle triangles; it cannot preserve the signs. The product of three normalized degree-two coefficient signs on a star triangle is -1, on a physical cycle triangle it is +1 (orientation of a slot appears at opposite ends with opposite signs). This product is invariant under individual coordinate flips. Thus the stars are intrinsically distinguished and the same argument works. At n=3 any permutation of the three edge slots is induced by a vertex permutation.

Compose the isometry with the inverse vertex action. The remaining diagonal sign flips epsilon_e must obey epsilon_e epsilon_f=1 on every adjacent edge-slot pair, since those coefficients are nonzero. Connectedness of L(K_n) forces all epsilon equal. These are precisely the identity and global converse, both preserve H. This provides an all-order exact symmetry ceiling, complementary to the finite equitable refinement. It is not a proof that the smallest equitable partition is the orbit partition.
