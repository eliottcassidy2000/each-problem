# S183: exact cyclic-module witnesses in the grid-symmetric full-tiling ensemble

Read [S183](https://github.com/eliottcassidy2000/math/commit/6b4e23170f7a6de6fe439a9da410205e91b7aeaf), [script](https://github.com/eliottcassidy2000/math/blob/6b4e23170f7a6de6fe439a9da410205e91b7aeaf/04-computation/blue_black_degree_s183.py), [output](https://github.com/eliottcassidy2000/math/blob/6b4e23170f7a6de6fe439a9da410205e91b7aeaf/05-knowledge/results/blue_black_degree_s183.out). The source correctly separates complementing all nonbase arcs from individual arc reversal; its predicted weighted pair counts must not be equated with simple metagraph degrees. A full tiling is a tournament with fixed Hamilton order 0,...,n-1 and all adjacent arcs forward. GS means reversing involution tau(i)=n-1-i is an anti-automorphism. In forward-bit coordinates this is equality of the reflected nonbase arc bits. Set n=2m+epsilon.

There are m^2 independent GS bits for epsilon=1 and m(m-1) for epsilon=0. Indeed among binom(n-1,2) nonbase arcs the reflection has m or m-1 fixed points respectively. GS fraction is 2^(-m(m-1)) for odd and 2^(-(m-1)^2) for even n. The literal flip F complementing every free nonbase arc commutes with reflection and has no fixed tiling for n>=3. Thus the number of weighted blue flip pairs is half the GS count in either parity, including possible loops and multiplicities after mapping to classes. This fixes the source's inconsistent quadratic exponent and its division by only one factor in the simple-degree prediction.

## Symmetry witness: cyclic triangle modules under GS and the fixed path

Use the [S182 rare symmetry witness](https://github.com/eliottcassidy2000/each-problem/commit/2c609e7484d310ed669ee5c60a3b43c2b51b00c0): a cyclic triangle module is exactly a support of a 3-cycle automorphism, fixing all other vertices. Distinct cyclic modules cannot overlap. Under tau they are therefore either invariant or exchanged in disjoint pairs.

For odd n=2m+1 an invariant 3-set must be the middle vertex plus one reflected pair, at some distance d from the middle. Under the uniform tau-invariant tournament without a fixed Hamilton path, its probability of being a cyclic module is 2^(-n+2), by the [prior named involution computation](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/gauss-cycle-037-self-converse-deficit-clock-and-triangle-module-parity.md). Conditioning on all adjacent arcs forward does not change this probability except when d=2, which is impossible: one exterior vertex would lie between two members of the module, requiring opposite directions to it. For d>=3 each exterior vertex adjacent to the triple forces just one of the three external bits, the same number of independent conditions after module contraction; the reflected adjacency gives the same condition. For d=1 the two internal path edges are reflected and impose one cyclic orientation bit, also preserving probability. Thus the exact expected count for m>=2 is

    (m-1) 2^(-n+2).

For n=3 the only triple has probability 1/2. Since all invariant triples share the middle vertex, they cannot coexist, so this is also the exact probability of having an invariant cyclic module. At even n there are none.

## Exchanged cyclic-module pairs

Choose three of the m reflected pairs and one endpoint of each for S, with tau(S) its partner; modulo swapping S and its partner there are four tag assignments on the three pairs. Under the unrestricted fixed-tau experiment the probability of those two disjoint modules is 2^(-2n+5) for both parities. Indeed the first internal cycle costs 1/4, the reflected second is automatic; the cross 3x3 symmetric bit grid must be constant, costing 1/32; each remaining reflected pair costs 1/16, and the extra fixed vertex in odd order costs 1/4. These counts follow by independence over the named reflection orbits.

Now impose the Hamilton path. Let i<j<k be the chosen three positions in the left half (0..m-1), with tags A/B according as the position is part of S or its partner, first tag A without loss of generality. The right half has the reflected opposite tags. Contract each triangle to one node; adjacent path arcs impose directions on the reflected quotient edges, as well as at most one internal cycle sign on the two reflected triangles. Before requiring modules, the path has exactly m independent prescribed reflected arc bits. In the contracted chart a conflict is impossible and an independent condition costs one fair bit. Therefore a compatible chart with one redundant constraint has double the unrestricted probability, while one with no redundancy has the same probability.

The following complete classification is obtained by literally reading the path in left-half order. In odd order:
* If a gap j-i or k-j equals 2 and has equal endpoint tags, the intervening external vertex must see one module in both directions: impossible.
* If both gaps are 1 and the tags alternate A,B,A, opposite directions between the two modules are prescribed: impossible.
* The only redundant condition is three consecutive selected positions with all tags equal: two prescribed internal edges collapse to one cyclic bit.
All other constraints are distinct and consistent: an outside vertex has at most one adjacent position in any selected module unless the first failure occurs; independent outside-outside edges are unchanged; the middle fixed vertex's two adjacent constraints, when present, are reflections of one another.

In even order the same rules apply. Additionally if k=m-1, the central adjacent arc requires the last tag to point to its opposite. A previously prescribed opposite intermodule arrow conflicts. Among triples not already forbidden above, the three patterns AAB with second gap1, ABA with second gap1, ABB with first gap1 each add m-3 conflicts for m>=4. A redundant repeated intermodule arrow occurs exactly in the ABA pattern, k=m-1, first gap1 and second gap>=2: m-3 possibilities. This is besides the m-2 all-equal consecutive redundancies. No other new constraint can occur at the center because its endpoints are adjacent reflected vertices; if one is selected then both are.

For m>=4 the number of odd-order conflicts is
    4 binom(m-2,2) - (m-4) + (m-2)
    = 2(m-2)(m-3)+2.
Indeed choose either designated gap2 and one of two equal-tag patterns, subtract their overlap, then add the alternating contiguous triples. The odd-order redundancy count is m-2. Even order adds 3(m-3) conflicts and m-3 redundancies.

Consequently the exact expected number of exchanged module pairs in GS tilings is
    W_even(m) * 2^(-2n+5), with W_even=4 binom(m,3)-(m-2)(2m-5);
    W_odd(m) * 2^(-2n+5), with W_odd=W_even+2m-6,
for m>=4. The small m=3 weights are respectively 2 and 4, and m<3 has no pair. This is a first moment of marked modules, not a complete asymptotic theorem for all automorphisms in GS.

Finally no proper cyclic triangle module has the same support across a full flip F: there is a base-path edge from some member to an exterior vertex (or the reverse). At least one of the other two edges from that exterior vertex to the triple is nonbase, so F reverses it but leaves the base edge, destroying the uniform module condition. This precise lost mark is separate from possible automorphism-group behavior of the flip partners.

## Replay
Exhaustive GS tilings n=3..9:
```js
function gs(n){let refl=i=>n-1-i,orbit=[],seen=new Set;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let a=i*n+j,b=refl(j)*n+refl(i);if(seen.has(a))continue;seen.add(a);seen.add(b);orbit.push(a===b?[a]:[a,b])}let A=Array.from({length:n},()=>Array(n).fill(0)),inv=0,ex=0,m=Math.floor(n/2);for(let mask=0;mask<2**orbit.length;mask++){for(let i=0;i<n-1;i++){A[i][i+1]=1;A[i+1][i]=0}for(let k=0;k<orbit.length;k++)for(let e of orbit[k]){let i=Math.floor(e/n),j=e%n,b=mask>>k&1;A[i][j]=b;A[j][i]=1-b}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){if(A[i][j]!==A[j][k]||A[i][k]===A[i][j])continue;let S=[i,j,k],R=S.map(refl).sort((a,b)=>a-b),good=true;for(let z=0;z<n;z++)if(!S.includes(z)&&(A[z][i]!==A[z][j]||A[z][j]!==A[z][k])){good=false;break}if(!good)continue;if(S.join()===R.join())inv++;else{if(S.some(x=>R.includes(x)))throw Error("overlap");ex++;}}}return {n,tilings:2**orbit.length,inv,exPairs:ex/2}}
for(let n=3;n<=9;n++)console.log(gs(n));
```
Counts of (invariant modules, disjoint exchanged module pairs) are (1,0),(0,0),(2,0),(0,1),(32,4),(0,20),(1536,96). In particular n=7 weighted GS count 512 exactly, but triangle-module incidences distinguish its physical tiling coordinates; no class-pair count or Hamilton coverage follows. The source rotation can advance to S184 after this receipt.
