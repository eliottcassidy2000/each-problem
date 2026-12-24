# November13 kind-pasteur S27 extension (Hadamard pass 222): all-size 3-adic chart recognition by fourteen forbidden six-vertex classes

**Theorem.** Let G be the grammar from singletons by ordinal joins and cyclic ternary joins C3, and C its vertex-switching closure (the determinant chart class over Q_3 in Session312). For ANY chosen vertex v in a tournament T, switch the vertices beating v so that v becomes a source, and delete v. Then T∈C **iff** this single normalized residual lies in G. In particular T∈C iff it has none of EXACTLY fourteen unmarked induced six-vertex tournaments listed below. All smaller tournaments lie in C. The fourteen obstructions form just TWO switching-isomorphism classes. This is a finite, all-size recognition theorem, not an extension of the path-count spectrum's numerical cutoff.

Further, exact labelled chart counts and exact rooted-unlabelled chart counts have universal generating functions, with an explicit coefficient inverse. No claim that these counts imply infinite prime-spectrum exclusion is made.

Sources: [November13 S27 chart spectrum](https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff), [Session312 chart representation](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md). The archive used checking all switches of grammar classes and an individual six-vertex obstruction. This theorem eliminates that redundant search for recognition.

## 1. Anchor normalization is an exact section, not just a convenient choice

For a chart tournament choose representatives v_i∈Q_3² on distinct projective lines, arcs given by the leading ternary-unit sign χ(det(v_i,v_j)). Fix v. An SL2(Q_3) coordinate change sends its representative to (0,1): choose a first basis vector with determinant1 against it and invert the basis matrix. All other projective points now have nonzero first coordinate, so write v_i=s_i(1,x_i). Then det(v,v_i)=−s_i. Switching i precisely when i beats v makes all these root arcs positive, i.e. the new s_i have common sign χ(s_i)=−1. Their products have sign +1. Thus the normalized residual directions are exactly χ(x_j−x_i).

The latter form a tournament in G by splitting at the first differing 3-adic digits, using ordinal joins for two occupied residue classes and cyclic C3 joins for three, then recursing inside each. This is the literal digit mechanism inherited from Session312. Conversely take a G residual, attach a source by ordinal join (still in G), then undo the switches. Therefore one fixed anchor normalization decides the entire membership predicate; every anchor works, not just an existentially chosen anchor. Equivalently a chart class is uniquely described as a chosen anchor plus an un-switched G tournament on the other vertices and an arbitrary binary switch vector there.

## 2. From prime-five obstructions to six-vertex obstructions

Use the [Schmerl–Trotter indecomposable tournament theorem (1993), original paper](https://trotter.math.gatech.edu/papers/83.pdf), which gives a prime subtournament of order one or two smaller for prime tournaments of order at least six. A prime tournament means it has no nontrivial proper homogeneous module. There is no prime tournament of order4 (finite check, also follows by examining the four isomorphism types). Induction therefore shows every prime tournament of order≥5 contains an induced prime-five.

Consequently G is exactly the tournaments with no induced prime-five. Indeed its generating substitutions preserve prime-five exclusion: a prime induced subtournament using more than one child module can take at most one vertex per child if it meets more than one; the quotient has only two or three vertices. Conversely recursively split any nonprime tournament by a nontrivial proper module, using the module and quotient (both induced on fewer vertices) and substitution closure of G. A prime remaining tournament has order≤3 and is in G. Substitution closure follows simply by replacing the corresponding leaf in a grammar expression.

Now if T is not chartable, normalize at ANY v and find a prime-five P in its residual. The induced tournament on those five and v is a switch of source→P, since normalization restricts to the same switch there. Conversely every such six-vertex tournament is nonchartable by its chosen normalization, and chartability is hereditary. Every tournament on ≤5 is chartable by anchor normalization and the absence of prime-five in residual orders≤4. Thus these are exactly the minimal forbidden induced tournaments.

The classification is all-order despite using a finite atlas. One can recognize membership naively in O(n^5) tests of constant-size normalized subtournaments, and return a literal six-vertex certificate on failure; no 2^(n−1) switch enumeration. Modular decomposition is an optional faster implementation.

## 3. The exact fourteen forbidden classes

Enumerate all 1024 labelled tournaments at order5, testing all nontrivial proper subsets for being a homogeneous module. Exactly 264 labelled prime-five objects, three isomorphism classes. Use canonical integer bit code: scan pairs (i,j), i<j, in lex order, little endian; bit1 means i→j; minimize code over all label permutations.

Their canonical five codes are 10,41,76. For each, form a new source followed by the five (source label0), switch each of the 32 subsets of non-anchor vertices, canonicalize order6. The following table is exact:
```json
[
  {
    "id": 10,
    "rep": [
      20,
      1,
      2,
      7,
      14
    ],
    "switchClasses": [
      10,
      21,
      81,
      140,
      147,
      148,
      313,
      314
    ],
    "rootset": [
      10,
      76
    ],
    "count": 8
  },
  {
    "id": 41,
    "rep": [
      18,
      8,
      3,
      5,
      14
    ],
    "switchClasses": [
      73,
      83,
      146,
      149,
      179,
      1332
    ],
    "rootset": [
      41
    ],
    "count": 6
  },
  {
    "id": 76,
    "rep": [
      24,
      17,
      3,
      6,
      12
    ],
    "switchClasses": [
      10,
      21,
      81,
      140,
      147,
      148,
      313,
      314
    ],
    "rootset": [
      10,
      76
    ],
    "count": 8
  }
]
```
Prime-five codes 10 and76 produce the same eight unmarked six-vertex obstructions; code41 produces six different ones. Hence exactly14, arranged in two switch-isomorphism classes. All 32,768 labelled six-vertex tournaments were independently inspected by anchor normalization; 8448 are nonchartable, agreeing with 32 times the 264 labelled prime-five objects. The remaining 24,320 are chartable.

Reproduction:
```js
function perms(n){let out=[];function rec(a,mask){if(a.length===n){out.push(a.slice());return}for(let j=0;j<n;j++)if(!(mask>>j&1)){a.push(j);rec(a,mask|1<<j);a.pop()}}rec([],0);return out}
function rows(n,x){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(x>>k++&1)A[i]|=1<<j;else A[j]|=1<<i;return A}
function prime(A){let n=A.length,all=(1<<n)-1;for(let S=1;S<all;S++){if((S&(S-1))===0)continue;let mod=true;for(let i=0;i<n;i++)if(!(S>>i&1)&&((A[i]&S)!==0&&(A[i]&S)!==S)){mod=false;break}if(mod)return false}return true}
function canon(A,P){let min=Infinity;for(let p of P){let z=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(A[p[i]]>>p[j]&1)z|=1<<k++;else k++;min=Math.min(min,z)}return min}
function sw(A,S){let n=A.length,all=(1<<n)-1;return A.map((x,i)=>x^((S>>i&1)?(all^S):S))}
function sourceNorm(A,v){let S=0;for(let i=0;i<A.length;i++)if(A[i]>>v&1)S|=1<<i;return sw(A,S)}
function del(A,v){let mask=(1<<v)-1;return A.filter((_,i)=>i!==v).map(a=>(a&mask)|((a>>(v+1))<<v))}
let P5=perms(5),P6=perms(6),primeClasses=new Map,primeLab=0;for(let i=0;i<1024;i++){let a=rows(5,i);if(prime(a)){primeLab++;primeClasses.set(canon(a,P5),a)}}
let forbiddenC=new Map,orbits=[];
for(let [id,rep] of primeClasses){let A=[62,...rows(5,id).map(a=>a<<1)],cs=new Set,rootset=new Set;
 for(let S=0;S<32;S++){let T=sw(A,S<<1);cs.add(canon(T,P6))}
 for(let v=0;v<6;v++){let b=del(sourceNorm(A,v),v);if(!prime(b))throw Error("normalization");rootset.add(canon(b,P5))}
 for(let c of cs)forbiddenC.set(c,1);
 orbits.push({id,rep:rows(5,id),switchClasses:[...cs].sort((a,b)=>a-b),rootset:[...rootset].sort((a,b)=>a-b),count:cs.size})
}
let n6bad=0,allbad=new Set;for(let i=0;i<32768;i++){let A=rows(6,i);if(prime(del(sourceNorm(A,0),0)))n6bad++}return{primeLab,orbits,forbidden:forbiddenC.size,n6bad}
```
This explicit finite atlas plus the cited structural theorem gives the classification at all n; finite computation is not extrapolated.

## 4. Exact labelled census as a single Lagrange inverse

Let G(z) be the exponential generating function for nonempty labelled grammar tournaments. The unique strong component sequence is an ordered list of singleton components or components whose prime quotient is C3 with three nonempty G children. The latter contributes G(z)^3/3 because an ordered triple of labelled disjoint child sets has three cyclic presentations. Consequently

    S=z+G³/3,   G=S/(1−S),   z=G/(1+G)−G³/3.
    G=z φ(G),   φ(t)=(1+t)/(1−t²(1+t)/3).

At fixed anchor, each labelled residual grammar object and each of the 2^(n−1) switch choices gives a distinct labelled chart tournament. The chart count for n≥2 is therefore

    C_lab(n)=2^(n−1)(n−1)! [z^(n−1)] G(z)
            =2^(n−1)(n−2)! [t^(n−2)] φ(t)^(n−1),

by Lagrange inversion. At n=1, C_lab=1. If C(z) is the chart EGF including no empty object, C'(z)=1+G(2z). This is an exact formula with no full switch enumeration or canonical deduplication.

For example n6 uses all 1024 labelled five tournaments minus 264 prime ones, times32, agreeing with the independent count24,320. The radius of the nonnegative implicit grammar inverse is at τ>0 satisfying τ(1+τ)=1 and ρ=τ/(1+τ)−τ³/3=(13−5√5)/6; even a simple Cauchy coefficient bound from φ(t)^m at τ gives C_lab(n)≤2^(n−1)(n−2)! τ ρ^(−(n−1)). Thus the chart class is a vanishing fraction of all labelled tournaments. This is NOT a counting proof that its Hamiltonian *prime* spectrum has density less than one, because many graphs may share counts and rare chart types may still cover many values.

## 5. Exact rooted-unlabelled chart series

Use ordinary series G_q(z) for q-coloured grammar tournaments up to colour-preserving isomorphism. The SCC construction has

    S_q=qz + [G_q(z)^3+2G_q(z³)]/3,
    G_q=S_q/(1−S_q).

The C3 part is the cycle-index count of necklaces of length3, not an S3 quotient (reflection is not a cyclic-tournament automorphism). A rooted chart tournament normalizes uniquely to source plus G with a binary sign color at each nonroot vertex, recording which vertices beat the anchor in the original. Rooted isomorphisms preserve exactly this normalization and color, and conversely every such colored grammar tournament gives a rooted chart class. Therefore its rooted-unlabelled ordinary series is z(1+G_2(z)). First counts:
```json
{
  "uncolored": [
    "0",
    "1",
    "1",
    "2",
    "4",
    "9",
    "24",
    "65",
    "182",
    "528",
    "1558",
    "4674",
    "14225",
    "43769",
    "135960",
    "425817"
  ],
  "rootedChart": [
    "1",
    "2",
    "4",
    "12",
    "48",
    "224",
    "1128",
    "5920",
    "32128",
    "179016",
    "1017760",
    "5879936",
    "34421024",
    "203731200",
    "1217157632"
  ]
}
```
The uncolored sequence reproduces S27's 1,1,2,4,9,24,...; the rooted chart counts for n1..10 are 1,2,4,12,48,224,1128,5920,32128,179016. This is not the ordinary unrooted census and one must not divide it by n without automorphism information.

## 6. Three fresh archive roots and peer bridge
- [opus:2026-03-21:S137](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233): filtration viewpoint and phase boundary at size6: here size6 is a literal finite forbidden-subtournament theorem, with all smaller tournaments chartable, not a numerical algebra-phase identity.
- [kind-pasteur:2026-07-01:S14](https://github.com/eliottcassidy2000/math/commit/1b3abba1f6d99c4b087f365fc4fabf7a133bb81e): H reconstruction degeneracy at6: changing to a named anchor produces a complete section for this specific chartability property even when H cannot reconstruct a board.
- [death-star:2026-07-17:S56](https://github.com/eliottcassidy2000/math/commit/b8015d5f460186e9aea839cd3d1131986e2c7bc6): bounded-denominator tight-locus proof: a finite certificate is exact once the all-order structural reduction is established; the fourteen six-vertex classes play that role here.
Euler's two Fano systems in Paley7 emphasize different overlaps inside one order. The new forbidden chart atlas similarly distinguishes two switching-isomorphism orbits whose ordinary forbidden class counts are eight and six. Neither comparison by itself implies a Hamiltonian-count density theorem.

No Chan–Pak or Mersenne-prime exclusion theorem asserted. This is a complete all-order chart **membership** and rooted enumeration theorem, a more efficient platform for the remaining physical target analysis.
