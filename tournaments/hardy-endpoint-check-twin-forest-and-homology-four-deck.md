# Endpoint checks collapse to twin forests; the four-deck nevertheless misses integral H1

Hardy transfer 590, [archive S72](https://github.com/eliottcassidy2000/math/commit/a1e8d50acdbbc6112222e1c3e395704ef2ba6191). Source files distinguished: circulant_codes_extended.py actually adds vertex endpoint equalities, not a boundary-chain projection; beta1_discriminant_S72.py and beta1_last_violation_S72.py compute transitive flag triangle boundaries and misname every nontransitive four-card as strongly connected. Its example masks 144 and 145 really do split in H1. We give exact repairs of both lanes.

## 1. The full endpoint equality code

For each literal directed 2-path i→j→k in a tournament, the source app appends the check x_i+x_k=0 over F2. These are NOT the projection of ∂2 on vertices through ∂1 (that projection is always zero on Ω2). Let E be the undirected graph of pairs that admit such a path in either direction. Missing pairs are exactly the homogeneous pairs (twins): u,v have identical orientation to each outside vertex. Indeed, any outsider seeing them differently produces a 2-path between them, and any 2-path between them witnesses non-twin behavior.

The missing graph F is always a disjoint union of paths. Orient its edges by the tournament. A vertex cannot have two outgoing twin edges: if u→v,u→w are both twin edges, the first forces v→w and the second w→v. The incoming case is dual. Along an oriented twin path all chords point forward, by repeated twin equality, so no directed cycle is possible. With at most one incoming and one outgoing twin edge every undirected cycle would be directed. Each path component is therefore a transitive homogeneous block, including isolated vertices. Conversely consecutive vertices in a transitive homogeneous block are twins. Collapsing these maximal paths to points leaves a twin-free quotient: a twin arc A→B between quotient blocks would make last(A) and first(B) twins in the original board. This provides a canonical decomposition.

For n>=4 the complement E is connected. If it had a bipartition into nonempty separated shores, F would contain every cross-edge, either a K2,2 cycle or a vertex of degree at least 3. Both impossible. Thus over F2 all endpoint checks force x constant; their rank is n−1. The true incidence matrix of the undirected E has the same rank over every field with signed endpoint differences. Augmenting adjacency A by the archived endpoint checks leaves exactly the repetition code when all original outdegrees are even, and zero otherwise. At n=3 the transitive orientation instead has only one endpoint edge (extremes), whereas C3 has all three. At n=2 there are no such checks. No Betti-number assumption is needed.

Even just endpoint readout without A is thus a complete observer of the transitive twin-block partition, not of the quotient orientation. A specific forest of t path components and c non-singleton components is realized by exactly 2^c b_t tournaments, where b_t counts labelled twin-free tournaments on t vertices. Choose the orientation of each nontrivial path and any twin-free quotient. Such a forest is possible iff t≠2: t=1 is transitive, odd t>=3 admits a regular tournament (twin degrees differ by one), and even t>=4 admits a source adjoined to a regular odd tournament, which is twin-free.

## 2. Exact missing-check distribution

For N=n(n−1)/2, let T be uniform among the 2^N labelled tournaments. Let k be its number of missing endpoint checks, so t=n−k is its number of twin components. For n>=1,

    #{T : k(T)=k} = (n!/t!) binom(n−1,t−1) b_t .
    
Reason: take a labelled twin-free quotient on t points, positive block lengths summing to n (binom(n−1,t−1) choices), and a permutation of all n labels split into the ordered block lists; then divide by t!, the arbitrary labelling of quotient points. The decomposition is unique. Consequently the formal exponential generating functions satisfy T(x)=B(x/(1−x)), B(x)=T(x/(1+x)), with T(x)=sum 2^(n(n−1)/2)x^n/n!, B(x)=sum b_n x^n/n!. In particular b_0..b_8=1,1,0,2,16,344,14528,1172816,180364032. Missing n−2 checks is impossible (two quotient blocks merge). The only n−1 case is the transitive family.

Equivalent factorial-moment polynomial:
    
    sum_T (1+z)^k(T)
      = n! sum_(t=1)^n [2^binom(t,2)/t!] binom(n−1,t−1) z^(n−t).
    
Prescribe a set of twin edges rather than the exact forest. A prescribed forest of paths may be oriented in two ways per nontrivial component, with unconstrained quotient. Every path component of size s has combined labelled undirected-path count times orientation count s! (also 1 for s=1). The ordinary component EGF is therefore x/(1−zx), and choosing t components gives the displayed coefficient. In particular E[k]=binom(n,2)2^(−(n−2)). Thus generic large boards do not have ANY missing endpoint constraints, despite the very special modular structure of the exceptional forests.

## 3. Paley code dimensions and the augmentation firewall

For a doubly regular tournament of order 4m−1, A+A^T=J−I and AA^T=mI+(m−1)J, with A1=(2m−1)1. In characteristic two the odd order splits constants and the sum-zero subspace W. If m is odd, AA^T=I and A is invertible. If m even, A+A^T=I and AA^T=0 on W, so A is idempotent there and A^T is its complementary idempotent; equal ranks follow from transpose on the nondegenerate W. Thus dim ker A=(p−1)/2 for Paley primes p=7 mod8 and zero for p=3 mod8. In particular the S72 actual P7 kernel [7,3,4] and P23 [23,11,8] are the even-like versions; they are not the dimensions of the usual odd-like Hamming and Golay codes. The endpoint augmentation above leaves ZERO for every such p>=7, since the row sum is odd. No improvement at fixed positive information rate follows.

For p=1 mod4 the source's quadratic-residue adjacency is the undirected Paley graph, not a tournament. Put μ=(p−1)/4; its standard strongly regular count identity is A²=μI + (μ−1−μ)A + μJ, reducing mod2 to A²=μI+A+μJ. Constants lie in the kernel. On W, when μ even, A²=A and multiplication by a nonresidue conjugates A to I+A, so the two ranks are equal; when μ odd, A²+A=I, invertible. Thus the actual source adjacency kernel dimensions by p mod8 = 1,3,5,7 are respectively (p+1)/2,0,1,(p−1)/2. These are adjacency kernel statements rather than homology. For regular Paley tournaments the endpoint graph is complete (no twins), emphasizing the collapse. For the Tanner graph with A as check matrix, distinct rows meet in m−1 columns; p=3 gives disjoint singleton rows, p=7 the Fano incidence girth is six, and every p>=11 (p=3 mod4) has a four-cycle. The p=7 girth-six claim follows because row intersections of size one preclude 4-cycles and any three nonconcurrent Fano lines yield a 6-cycle.

## 4. Integral H1 survives the flag-to-path comparison

Let C2^flag have the transitive directed triangles as basis, inside Ω2 of the path complex (regular or distinct-vertex convention). Both complexes have the same vertices and arcs. For a forbidden shortcut i←k, the 2-paths i→j→k form a row; the kernel of its forbidden-face sum is generated by differences of two such paths. All other 2-paths are the transitive triangles. If j→j', the boundary of the difference (i,j,k)−(i,j',k) is precisely the boundary of (i,j,j')−(j,j',k), two transitive flag triangles. Thus im ∂2 is identical over Z and every field: H1 of the flag complex maps isomorphically to path H1. Indeed (i,j,j',k) belongs to Ω3 and its boundary is the difference of the two displayed two-chains, so the extra diamond generators may be cancelled in degrees 2 and 3. This alone is not a higher-degree homotopy equivalence.

For explicit integral H1 use the grounded cyclic-triple presentation (credit Kaczynski/Ramanujan's prior grounded presentation). The full simplex edge cycle space is generated by triangle boundaries, with tetrahedron relations. Kill transitive triangle boundaries. Every 4-tournament has zero, one, or two cyclic triangles. A unique cyclic triangle in a 4-set is grounded by a common source/sink; two share an edge and their oriented triangle generators become equal under the tetrahedral relation, since its edge coefficients cancel. Hence H1 is freely generated by components of the cyclic-triangle edge-overlap graph containing no grounded triangle.

S72 masks 144 and 145 (bit=1 points i→j for i<j) have adjacency row masks

    A = (32,17,3,7,13,30), B = (34,16,3,7,13,30).

A cyclic triples: 015,025,035,045 (one shared-05 component, no ground); 124,134 (separate grounded component, outside vertices 0 and 5). H1(A)=Z. B cyclic triples: 014,025,035,045,124,134. One connected edge-overlap component, grounded (025 has outside common sink/source 1); H1(B)=0. Both strongly connected. The ordinary 3- and 4-decks match exactly; canonical masks lexicographically minimized over all labellings, 4-card counts [(0,4),(2,2),(4,7),(5,2)]. Five-card deck differs: [(4,1),(8,2),(9,1),(40,2)] vs [(4,1),(8,2),(9,1),(41,2)]. So the archive's inference beyond ALL subgraph counts was unjustified and its nominal sc4 count actually counts all nontransitive cards, not just strong cards.

New all-order extension: vertex 2 in both boards has identical ROOTED k-card deck for every k<=4 (also vertex 3). Replace vertex 2 by a transitive module of size b>=1. For any r<=4, cards selecting l>=1 vertices from that module depend just on the rooted (r−l+1)-card on the base, each weighted by binom(b,l); cards avoiding it match by subtracting the rooted cards from the full card deck. Thus every order b+5>=6 has a pair of strongly connected tournaments with identical complete ordinary 4-decks and different integral H1. The flag complex of any transitive blowup retracts up to homotopy to the base by choosing one point per fiber: projection and inclusion are simplicial, and their composite is contiguous to identity because union of a transitive face with the chosen representatives is transitive. Apply the H1 comparison above. Moreover the canonical 5-card type 40 is in excess by b+1 in the first board and type 41 by b+1 in the second: cards with >=2 expanded vertices match by the rooted <=4-decks, while the cards containing zero or one root in the base contribute respectively the difference at 40/41 once or once per representative. Thus the first splitting deck remains exactly five, no matter how much one fiber grows. This is a concrete failure of the local classifier at unbounded order.

## Replay and provenance

Exhaustive labelled n=2..6: 33,866 boards and 502,170 unordered-pair tests, comparing literal 2-path endpoint presence with exterior-neighborhood equality; 33,856 rank comparisons of endpoint and augmented matrices at n>=4. GF2 Gaussian elimination on every prime p<=127 agrees with the four Paley dimension formulas. The missing-check histogram by n=6 is {0:14528,1:10320,2:4800,3:2400,5:720}, agreeing with the closed form. For the six-site witnesses, independently canonicalized every 3-,4-,5-card under all permutations, and all rooted cards <=4 with the root fixed; matching rooted pairs exactly (2,2),(3,3). Grounded relation and blowup proofs are integral, not numerical.

Compact endpoint replay:
```js
function rank(rows,n){rows=rows.slice();let r=0;for(let i=0;i<n;i++){let j=rows.findIndex((x,k)=>k>=r&&((x>>BigInt(i))&1n));if(j<0)continue;[rows[r],rows[j]]=[rows[j],rows[r]];for(let k=r+1;k<rows.length;k++)if((rows[k]>>BigInt(i))&1n)rows[k]^=rows[r];r++}return r}
let tests=0;
for(let n=2;n<=6;n++)for(let mask=0;mask<(1<<(n*(n-1)/2));mask++){
 let A=Array(n).fill(0n),j=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++,j++){let [u,v]=((mask>>j)&1)?[a,b]:[b,a];A[u]|=1n<<BigInt(v)}
 let C=[],tw=Array(n).fill(0);
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  let have=false;for(let k=0;k<n;k++)if(((A[a]>>BigInt(k)&1n)&&(A[k]>>BigInt(b)&1n))||((A[b]>>BigInt(k)&1n)&&(A[k]>>BigInt(a)&1n)))have=true;
  let f=~((1n<<BigInt(a))|(1n<<BigInt(b))),t=(A[a]&f)===(A[b]&f);
  if(have===t)throw Error("twin");if(t){tw[a]++;tw[b]++}else C.push((1n<<BigInt(a))|(1n<<BigInt(b)));tests++;
 }
 if(tw.some(x=>x>2))throw Error("degree");
 if(n>=4){if(rank(C,n)!==n-1)throw Error("rank");let odd=A.some(x=>{let c=0;for(;x;x&=x-1n)c^=1;return c});if(rank([...A,...C],n)!==n-1+(odd?1:0))throw Error("aug")}
}
if(tests!==502170)throw Error(tests)
```

Four-deck replay:
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
function deck(A,k,r=-1,omit=false){
 let M=new Map();for(let s=0;s<64;s++){
  if(r>=0&&(!!(s>>r&1)===omit))continue;
  let vs=[...Array(6).keys()].filter(x=>s>>x&1);if(vs.length!==k)continue;
  let P=r>=0&&!omit?perms(vs.filter(v=>v!==r)).map(p=>[r,...p]):perms(vs);
  let c=Math.min(...P.map(p=>{let x=0,j=0;for(let a=0;a<k;a++)for(let b=a+1;b<k;b++,j++)if(A[p[a]]>>p[b]&1)x|=1<<j;return x}));
  M.set(c,(M.get(c)??0)+1);
 }
 return JSON.stringify([...M].sort((a,b)=>a[0]-b[0]));
}
let A=[32,17,3,7,13,30],B=[34,16,3,7,13,30];
for(let k=1;k<=4;k++){if(deck(A,k)!==deck(B,k)||deck(A,k,2)!==deck(B,k,2))throw Error(k)}
console.log(deck(A,5),deck(B,5));
```

Three archive links:
* [Topological cubic and doubled twins](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/nim39_fraction_dynamics_20261210/TOURNAMENT-TOPOLOGY.md) separates twin-marked fibers from their elliptic scalar and notes regularity rules out twins. The endpoint graph now reads exactly every such maximal transitive block.
* [Tournament simplex blowup Betti series](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-crypto212-tournament-simplex-blowup-betti.md) gives the simplex-projection homotopy in flag convention; the new low-degree bridge licenses the H1 conclusion for path convention.
* [Cayley chi7 quotient](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md) distinguishes the skew cyclic chart from its even projection. Here the check dimension likewise depends on which actual incidence is projected.

No assertion about H2/H3 flag equivalence, unrestricted Chan–Pak, or code performance on an external data set. The source classifier's regression includes H_ratio and log_H features, so an R² of 1 is target leakage, not a new H prediction theorem.
