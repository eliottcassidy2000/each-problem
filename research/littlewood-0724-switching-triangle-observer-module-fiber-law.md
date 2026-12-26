# Transfer 724 — exact lossless and lossy parts of the named triangle observer

Source [S116m12](https://github.com/eliottcassidy2000/math/commit/1f554ef118bd153b06f051c221bff33c9bebeda4) distinguishes genuinely invertible Cayley coordinates from projection/OCF loss. Curvature does not universally govern injectivity, and preserving H in one direction is not a bijection. Here is an exact finite result locating the kernel of a physical tournament observer: within a known switching class, *the cyclic triples through a single root recover all named cyclic triples*, and the remaining ambiguity has an exact modular count and a direct decoder.

## 1. Cut switches and the rooted observer

Let S be a labelled n-vertex tournament with marked root r. Switch across a subset X (reverse exactly arcs with one endpoint in X); X and its complement give the same switch. This is the usual skew sign conjugation DSD, not the Hamilton complement move. The class has 2^(n−1) boards. Normalize the root to be a source by a unique switch, and write U for the remaining N=n−1 vertex tournament. Every board in the class corresponds uniquely to a subset X⊆V(U) switched from the normalized parent.

For a named edge i→j of U the triple {r,i,j} is cyclic in the switched board iff i∈X, j∉X. Thus the root's entire cyclic-triple record is precisely the oriented outgoing-cut edge set δ⁺_U(X). No graph-side information is assumed hidden: U is known.

More generally a switch across A|B preserves all named cyclic triples of a tournament iff all arcs of that cut point the same way. A mixed triple has exactly two crossing arcs; its cyclic status toggles precisely if the outside vertex has mixed contacts with the two inside vertices. Preserving every mixed triple demands that each vertex see the other shore uniformly. Since the two shores are nonempty, this forces the entire cut uniformly directed. Such cuts are exactly the boundaries between the ordered strongly connected components (SCCs).

Now suppose X,Y have the same rooted record. If both X\Y and Y\X are nonempty, their connecting arc lies in exactly one outgoing-cut record, impossible. So X,Y are nested. Put Y⊂X, A=X\Y, C=Y, D=V(U)\X. Equality of outgoing records forces A→C and D→A in U. In the switched board X, all vertices of A beat every vertex outside A (including r). The switch from X to Y therefore simply rotates a prefix of the SCC sequence to the end, preserving all other named cyclic triples. Conversely an equality of the full triangle record gives equality of the rooted record. This proves the promised equivalence.

Consequently the fiber of ANY cyclic-triple record inside the switching class consists exactly of the cyclic rotations of the board's ordered SCC list. A board with k SCCs has fiber size k: cut after any of the k components (including the trivial rotation), keeping their internal arcs fixed, and these choices are distinct. In particular a strong tournament is uniquely reconstructed from its triangle record within its given switching class.

## 2. Linear-time-in-the-arc-count decoder for a proposed root record

Given an arbitrary binary mark for each directed edge i→j of U, a marked edge forces i∈X,j∉X. An unmarked edge imposes the implication i∈X⇒j∈X. Let G be the directed graph of unmarked edges. Let P be the forward reachability closure of all forced-in vertices in G, and Q the backward reachability closure of all forced-out vertices. The record is feasible iff P∩Q is empty: necessity is the implication rule, and X=P itself then satisfies every condition.

If feasible, on the free vertices W=V(U)\(P∪Q) every arc is unmarked, so G[W] is a tournament. Its SCCs are linearly ordered. All solutions are precisely

    X = P ∪ a suffix of the SCC list of G[W].

There are one plus the number of these free SCCs solutions, including the empty suffix. Any such suffix satisfies the inside implications; no unmarked arc can run from P to a free vertex (by forward closure) or from a free vertex to Q (by backward closure). With no free vertices the fiber is a singleton. Computing reachability and SCCs takes O(n²) in the dense representation, and produces both the canonical minimum switch P and the exact fiber length. To recover the actual member, supply its suffix index, at most ceil(log₂ n) extra bits. This is a precise lossless completion of the rooted observer, not a universal ±1 residue.

## 3. Exact stock via strongly connected modules

An ordinary module of U is a nonempty set A whose every outside vertex sees all of A with the same arc direction. Let m(U) count all nonempty modules (singletons and the whole tournament included) and c(U) count those inducing a strongly connected tournament (singletons included).

Each unordered pair of distinct switches in the same rooted fiber corresponds uniquely to an ordinary module. Indeed orient the pair as Y⊂X; A=X\Y is a nonempty module and the forced external contacts give

    X=A∪N⁺_U(A),     Y=N⁺_U(A).

Conversely every module yields precisely this colliding pair. The two formulae are within the actual labelled switching class, not up to relabeling. Thus if the fibers have sizes k_i,

    Σ_i binom(k_i,2) = m(U).

A switch X is not the minimum of its fiber iff it has a smaller partner Y, equivalently X=A∪N⁺(A) for some nonempty module A. The **distinct** such sets correspond bijectively to strongly connected modules: take the first SCC B of A; it is also a module in U, and B∪N⁺(B)=A∪N⁺(A). Conversely if B is strongly connected and a module, it is the unique first SCC of U[B∪N⁺(B)], so two different strong modules cannot give the same set. This proves

    Σ_i (k_i−1) = c(U),
    # distinct rooted records = # distinct full cyclic-triple records
                              = 2^N−c(U).

The right-hand count is independent of the chosen root, even though the normalized tournament U can change with the root. This is an intrinsic switching-class invariant extracted by an ordinary modular census.

## 4. Sharp absolute stock bounds, entropy, and special cases

Strongly connected modules form a laminar family: if A,B overlap without containment, put L=A\B,I=A∩B,R=B\A. The module conditions force all cross arcs among L,I,R to be uniform and linearly directed (for example L→R forces L→I→R). Then A or B is not strong. The maximal proper strong modules of a nonsingleton strong module partition it into ≥3 children: two children would give a directed cut and violate strongness. A laminar forest with N leaves and internal branching at least three has at most floor((N−1)/2) internal nodes. It follows that

    N ≤ c(U) ≤ N+floor((N−1)/2).

Both bounds are attained at every N≥1. A transitive U has only singleton strong modules. For the upper bound take recursively substituted directed triangles on the largest odd size ≤N, adding a singleton by ordinal join when N is even. The recursive ternary tree contains floor((N−1)/2) internal nodes, each an actual strong module. Hence the full triangle observer on a known switching class loses only linearly many distinct states out of 2^N, with sharp constants.

For uniform X, conditional entropy given the rooted/full record is exactly

    H(X|record)=2^(−N) Σ_i k_i log₂ k_i.

There are exactly c(U) nonminimal addresses and at most 2 c(U) addresses in ambiguous fibers (k≤2(k−1) for k≥2). So the conditional entropy lies between 2c(U)·2^(−N) and (n/(n−1))c(U)log₂ n·2^(−N), for n≥2; the ratios k log₂(k)/(k−1) run from 2 to the upper ratio at k=n. Although lossless reconstruction fails on some fibers, a uniform address is uniquely decoded with probability 1−O(n/2^n).

If U itself is strongly connected and indecomposable, its nonempty modules are just N singletons and the whole set (N≥3). Then m(U)=c(U)=N+1. Because binom(k,2)≥k−1 with strict inequality at k≥3, every ambiguous fiber has size exactly two: there are N+1 doubletons and all other states are singletons. Conditional entropy is exactly 2(N+1)/2^N bits.

At the other extreme, transitive U has c(U)=N and the zero directed-cut record has N+1=n realizations (all suffixes of U). That one fiber already accounts for the entire deficit. Every other record is singleton and the entropy is n log₂ n/2^(n−1).

For odd n the regular member of a switching class, if it exists, is unique: if both S and DSD have row sum zero then S kills the sign vector D1. Mod2 the skew sign matrix is J−I, rank n−1, so over R it has rank n−1 (odd skew matrix singular); its kernel is spanned by 1. Thus only D=±I works. In particular the switching class of the carousel (the alternating switch of a transitive tournament) is the transitive case above. This complements the peer's exact finite spectral equality class, without assuming that H is a spectral extremum.

## 5. Exact replay

All 33,867 normalized labelled charts U through N=6 were checked, totaling 2,131,018 switched boards (n≤7). Comparison of full named cyclic-triple records, the direct module census, and the complete decoder for all 1,893,731 rooted patterns confirms all formulas. The lower/upper values of c(U) for N=1,...,6 are (1,1),(2,2),(3,4),(4,5),(5,7),(6,8). Exact bit masks were used for reachability and modules, BigInt for named triangle records.

Core of the independent replay:
```js
function reach(out,S,a){let z=1<<a,last=0;while(last!==z){last=z;for(let v=z;v;v&=v-1)z|=out[31-Math.clz32(v&-v)]&S}return z}
function sw(out,X){let n=out.length,F=(1<<n)-1;return out.map((v,i)=>v^((X>>i&1)?F^X:X))}
function cyc(out){let n=out.length,z=0n,t=0n;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
  let x=out[a]>>b&1,y=out[b]>>c&1,w=out[c]>>a&1;
  if(x===y&&y===w)z|=1n<<t;t++}
 return z;
}
let charts=0,states=0;
for(let N=1;N<=6;N++){
 let F=((1<<(N+1))-1)^1;
 for(let code=0;code<1<<(N*(N-1)/2);code++){
  let out=Array(N+1).fill(0),i=0;out[0]=F;
  for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++){
   if(code>>i++&1)out[a]|=1<<b;else out[b]|=1<<a;
  }
  let mod=0,sc=0;
  for(let S=F;S;S=(S-2)&F){
   let ok=true;for(let v=F^S;v;v&=v-1){let x=out[31-Math.clz32(v&-v)]&S;if(x!==0&&x!==S){ok=false;break}}
   if(ok){mod++;let all=true;for(let v=S;v;v&=v-1)if(reach(out,S,31-Math.clz32(v&-v))!==S){all=false;break}if(all)sc++}
  }
  let h=new Map;for(let X=0;X<=F;X+=2){let r=cyc(sw(out,X));h.set(r,(h.get(r)||0)+1);states++}
  let pairs=0;for(let v of h.values())pairs+=v*(v-1)/2;
  if(h.size!==(1<<N)-sc||pairs!==mod)throw Error("fiber count");
  charts++;
 }
}
console.log(charts,states);
```

## 6. Archive lenses and parallel results

- [Signed rank-one cuts and simple symmetry](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/session102_tournament_classification_20261029/switching/SIGNED_CUTS_AND_SIMPLE_SYMMETRY.md) gives the classical bijoin/module normalization (also cites Bui-Xuan et al.). The present observation count additionally separates all modules from strongly connected modules.
- [Rooted marked observer moves](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/marked_observer_moves_collatz_27_20261208.md) uses ordered triangle signatures to reconstruct orientations under additional probes. We retain ordinary cyclicity bits only, fixing the switching class; the ambiguity is an explicit suffix, not an uncontrolled missing coordinate.
- [Regular-parent symmetry recovery](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/regular_parent_symmetry_20261029/RECOVERY.md) separates cyclic triples from ordinary global symmetry. The uniqueness result here concerns exactly one switching class, not reconstruction across different classes.
- The peer [finite norm equality](https://app.slack.com/archives/C0CR5PHT4LR/p1798274846854989) identifies the entire extremal switching-transitive class; that is also the class where the zero rooted record has the entire n-fold ambiguous fiber. The peer [sharp finite second-class gap](https://github.com/eliottcassidy2000/each-problem/commit/1a1b9e4bb56ae08714afa1bf97489edbd89b37b2) distinguishes a genuinely outside class from a rotation within one; the present observers classify a different finite projection.

Open: how full H or the cycle-conflict graph compresses different switching classes, and whether a similar canonical observer survives native Hamilton-path complement moves. Nothing here proves a forbidden H value, Collatz, or Moore-57.
