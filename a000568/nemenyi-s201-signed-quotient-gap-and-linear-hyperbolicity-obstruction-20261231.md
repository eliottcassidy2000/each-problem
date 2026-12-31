# Transfer S201: exact signed quotient gap and a linear hyperbolicity obstruction

Historical source: [opus-2026-03-23-S201](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc), eleven perspectives on tournament metagraphs. Several archived descriptions conflate near-complete *local arc degree* with all-pair graph density. We separate the metric, the multiplicity-weighted walk, and the binary score syndrome.

## Exact quotient walk

Let m=n(n-1)/2, n>=3. Label directed tournament signs s_ij=-s_ji in {-1,1}, i<j. Let Gamma be S_n, optionally enlarged by global converse C2. On labeled boards choose one of m unordered edges uniformly and flip it; the orbit walk P on classes counts multiplicities and loops. Its stationary distribution weights each class proportionally to its orbit size. It is not the uniformly chosen distinct-neighbor walk on the simple quotient.

The Walsh character chi_E=product over E of s_ij has eigenvalue 1-2|E|/m. The permutation action permutes these monomials with signs, and converse multiplies by (-1)^|E|. Restriction to Gamma-invariants gives precisely the quotient spectrum. For each unlabeled simple graph of k edges on n sites (isolates retained), the orbit contributes one eigenvector iff every stabilizing vertex permutation acts with sign + on its oriented edge-product; otherwise it contributes zero, by pairing opposite signs. In the converse quotient odd k never contributes. This is an all-degree exact signed-graph multiplicity formula.

No degree-one invariant exists: transpose the endpoints of an isolated marked edge. Degree two has one invariant: two incident edges oriented outward from their common endpoint. Disjoint edges have a stabilizer reversing one edge only. Consequently the nonlazy second-largest eigenvalue is exactly 1-4/m, with multiplicity one, for either quotient. The spectral gap is 4/m=8/[n(n-1)], not 2/n. The eigenvector is Q=sum_i score_i^2 - n(n-1), where score_i=sum_j s_ij. The lazy walk (I+P)/2 has gap 2/m. This says nothing about the absolute-value gap of the nonlazy chain, or a uniform simple-neighbor gap.

Replay of the named eigenvector on all labeled boards through n=6:

```js
let checks=0;
for(let n=3;n<=6;n++){
 let m=n*(n-1)/2,e=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);
 for(let b=0;b<2**m;b++){
  let s=Array(n).fill(0);
  for(let k=0;k<m;k++){let [i,j]=e[k],v=(b>>k&1)?1:-1;s[i]+=v;s[j]-=v}
  let q=s.reduce((a,v)=>a+v*v,0)-n*(n-1),sum=0;
  for(let k=0;k<m;k++){let [i,j]=e[k],v=(b>>k&1)?1:-1;sum+=q-4*v*(s[i]-s[j])+8}
  if(sum!==(m-4)*q)throw Error("bad");checks++;
 }
}
```
33,864 checks.

## Sparse, not complete, and thick geodesic triangles

The simple quotient has V>=2^m/(2n!) classes and degree <=m. The unordered pair density is at most m/(V-1), tending to zero superexponentially in n. Local degree close to m is compatible with global sparsity. No ordinary dense-graph hyperbolicity argument applies.

In fact for all sufficiently large n the simple quotient contains an *isometric hypercube of dimension floor(n/400)*, even after merging converse. Thus graph four-point hyperbolicity is at least floor(floor(n/400)/2), growing linearly. The proof is a random-center existence argument, not a symmetry assumption about all boards.

For a permutation sigma moving k>=2 vertices, the number M of unordered edge slots it moves is at least k(n-k)+binom(k,2)-k/2 = k(n-1-k/2)>=kn/4 for n>=4: fixed unordered pairs within moved support must be transpositions. From each nontrivial edge-slot cycle of length ell select floor(ell/2)>=ell/3 disjoint adjacent slot comparisons, so there are N>=kn/12 independent fair mismatch indicators for a uniform random board, with or without global converse. Orientation signs do not affect fairness. The Hamming distance from the board to its image is at least their sum. If the full distance is <n/100 then that sum is <=N/4. Chernoff bounds this probability by exp(-N/16)<=exp(-kn/192). Union over at most n^k permutations per k and both converse choices bounds failure probability by 2 sum_(k>=2) (n exp(-n/192))^k, tending to zero. Pure converse moves every bit. Therefore choose a board T at distance >=n/100 from every nonidentity Gamma image.

Flip arbitrary subsets of any l=floor(n/400) fixed slots of T. For two resulting boards U,V the identity alignment has Hamming distance <=l. For nonidentity g, triangle inequality gives d(U,gV)>=n/100-2l>=2l>l when l>0. Hence orbit distance equals ordinary Hamming distance throughout that cube. Indeed any quotient walk lifts edge by edge to labeled boards, and its length is at least the minimum aligned Hamming distance; a shortest labeled flip path gives the reverse inequality. The cube is isometrically embedded. Split its coordinates into two nearly equal blocks and choose four vertices (empty, full, each block). The three opposite-pair distance sums are 2l,2floor(l/2),2ceil(l/2). Under the usual four-point convention the gap between largest and second-largest is at most 2 delta, giving delta>=floor(l/2). In vertex geodesic thinness, use an empty-to-full geodesic through one block, and route the other two sides through the opposite block; the same lower bound follows. These are obstructions to a fixed hyperbolic-heptagon model of the full metagraph metric, not to local tree charts.

## Binary code audit

Over F2, the parity of each score change is its edge incidence syndrome. The actual binary linear code of zero syndrome is the cycle space of K_n: dimension m-n+1, rate 1-2/n, distance three (triangles; one or two distinct edges cannot have zero boundary). The n-1 check bits are not its code dimension. Integer score preservation is stricter than parity, and the orbit action is not thereby a stabilizer quantum code. The ordinary graphic matroid has rank n-1; its chromatic polynomial is t(t-1)...(t-n+1), not the tournament orbit count.

Historical comparisons: [orientation matrix complementarity](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd), [root-star marked reconstruction](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), [marked edge Walsh energy](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The peer's [conditional cut-score fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/3f20fb9b4b19e210fbb9ef9cff8a85dafe23f57f) is a named-root Walsh coefficient, whereas the unconditional quotient first invariant is the squared score. The metric lower bound cautions against reading local contraction or tree geometry as a global isomorphism. No claim about Collatz or quantum code transfer.


## Addendum: quadratic-dimensional isometric cubes and sharp order of hyperbolicity

The previous union bound is stronger than was used. Since N>=kn/12, the event d(T,gT)<kn/100 still forces the independent mismatch sum <=N/4. The same bound 2 sum_(k>=2) (n exp(-n/192))^k gives a single T with d(T,gT)>=kn/100 for every permutation moving k>=2 vertices, with either choice of converse.

Let F be a fixed unordered-edge set of maximum vertex degree Delta<=n/400, and let U,V range over all flips of subsets of F from T. For a nonidentity permutation without converse, let S be the k moved vertices, E_S all edges incident to S. Outside E_S the action fixes every slot and its sign, so the aligned and unaligned distances there are identical. Inside E_S, at most k Delta variable slots can affect U or V, and sigma preserves E_S. The triangle inequality on those slots gives
d_(E_S)(U,gV)>=d(T,gT)-2k Delta,
while d_(E_S)(U,V)<=k Delta. Hence d(U,gV)-d(U,V)>=kn/100-3k Delta>0. The loss depends on the MOVED vertex support, not total variable count.

With global converse use the whole slot space: d(U,gV)-d(U,V)>=d(T,gT)-3|F|. Here |F|<=n Delta/2<=n^2/800. If k>n/2, the stronger random-center bound gives d(T,gT)>n^2/200>3|F|. If k<=n/2 (including pure converse), every edge on two fixed vertices is reversed; d(T,gT)>=binom(n-k,2)>=binom(ceil(n/2),2)>3|F| for sufficiently large n. Thus every nonidentity alignment loses, for the whole variable subcube.

Take F to be the cyclic band joining each vertex to its b nearest neighbors in both directions, b=floor(n/800). Then Delta=2b<=n/400 and |F|=nb. The orbit metric on this cube is exactly Hamming. Four-point hyperbolicity is at least floor(nb/2)=Omega(n^2). The quotient diameter is at most m=O(n^2), giving delta=Theta(n^2). This replaces the weaker linear lower bound above, and holds for either quotient. It is a genuine metric embedding, not only an induced (possibly shortcut) cube. The same proof works for every variable-edge graph of degree <=n/400, including an arbitrary low-degree tiling skeleton.
