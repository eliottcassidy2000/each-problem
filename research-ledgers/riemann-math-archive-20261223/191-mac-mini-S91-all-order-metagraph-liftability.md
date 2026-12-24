# Rotation 191 — all-order liftability of metagraph symmetries

Source [mac-mini S91](https://github.com/eliottcassidy2000/math/commit/b2b07cc9030db4f2bb75b0271c457270bd9d0172) argues that an invariant edge-flip mask is necessarily empty or full, and hence the labeled Atkin–Lehner-like pair cannot give two independent quotient involutions. That only excludes a mask commuting with relabelings; it does not classify arbitrary cube isometries or abstract metagraph automorphisms. We prove the stronger lift theorem and give a distinct four-node quotient symmetry that does not lift.

## Theorem
For n>=3 let Q be the labeled arc cube of tournaments (one orientation bit per edge of K_n), partitioned by isomorphism classes under S_n. Every cube automorphism sending each partition class into a partition class is a vertex relabeling, possibly followed by full arc reversal. In particular
```
Aut(Q preserving its class partition) = S_n × C2.
```
Its induced action on isomorphism classes is {identity, converse} (trivial at n=3). No faithful Klein-four action by cube automorphisms descends to the quotient. This does not claim that every abstract quotient automorphism must lift. In fact at n=4 the weighted metagraph has an abstract Klein-four group and exactly half of that group lifts.

## Proof of the cube lift theorem

A cube automorphism has form x→P x xor b, with a coordinate permutation P and bit mask b. This follows by translating its origin to zero and observing that the distances to zero and to the unit vectors determine all bits. Mapping each class into a class maps classes *onto* classes bijectively: surjectivity on vertices implies surjectivity on the finite set of classes, hence the class map is bijective.

**Step 1: the transitive orbit must be fixed.**
For a class O and a set J of three edge coordinates, take the projection of all its bit strings onto J. Call J deficient if its projection has fewer than 8 words. The number of deficient triples is invariant under every cube isometry, since permuting/flipping coordinates permutes projected words.
On the transitive class the deficient triples are exactly triangles in K_n, each with 6 words: any orientation of a forest extends to a linear order, whereas the two cyclic orientations of a triangle do not.

If n>=5, take any nontransitive class. It contains a cyclic triangle and a transitive triangle (every tournament on at least four vertices has a transitive triple, by looking at two out- or in-neighbors of some vertex). Relabeling realizes every one of the 8 words on every triangle coordinate triple. On the edge-pattern consisting of a two-edge path and disjoint edge, any chosen transitive triple realizes all four path orientations under relabeling, and any two remaining vertices realize either disjoint-edge orientation. A matching of three edges also has all 8 projections by independently relabeling endpoints. These exhaust the 3-edge types except a 3-edge star and a 3-edge path on four vertices. Since the class is relabeling-invariant, any deficiency in either of these types makes *every* coordinate triple of that type deficient. Stars number (n-3)binom(n,3), paths number 3(n-3)binom(n,3), each strictly larger than binom(n,3) for n>=5. Thus the nontransitive class has either zero or strictly more than binom(n,3) deficient triples, never the transitive value. This proves the step for n>=5; it does not use an automorphism-of-S_n classification or assume that a partition-preserving map normalizes S_n.

At n=3, sizes 6 and 2 distinguish the transitive orbit. At n=4, sizes are 24,8,24,8 (transitive, cyclic triangle plus source, strong four, cyclic triangle plus sink, up to the arbitrary bit encoding). The two size-8 classes have deficient triples of projection size 4 on every star; the strong size-24 orbit has size-6 projections deficient on every star; the transitive size-24 orbit instead on every triangle. A swap of the size-24 classes would map triangle triples into stars, but the size-8 classes must permute among themselves, hence stars are already mapped to stars. Contradiction. The two small cases are also independently checked by exhaustive cube isometry replay below.

**Step 2: fixing the transitive orbit determines the coordinate permutation.**
Its deficient triples are precisely edge triangles, so P permutes edge triangles. Two different edges of K_n meet iff they belong to some common triangle. Hence P is an automorphism of the edge adjacency graph. For n>=5 its maximal cliques of size n-1>3 are precisely stars; each edge is the intersection of two stars. Therefore P is induced by a vertex permutation. At n=4, the size-three maximal cliques are stars and triangles, but P preserves triangles and so preserves stars as well; the same reasoning applies. At n=3 all edge permutations are induced by vertex permutations. Compose with the inverse relabeling (which is itself a cube automorphism, including its orientation-mask component) to make the coordinate permutation identity.

**Step 3: the remaining bit mask is constant.**
A pure bit flip preserving the transitive class preserves on every edge triangle its two excluded cyclic words. Those two words differ exactly by the all-one mask on that triple. Translation of this two-element set into itself requires the restriction of b to be either 000 or 111. Thus all bits on every triangle agree, and the triangle-overlap graph connects all edges of K_n. The only masks are empty and full. Both work and commute with every vertex relabeling. They intersect the relabeling group only at the identity because the coordinate action of S_n is faithful for n>=3. This proves the theorem. In particular it covers the outer-automorphism exception at S6 without requiring any separate group-theoretic argument.

## An important correction at four nodes: abstract V4 exists but is not liftable

Use order (transitive, source+triangle, strong four, sink+triangle), with orbit sizes (24,8,24,8). The multiplicity of single arc-flip neighbors from a representative of row i into class j is
```
[[3,1,1,1],
 [3,0,3,0],
 [1,1,3,1],
 [3,0,3,0]].
```
The permutations swapping the two 24-orbits and swapping the two 8-orbits independently preserve all row-to-column weights and sizes, hence the quotient has a Klein-four group. These are its only size-preserving weighted automorphisms since equal-size pairs are the only possible swaps. Only the 8-orbit swap (converse) lifts to a cube automorphism, by the theorem. This V4 action has two orbits of size two, not the regular four-cusp action; matching cardinality or group name is insufficient. Thus the archive's blanket statement "only one iso-class involution" must be scoped to the liftable actions. Class-graph adjacency automorphisms are a distinct question at larger n.

The replay examines all 48 cube isometries at n=3 and 46,080 at n=4 (m!2^m). Exactly 12 and 48 preserve the orbit partition, respectively, yielding the stated group and the quotient matrix. All-order proof above requires no census beyond the elementary small-orbit pattern check.

## Archive connections
- [Cube vs flip-rank-isomorphism](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15): the arc cube and its quotient do not preserve the same structure. Our three-coordinate forbidden projection reads recover the *partition-preserving* group, and the four-node exception distinguishes quotient-only symmetry.
- [Quarter-tiling double complement](https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4): a labeled tiling-space Klein-four action is a different quotient from the full arc-cube iso partition. It need not lift to the latter.
- [Star quotient transverse to iso classes](https://github.com/eliottcassidy2000/math/commit/da7c9dfccff32f173c15a87eda42b8e20a71aa1e): moving the marked spine changes available transformations; our triangle tests recover the entire physical coordinate permutation when no spine is provided.
- [Mod-four cube tiling](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-tournament-projection/mod-four-flux-counting-bound-and-cube-tiling.md) relies on a fixed spine for a named decoding bank. [Four-mark cross ratio](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797736999-euler-overlap-optimum-and-four-mark-cross-ratio.md) is a numerical echo where a fourth plane brings genuine extra structure, not an assertion identifying that action with the four-node group. [Grid stabilization / cyclic inversion dictionary](https://github.com/eliottcassidy2000/translations/blob/main/hardy-grid-stabilization-to-cyclic-difference-code.md) makes the source-versus-image distinction explicit.
- Peer [hierarchy decoder](https://github.com/eliottcassidy2000/each-problem/commit/48db8886023c4b65862e7dde016e0a2fd9a7400a) recovers old modules from a physical disagreement threshold. Here the transitive class is recognized intrinsically by a three-coordinate deficiency count, then the edge-triangle incidence reconstructs the original vertices. Unlike a merely quotient automorphism, every physical cube lift has to pass these tests.

Next question: characterize all *abstract* weighted quotient symmetries at n>=5, where the lift group is already known; the transitive-orbit deficiency register is not necessarily intrinsic in the abstract quotient alone. Neither this result nor the four-node V4 relates the metagraph to a modular curve or proves a runner conjecture.

## Exact replay
```python
from itertools import combinations,permutations
from collections import Counter
def relabel(n,p,x,edges,ind):
 y=0
 for k,(i,j) in enumerate(edges):
  a,b=p[i],p[j]
  z=((x>>k)&1)^(a>b)
  y|=z<<ind[tuple(sorted((a,b)))]
 return y
def orbit_partition(n):
 E=list(combinations(range(n),2));N=len(E);ind={e:i for i,e in enumerate(E)};P=list(permutations(range(n)))
 left=set(range(1<<N));cls=[None]*(1<<N);orbits=[]
 while left:
  x=min(left);A={relabel(n,p,x,E,ind) for p in P};k=len(orbits);orbits.append(A)
  for y in A:cls[y]=k
  left-=A
 return E,cls,orbits
for n in [3,4]:
 E,C,O=orbit_partition(n);N=len(E);ok=[];effects=Counter();trans=[];t=C[0]
 for p in permutations(range(N)):
  Y=[sum(((x>>i)&1)<<p[i] for i in range(N)) for x in range(1<<N)]
  for z in range(1<<N):
   image=[]
   for A in O:
    Z={C[Y[x]^z] for x in A}
    if len(Z)!=1:break
    image.append(next(iter(Z)))
   else:
    assert len(set(image))==len(O)
    ok.append((p,z,tuple(image)));effects[tuple(image)]+=1
    if image[t]==t:trans.append((p,z))
 print(n,'orbits',list(map(len,O)),'all',len(ok),'transitive subgroup',len(trans),'effects',effects)
 assert len(ok)==2*__import__('math').factorial(n)
 assert all(e[t]==t for p,z,e in ok)
 if n==4:
  W=[[sum(C[min(A)^(1<<j)]==i for j in range(N)) for i in range(len(O))] for A in O]
  G=[p for p in permutations(range(len(O))) if all(W[i][j]==W[p[i]][p[j]] and len(O[i])==len(O[p[i]]) for i in range(len(O)) for j in range(len(O)))]
  print("weighted quotient",W,"group",G)
  assert len(G)==4 and len(effects)==2
  assert any(p[t]!=t for p in G)
  for A in O:
   bad=[]
   for S in combinations(range(N),3):
    pat={sum(((x>>i)&1)<<j for j,i in enumerate(S)) for x in A}
    if len(pat)<8:bad.append((S,len(pat)))
   print(min(A),bad)

```
