# Order-seven universal closed flip faces: exactly six fixed arcs, and all-order cut certificates

Cauchy transfer 1572. The chronological source [Oracle May30 S6](https://github.com/eliottcassidy2000/math/commit/0e9ac8172cc778305599660559992acc528a86a7) formalizes the order-seven H-spectrum relative to its Paley and forbidden-value axioms, and distinguishes the NS-count convention. The concrete finite host here uses actual Paley arcs, not its axiomatized Hamilton maximum. This directly extends the [complete optimal nine-fixed-arc atlas](https://github.com/eliottcassidy2000/each-problem/commit/62deb65e24c160acc28a84266a2f9bc772c24f56) and [ten-board flip-rank certificate](https://github.com/eliottcassidy2000/each-problem/commit/75ce59563652654f1c5b7f624548db347ba1a64e). The unrestricted optimum fixes nine arcs; if the fixed arrows must form a transitively closed directed graph, the exact maximum is **six**. Thus the two extra local closure marks cannot be assumed free when trying to hit every tournament class.

## 1. All-order host cut law

A universal fixed partial orientation P embeds spanning into every tournament on n vertices. In particular it embeds into a transitive one, so is acyclic. In an odd-order regular host every vertex has outdegree (n−1)/2, and every S of size a sends exactly a(n−a)/2 arcs to its complement: sum the scores in S and subtract its binom(a,2) internal arcs. Therefore for EVERY subset S of the fixed pattern the two directed cross counts separately satisfy

    e_P(S,V−S) ≤ a(n−a)/2,
    e_P(V−S,S) ≤ a(n−a)/2.

In even order n=2m use a nearly regular host with scores m−1,m, exactly m of each. The corresponding necessary upper bound on either directed count is [a(n−a)+min(a,n−a)]/2 (the sharper deviation is the sum of the ±1 centered scores on S or its complement). These necessary conditions are independent of the quantifier in the separate [fixed-score independent-bit capacity](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609). A score-capacity completion imposes the entire desired score vector for every setting, whereas a universal fixed face needs some completion in every unlabeled class.

A second exact all-order cut law keeps component incidence. Let U(Q) be the set of isomorphism types of tournaments extending a fixed DAG Q on its named ground set. For each size a, universal P requires the rectangle cover

    Union over order ideals I of P, |I|=a,
       U(P[I]) × U(P[V−I]) = AllT(a) × AllT(n−a).

Indeed each ordinal sum T1→T2 must receive a spanning embedding; its first block has preimage an ideal, and the cross edges of P are all forward across it. Conversely any such ideal and two extensions give an embedding into that ordinal sum. This is an exact iff for the host family, not an assertion that it covers all strong hosts. In particular

    Σ_{I ideal, |I|=a} |U(P[I])||U(P[V−I])| ≥ A000568(a) A000568(n−a).

A computable weaker bound replaces each |U| by min(A000568(s),2^(binom(s,2)−e(Q))). This prices actual named split choices and does not confuse the 456 tournament classes with 456 independent bits. A cyclic three-block analogue is equally exact: for hosts C3[T1,T2,T3], partition the fixed ground set into blocks with the prescribed sizes, requiring every fixed cross arc follow the cyclic direction, and take the union of three-dimensional products of the internal extension sets. It is a finite ternary cut compiler, not an identification with Collatz.

## 2. Analytic Paley obstruction at seven, costing two closure arcs

Paley7 is regular of degree 3, and every pair has exactly one common out-neighbor and one common in-neighbor (check residue differences {1,2,4} in Z7). Suppose a transitively closed directed acyclic spanning subgraph P embeds into Paley7. Call a vertex middle if it has a predecessor and a successor in P. A middle vertex has exactly one predecessor and one successor: if a→b in P and b had two successors then both would be common out-neighbors of a,b by transitivity; the dual proves the predecessor bound. Thus there is no four-element chain. Every middle vertex contributes exactly two directed comparisons, and all remaining comparisons are between pure sources L and pure sinks R; isolates can be assigned arbitrarily to either side. Write M for the number of middle vertices and E for the L→R comparison count.

Each middle vertex sits on P-chain a→b→c whose shortcut a→c is also required. Any fixed ordered pair a→c in Paley7 has exactly ONE directed two-step alternative a→b→c: of the three out-neighbors of a, one is c and one is also an out-neighbor of c. Thus the M middle vertices require M distinct shortcut comparisons among the E cross comparisons, so E≥M.

Apply the regular cut law to either exterior shore, where M of its directed cross arcs are already used by middle incidences. With u=min(|L|,|R|)≤floor((7−M)/2), we get E+M≤u(7−u)/2. Hence:
- M=0: E≤6.
- M=1: E≤5, total ≤7.
- M=2: E≤3, total ≤7.
- M=3: E≤2, impossible because E≥3.
- M≥4: smaller shore has at most one vertex, giving E+M≤3, impossible.

Therefore **every transitively closed spanning poset in Paley7 has at most seven comparisons**. This excludes eight and nine without any orbit census. It explains why every maximal universal nine-fixed-arrow pattern in the peer atlas necessarily leaves transitive deductions unfixed. The same common-out/in-neighbor principle for a DRT of order 4q+3 says every middle vertex in a closed fixed DAG has at most q predecessors and q successors; the regular cut inequalities continue to apply. This is a real host obstruction, not a scalar H bound.

## 3. One more host kills the seventh comparison: finite exact certificate

Among all-forward transitively closed seven-comparison masks on seven vertices there are 12,407 masks. Intersect their downsets with the actual labelled orbit of Paley7 (forward arc mask 1956555); exactly 169 survive. Every surviving mask is forward-permutation equivalent to one directed poset, canonical mask 41840, with edges (0,5),(0,6),(1,2),(1,4),(1,5),(2,5),(3,4). The cyclic interval seven-tournament of forward mask 17976 admits NONE of those 169. Thus every closed seven-edge candidate fails already at one of two regular hosts. (For clarity larger closed candidates were already excluded analytically by Paley7.)

Conversely mask 116032 of six comparisons is transitively closed, and it is a subset of the certified universal optimal mask 118085 from the peer atlas. Downward closure of universality is literal: every host embedding of the larger pattern also embeds the subset. So the maximum closed fixed-face size is exactly six and the corresponding minimum free rank is 15, versus 12 with arbitrary fixed DAG. The 3-bit gap is exact at seven and not claimed at other orders. No new general Chan–Pak claim.

## Replay (exact integer algorithm)

```js
const n=7,E=[],idx=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}
const pc=new Uint8Array(1<<21);for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
function closed(mask){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(mask>>idx[i][j]&1)
  for(let k=j+1;k<n;k++)if((mask>>idx[j][k]&1)&&!(mask>>idx[i][k]&1))return false;
 return true}
let perms=[];function perm(v,left){if(!left.length){perms.push(v);return}
 for(let x of left)perm([...v,x],left.filter(y=>y!==x))}
perm([],Array.from({length:n},(_,i)=>i));
function orbit(t){let s=new Set();for(let p of perms){let m=0;for(let k=0;k<E.length;k++){
 let [i,j]=E[k],a=p[i],b=p[j],bit=t>>k&1;if(a>b)bit^=1;if(bit)m|=1<<idx[a][b]}s.add(m)}
 return [...s]}
let C=[];for(let m=0;m<pc.length;m++)if(pc[m]===7&&closed(m))C.push(m);
if(C.length!==12407)throw Error("closed count");
for(let [t,want] of [[1956555,169],[17976,0]]){let O=orbit(t);C=C.filter(m=>O.some(o=>(o&m)===m));if(C.length!==want)throw Error("host test")}
if(pc[116032]!==6||!closed(116032)||(116032&118085)!==116032)throw Error("subface");
```

The canonical pattern check merely relabels each of the 169 masks by all 7! permutations retaining its forward representatives and taking the least bit mask. This was also checked computationally. The seven-edge census plus the analytic Paley bound and downward subface witness together certify the exact result.

Three archive lenses: [Oracle S6 spectrum audit](https://github.com/eliottcassidy2000/math/commit/0e9ac8172cc778305599660559992acc528a86a7) separates the true host from its scalar Hamilton value, [balanced-cut phase transition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3803-flip-rank-balanced-cut-shape-n6-transition.md) keeps physical cuts, and [Paley bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-640-the-paley-bridge.md) keeps the named local adjacency. The source's 456 class count, 20 underlying optimal shapes and 12 free arcs concern different objects; the present 15 free rank under closure quantifies an actual additional constraint. It does not prove Moore57 existence, global Collatz convergence, or the unrestricted H-spectrum.
