# Exact one-arc finite Cayley metagraph and its exceptional connected components

Use the [completed finite-order classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e), [Euclid's complete four-partite bad-four law](https://github.com/eliottcassidy2000/each-problem/commit/4123dd59dcb7ac5cf9544f374bf9e1953763acef), and the [signed-fiber isomorphism/converse formulas](https://github.com/eliottcassidy2000/each-problem/commit/b0763242c78c24ad983965a8d06249ba3a5bae0a). We determine every single arc flip that stays within the finite-order subfamily, with the labels retained before passing to isomorphism. This is same-size adjacency, not the induced-deletion deck.

## Complete local rule

Switching acts equivariantly on arc flips, so work in a transitive ordering or a fixed transitive-fiber presentation. Let I denote switching-transitive boards, E the equal exceptional profile (m,m,m,m), M the mixed profile (m,m,2m,4m).

- In I, with vertices in transitive order, flip endpoints i<j. Put s=j−i−1 and t=n−2−s. The result remains I iff st=0 (adjacent in the cyclic order, including the first/last edge). Otherwise the new bad-four hypergraph has parts {i},{j}, the s intervening sites and the t outside sites. It is finite only if (s,t)=(1,1) at n=4 or {s,t}={2,4} at n=8.
- Within an exceptional fiber, only adjacent flips remain finite. They exchange the order of the two selected vertices, hence transpose two consecutive sign bits in the intrinsic string.
- Between different exceptional fibers both of length >=2, no single flip remains finite.
- Between two singleton fibers any flip gives I.
- Between a singleton fiber x and a fiber B of length >=2, normalize x to a source by uniform fiber switching. The other three fibers form a cycle B→C→D→B. Flipping x to y∈B, then switching y to restore x as source, transfers y to C as its last vertex if y was the first vertex of B, or to D as its first if y was the last vertex of B. No interior y admits a double-determinant or integral result. Test the new four lengths against E/M; if they fail the classified shapes the result is nonfinite.

Thus for n>8 there are *no* cross-profile edges and the exceptional components have exactly n−4 marked finite flips per vertex. At n=8, every I board has 8 I-neighbors and 8 M-neighbors, every E board has 4 E-neighbors, every M board has 6 M-neighbors and one I-neighbor. At n=4 every I board has 4 I-neighbors and 2 E-neighbors; every E board has 6 I-neighbors. For other I boards there are n I-neighbors (one at n=2) and no exceptional neighbors. These counts count physical flips, including those producing the same isomorphism class.

## Proof by Pfaffian hypergraph

Call a four-set bad if its skew principal Pfaffian has absolute value 3. Changing a single edge alters only four-sets containing both endpoints, and every old bad set containing both is destroyed (one of its three summands changes sign).

For I, all four-Pfaffians have absolute value 1. In ordered coordinates Pfaffian of i<j<k<l is 1−1+1; flipping the middle negative summand gives 3 precisely when the flipped edge occupies the first/third or second/fourth positions. This is exactly one interior and one outside vertex. Hence the new bad sets form the specified product; equivalently the new board is switch-equivalent to a conference blowup of these four parts (switch the outside segment to turn it into a consecutive fiber, or use the actual cyclic order). For completeness: every even Pfaffian can be expanded in the flipped entry, so on a transitive board its absolute value changes to 3 iff the two endpoints are included and the count of selected vertices strictly between them is odd with an odd outside count. This implies the exact determinant 2^n when s,t>0, since half the subsets of each nonempty interior/outside part are odd. Thus the four-core theorem applies, and its bad-four support recovers these exact parts.

For an internal nonadjacent flip of an exceptional fiber, all old bad four-sets survive and the newly reversed arc makes a directed triangle with any intermediate vertex. Add any outside vertex, giving a new bad four-set. An old complete four-partite four-graph cannot be properly contained in a different complete four-partite four-graph on the same vertices: all old cross-part pairs must remain separated, which pins all four parts. Thus the new board is not in the finite subfamily. Adjacent flips simply swap internal order.

For cross-flip endpoints x∈A,y∈B with |A|,|B|>=2, every old cross-part pair except possibly x,y still occurs on a surviving bad set, by choosing a different point at a missing endpoint as necessary. Choose representatives in A\{x},B\{y},C,D; their four-partite positions pin those of all the other vertices, including x,y by comparisons to the three other occupied parts. So the only possible partition is the old one, incompatible with the removed transversals. Some old bad sets survive, so I is impossible.

If A,B are singleton, flip the core edge: any flip of a four-site conference destroys its unique bad four-set, giving a switching-transitive core. Uniform switches and transitive fibers preserve this property on the full board. If only A={x} is singleton, choose a surviving old transversal with B\{y},C,D; the same comparisons pin every site except y. Since all old bad sets involving y are destroyed, y cannot join A (would give new bad sets containing y but not x), nor stay B (would require the removed four-sets). In the x-normalized source chart y's new arcs to C,D reverse, so to join C it must lose to all B\{y}, forcing y first in the original B; to join D it must beat all B\{y}, forcing y last in B. This can also be read from cycles among the other three fibers with x the source. The resulting order within C or D is determined by the same reversed arcs. Conversely those endpoint transfers exhibit a valid four-core blowup. A mixed profile with singleton fibers is possible only at n=8; applying the endpoint rule to its length-2 fiber has one allowed endpoint for each of the two singleton choices (transfer into the remaining singleton), whereas the length-4 fiber yields lengths failing the classified shapes. The equal singleton case is n=4. These yield exactly the local counts above.

## Connected components for exceptional profiles n>8

Now pass to isomorphism classes. Each allowed flip transposes two adjacent letters, preserving each string's weight w_i (the number of negative signs); conversely adjacent transpositions connect all binary words of the same weight. Therefore the connected components in this induced metagraph are exactly the orbits of the four weight counters under the signed core group of the previous census. A negative block sign sends w_i to length_i−w_i. The ordinary count of components is
```
   E, n=4m: [(m+1)^4+8(m+1)^2+15·1_{m even}]/24
   M, n=8m: [(m+1)^2(2m+1)(4m+1)+1_{m even}]/2.
```
For E the positive lift cycle types are identity ±, six double-transposition lifts, and eight 3-cycles each with two lifts. Odd negative cycle sign fixes no weight unless m even, when the middle weight is the unique fixed value. This gives the 1+6+8=15 term. For M the only positive lifts are global signs, giving the second formula.

The number of components preserved by converse is
```
   E: 0 if m odd, ((m+1)^2+1)/2 if m even;
   M: (m+1)(3m+1).
```
Indeed reversal preserves weights; for E each of the 12 anti-lifts of transposition type fixes (m+1)^2 vectors iff m even (one free swapped-pair weight, one free positive fixed weight, one forced negative fixed weight). Each of the 12 anti-lifts of 4-cycle type fixes one all-middle vector iff m even. Divide by 24. For M the two anti-lifts exchange the short pair, and the fixed lengths 2m and 4m receive opposite signs, so their fixed vector counts sum to (m+1)((2m+1)+(4m+1)); divide by 2. This is converse on graph components, not individual SC board counts. The converse-merged component count is the half-sum as usual.

## Nearest marked repairs modulo the actual stabilizer

Parmenides's [nearest repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/4b463bc029dca9aaeccba31686769258cf02b40b) gives 12m−6 repairs at distance m² in E; M has one repair at distance m². Our exact automorphism census shows an E board has Aut=1 or C3. If Aut=C3 its action on the full marked repair bank is FREE: a whole interface cannot be fixed by the nontrivial 3-cycle on core vertices; a split repair would need a fixed central vertex and an invariant unordered target pair among the remaining three, which is impossible. Thus the number of repair orbits under the board's actual automorphism group is (12m−6)/3=4m−2 for the 2^(2m−1) symmetric classes, and 12m−6 for rigid classes. Mixed boards all rigid. This counts orbits of marked repairs of a fixed board, not distinct target isomorphism types that might also identify across repairs by unrelated relabelings.

## Replay
Exact classification by bad-four support for every arc flip in I up to n=16, and E/M profiles up to n=16, agreed with the formulas. A support classifier constructs the pair cooccurrence graph of bad fours; the complements of its cross-part adjacency must be equivalence classes, exactly four positive classes, with number of bad fours equal to the product of their sizes. The test is sufficient on this replay by the finite-core classification or direct flip rules above. The script below uses integer 4-Pfaffians throughout.

```js
const assert=require('node:assert/strict');
const seq=n=>Array.from({length:n},(_,i)=>i);
const four=n=>{let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)a.push([i,j,k,l]);return a};
const S0=seq(4).map(()=>seq(4).map(()=>0));for(let j=1;j<4;j++)S0[0][j]=1,S0[j][0]=-1;
for(const [i,j] of [[1,2],[2,3],[3,1]])S0[i][j]=1,S0[j][i]=-1;
function board(l){let n=l.reduce((a,b)=>a+b),f=l.flatMap((x,i)=>Array(x).fill(i));
 return seq(n).map(i=>seq(n).map(j=>i===j?0:f[i]===f[j]?(i<j?1:-1):S0[f[i]][f[j]]))}
function classify(S,sets){let n=S.length,adj=seq(n).map(()=>seq(n).map(()=>0)),ct=0;
 for(const q of sets){const [a,b,c,d]=q;let v=S[a][b]*S[c][d]-S[a][c]*S[b][d]+S[a][d]*S[b][c];
 if(Math.abs(v)!==3)continue;ct++;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)adj[q[i]][q[j]]=adj[q[j]][q[i]]=1;}
 if(ct===0)return "I";let todo=new Set(seq(n)),l=[];
 while(todo.size){let i=todo.values().next().value,part=[...todo].filter(j=>!adj[i][j]);
 for(let j of part)todo.delete(j);if(part.some(j=>part.some(k=>adj[j][k])))return "-";l.push(part.length)}
 if(l.length!==4||l.reduce((a,b)=>a*b,1)!==ct)return "-";l.sort((a,b)=>a-b);
 if(l.every(x=>x===l[0]))return "E";if(l[1]===l[0]&&l[2]===2*l[0]&&l[3]===4*l[0])return "M";return "-";}
let checks=0;
for(let n=2;n<=16;n++)for(let l of [[n],...(n%4===0?[[n/4,n/4,n/4,n/4]]:[]),...(n%8===0?[[n/8,n/8,n/4,n/2]]:[])]){
 let S=board(l),sets=four(n),t={};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){S[i][j]*=-1;S[j][i]*=-1;let c=classify(S,sets);t[c]=(t[c]??0)+1;S[i][j]*=-1;S[j][i]*=-1;checks++}
 let want=l.length===1?{I:n===2?1:n,E:n===4?2:0,M:n===8?8:0}:l.every(x=>x===l[0])?{I:n===4?6:0,E:n-4,M:0}:{I:n===8?1:0,E:0,M:n-4+(n===8?2:0)};
 for(let c of ["I","E","M"])assert.equal(t[c]??0,want[c]);console.log(l,t);
}
console.log(checks);
```

Three archive lenses: [clipped adjacent-swap lifespan](https://github.com/eliottcassidy2000/abstract-structures/commit/12ffe98478fcc72695e721db72326e68368fd685) distinguishes an internal swap from one crossing a seam; [marked adjacent swap and two-apex register](https://github.com/eliottcassidy2000/abstract-structures/commit/bc0c1622fda21c7e2013aa2fc16439a4846bed98) retains the physical ordered ports; [transitive-fiber chain contraction](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) illustrates preserving the actual fiber through a coarse chart. Weil's induced-deletion result is complementary; here the only cross-class one-flip attachment orders are 4 and 8. No general tournament metagraph coverage theorem follows.
