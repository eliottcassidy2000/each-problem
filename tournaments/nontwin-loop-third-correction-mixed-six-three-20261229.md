# The third self-loop correction is a mixed 6+3 orbit, not just an eight-cycle

Transfer 1228, [Opus S211](https://github.com/eliottcassidy2000/math/commit/2797bb893bf22e082f7b79d949c0fd6ac938b2d8), asks for the signed-orbit count of local self-loops. Here we extend [the first two unique modules](https://github.com/eliottcassidy2000/each-problem/commit/0169d21919d7f381662a2219f890c4c159af65b5) to the next asymptotic correction. Notation: L_n counts UNORDERED local self-loop flip orbits (identifying the two orientations of the marked flip), F_n=P_(n-1) counts their physical twin subfamily, P_j counts pointed j-tournaments. These are not the directed arc-orbit mass SL of S211.

**Theorem.** The sole eight-cycle nontwin witness family has exactly 4P_(n-7)=4F_(n-6) unordered loops. But it is not the leading third correction! Put N=binom(n,2). Then
```
L_n - F_n - F_(n-2) - F_(n-4) ~ 4 * 2^(N-7n+27)/(n-9)!.
```
The leading mixed sector consists of one six-cycle and one three-cycle of a realizing permutation. The two cycles carry genuinely different exterior incidence rows, so one cannot inflate just a single pointed module to capture the leading correction. This is an asymptotic statement (n→∞), not an exact uncolored count at n=9.

## Exact low-support signed certificates

A realizing permutation π with πT=T^e has exactly one even vertex cycle and the mark e must be one of its antipodal pairs, by the earlier one-defect parity twist criterion. Every 2-cycle witness is a genuine twin. For size eight, the only remaining possibility not covered by the earlier 4/6 modules is one eight-cycle. Fix (01234567), e={0,4}. There are four unordered edge orbits of lengths 8,8,8,4 and each has two compatible orientations (one specified defect), yielding 16 boards. For every one of these, NO proper module of the induced eight-board containing the marked edge exists. Canonicalizing the unordered marked pair (T,T^e) gives exactly four classes, each hit by four masks:
- 137328 / 137336; 4 masks
- 1186416 / 1186417; 4 masks
- 138352 / 203888; 4 masks
- 1186416 / 1194608; 4 masks
The canonical pair uses ordinary permutations of the eight labels and the smaller/larger edge mask, in lexicographic order. Outside vertices incident to a literal eight-cycle are fixed by π and see its entire support uniformly. The eight-module is unique, because intersection with any other candidate module containing e would be a prohibited proper submodule. This also excludes overlapping smaller 2/4/6 marked modules. Contract/inflate the unique marked module, obtaining the exact 4P_(n-7) family count.

For mixed support nine, the only new cycle type is (6,3); (4,5) has gcd1 cross orbit and hence the four-module already counted, and (2,7) is twin. Fix π=(012345)(678), and e={0,3}. There are seven edge orbits of lengths 6,6,3,6,6,6,3 (ordered by the first edge encountered), yielding 128 boards. Exact module classification:
- 64 boards contain a twin module on e.
- 16 nontwin boards have the proper six-module on 0,...,5.
- 48 boards have NO proper module containing the marked edge, not even of size eight.
For the 48 new patterns, canonicalize using the colored subgroup S6×S3 preserving the cycle supports, but allow interchange of the two endpoints T and T^e of the loop. Exactly four colored classes remain, each realized by twelve masks:
- 18407376530 / 18407409298; 12 masks
- 18407376276 / 18407376277; 12 masks
- 20849255892 / 20849255893; 12 masks
- 20849256146 / 20849288914; 12 masks
These codes represent each ordered pair by the lexicographic smaller/larger orientation masks, not by a floating hash. The six/three supports remain individually marked, so this is NOT the assertion of four different uncolored nine-site loops.

### Reproducible finite certificate

Use unsigned Number masks (up to 36 bits, hence exact; do not truncate to 32-bit bitwise masks except for subset tests). The following generates the compatible orbit orientations, tests every module containing e, and supplies the finite code input for both canonicalizations. Canonicalization runs all permutations within the indicated groups, compares the transformed unordered pair of masks exactly, and takes the lexicographic minimum.
```js
function bank(n,p,e){
 let es=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=es.length;es.push([i,j])}
 const E=idx[e[0]][e[1]],seen=new Set(),orbs=[];
 for(let k=0;k<es.length;k++)if(!seen.has(k)){
  let t=k,s=0,v=[];
  do{seen.add(t);v.push([t,s]);let [i,j]=es[t],a=p[i],b=p[j],u=idx[a][b];s^=(a>b?1:0)^(u===E?1:0);t=u}while(t!==k);
  if(s)throw Error("inconsistent");orbs.push(v)
 }
 let boards=[];function rec(i,b){if(i===orbs.length){boards.push(b);return}for(let t=0;t<2;t++){let z=b;for(let [j,s] of orbs[i])if(t^s)z+=2**j;rec(i+1,z)}}rec(0,0);
 const A=(x,i,j)=>(Math.floor(x/2**idx[i][j])%2)^(i>j?1:0);
 let newBoards=[],stats={};
 for(let x of boards){let min=n;
  for(let S=0;S<2**n-1;S++)if((S>>e[0]&1)&&(S>>e[1]&1)){
   let inn=Array.from({length:n},(_,i)=>i).filter(i=>S>>i&1);
   let rest=Array.from({length:n},(_,i)=>i).filter(i=>!(S>>i&1));
   if(rest.every(v=>inn.every(i=>A(x,i,v)===A(x,inn[0],v))))min=Math.min(min,inn.length)
  }
  stats[min]=(stats[min]??0)+1;if(min===n)newBoards.push(x)
 }
 return {n,es,idx,newBoards,stats};
}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
function codes(B,groups,e){
 const {es,idx,newBoards}=B;let P=[[]];
 for(let g of groups)P=P.flatMap(a=>perms(g).map(b=>a.concat(b)));
 let acts=P.map(p=>({f:idx[p.indexOf(e[0])][p.indexOf(e[1])],a:es.map(([i,j])=>[idx[p[i]][p[j]],p[i]>p[j]?1:0])}));
 let count=new Map();
 for(let x of newBoards){let best=[Infinity,Infinity];
  for(let {f,a} of acts){let y=0;for(let k=0;k<es.length;k++)if((Math.floor(x/2**a[k][0])%2)^a[k][1])y+=2**k;
   let z=Math.floor(y/2**f)%2?y-2**f:y+2**f;
   let u=Math.min(y,z),v=Math.max(y,z);if(u<best[0]||u===best[0]&&v<best[1])best=[u,v]
  }
  let k=best.join("|");count.set(k,(count.get(k)??0)+1);
 }
 return [...count]
}
let b8=bank(8,[1,2,3,4,5,6,7,0],[0,4]),b9=bank(9,[1,2,3,4,5,0,7,8,6],[0,3]);
console.log(b8.stats,codes(b8,[[0,1,2,3,4,5,6,7]],[0,4]));
console.log(b9.stats,codes(b9,[[0,1,2,3,4,5],[6,7,8]],[0,3]));
```

## Generic mixed decoration and multiplicity

Call the two supports U (six) and V (three), and choose any new inner pattern. Every outside site sees each of U,V uniformly, independently of the other group; no equality between the two rows is required. All arcs among the n−9 outsiders are free. Thus contracting the colored supports to distinguished U,V leaves a partial tournament on n−7 sites, with the one UV edge missing (the nine-site pattern already supplies these nine-by-two contacts). Number of independent exterior bits is
```
B_ext = 2(n-9)+binom(n-9,2) = N-7n+27.
```
Under permutations of the n−9 unmarked outside sites almost all such exterior charts are rigid (ordinary moving-edge comparison argument on the uniform outside tournament; two attached rows cannot create a new automorphism). Consequently the number of exterior orbits is asymptotic to 2^B_ext/(n−9)!, by the usual small-support Burnside bound for the uniform outside tournament.

We must prove that forgetting the colors does not identify many different inflated loops. Condition on any of the new internal patterns and draw the exterior bits uniformly. For any permutation h of support<=9 that does not preserve each designated group U,V and every outside vertex separately, choose a moved site z whose image belongs to a different group (outside vertices are singleton groups). For each untouched outside site y outside those groups and the support, the orientation from z to y and from h(z) to y are independent fair bits, independent across at least n−18 such y. Hence the probability of displacement<=1 is O(n·2^(-n+18)). Union over the polynomially many support<=9 permutations and both loop endpoints. With probability 1-o(1), every near-alignment of support<=9 stays inside U and V. In particular every realizing (6,3) permutation on the same marked flip must have these identical supports: the six-cycle exhausts U and the three-cycle exhausts V. The same argument works if an isomorphism interchanges T and T^e. Thus an isomorphism between two GOOD decorated loops transports the two colors (the source and target realizing permutations conjugate to one another on the same loop), preserving the exterior partial tournament and the colored internal code. No accidental identifications between the four codes remain. The bad fraction also contributes negligibly to the orbit count: the exterior automorphism correction is exponentially small by the preceding Burnside bound, or use the marked-witness upper bound below for the full bad bank.

Consequently the mixed family has (1+o(1))4·2^B_ext/(n−9)! uncolored unordered loop orbits. It is disjoint from the previous twin, four- and six-module families because restricting any such marked module to the nine-site induced support would give a proper module containing e, contrary to the certificate. The same excludes the eight-module family. The exact eight-family count is asymptotic to 4·2^binom(n−7,2)/(n−8)! = 2^(N−7n+30)/(n−8)!, which is lower order by a factor O(1/n) than the mixed count. No subleading terms are being combined in the main asymptotic.

## Tail and multiplicity control

The only new support-ten possibility that is not twin is (4,3,3), and its four-cycle sees both three-cycles uniformly by gcd(4,3)=1; hence it is already a marked four-module. For all remaining witness types of support k>=11 with one even cycle >=4 and other cycles odd >=3, k-c>=8 for 11<=k<=23 (where c counts nontrivial cycles), and k-c>=2k/3 always. Their orbit loss is at least (k-c)(n-k), and because no two-cycle occurs, also at least k(2n-k-1)/4. These inequalities show that their entire marked-witness sum divided by n! is o(2^(N−7n+27)/(n−9)!): for fixed 11<=k<=23 the loss beats 7n by a linear margin, for 24<=k<=n/2 use loss>=kn/3 with kn/3−7n>=kn/24, and for k>n/2 use quadratic loss. The polynomial count of possible marks and the <=n^k permutations do not affect these comparisons.

For the bad mixed decorations, count witness triples (T,e,π), π of type (6,3, fixed...). For each π there are 3 possible antipodal e and 48 inner assignments, so the total divided by n! is (3·48/18)·2^B_ext/(n−9)!=8·2^B_ext/(n−9)!. The conditional exponentially small bad fraction therefore contributes o(2^B_ext/(n−9)!) to the normalized witness count. As in the earlier one-defect witness identity, this upper-bounds the residual unordered loop count when all witnesses of a remaining loop are exceptional: every marked loop has its full coset of ordinary isomorphisms between T and T^e and contributes at least one after normalization. For any loop with a good mixed decoration it is already in the good-family count. The nontwin loop families from supports <=7 were accounted for previously. Summing the tail and the smaller pure-eight contribution proves the stated leading third correction. No exact next smaller correction from exceptional mixed decorations is asserted.

## Three archive lenses
- [Mac-mini S46, dilated deep-well correction](https://github.com/eliottcassidy2000/math/commit/0184c1b687c31f15b1e1a687b1f79826aab9319f) is another case where a seemingly negligible enlarged family changes a leading target. Here the mixed (6,3) stratum dominates the single eight-cycle despite having one more moved vertex.
- [Opus S15, glued chessboard audit](https://github.com/eliottcassidy2000/math/commit/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427) distinguishes a literal gluing certificate from an asserted geometric mechanism. The module tests here forbid silently treating the mixed support as one block.
- [Oracle S537o, speed-dipole component accounting](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010) retains active/inert incidence factors. Here the two moved cycle supports carry separate free exterior rows, accounting for the larger factorial prefactor.
- [Shannon's converse Burnside first correction](https://github.com/eliottcassidy2000/each-problem/commit/c3fdd20e0ac56f365da00b85f8d46a6c5783d3fc) independently isolates the six-cycle correction to a DIFFERENT statistic (SC class counts). Ours counts one-defect realizing permutations, whose six-plus-three mixed orbit changes the next loop correction.

No equality with actual GS line counts or an unrestricted conjecture proof is claimed.
