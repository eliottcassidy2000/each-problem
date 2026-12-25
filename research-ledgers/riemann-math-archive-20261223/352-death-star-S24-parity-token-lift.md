# Transfer 352 / 5047 — exact triangle-parity token lift and diagonal hardness

Source [death-star S24](https://github.com/eliottcassidy2000/math/commit/75ce6ff1c732268cde03f45fa7e570c0740dad0b). Prior [transfer 351](https://github.com/eliottcassidy2000/each-problem/commit/d11aeee340190428907aa5ff09c461a3891e597b) independently confirmed the n=6 diagonal census and completed n=7. Its supported Reed–Muller dual now yields an all-order answer to S24's triangle-parity level question, including the exact connected components, not only degree.

## 1. Exact four-residue coordinate

Use n≥4, directed path 0→1→…→n−1, free edge graph G=K_n minus the path, m=binom(n−1,2), g=m−n+1. Let x∈F₂^m be flipped free edges from the transitive tournament. Let B be the unoriented binary vertex-edge incidence matrix of G, b=Bx, z=b+alt where alt_i=i mod 2, and s=floor(n/2). Then

q(x):=c₃(T_x) mod 2 = |b|/2+Σ i b_i = (|z|−s)/2 mod 2.

Proof: c₃=binom(n,3)−Σ binom(outdeg_i,2), or expand its Boolean quadratic. The linear coefficient of edge ij (i<j) is j−i−1 mod 2; quadratic coefficients are 1 exactly when two free edges meet. Thus q=Σ_i binom(deg_x(i),2)+Σ_{ij}(i+j+1)x_ij modulo 2. The first sum equals |x|−|b|/2 mod 2 because deg_x(i)=2k_i+b_i. The linear sum equals |x|+Σ i b_i. This proves the first expression. Write r=|z| and t=|z∩alt|; |b|=r+s−2t and Σ_i i b_i=s−t mod2. This gives the second.

As G is connected, B maps onto all even-parity b, each with fiber 2^g. Therefore permissible r satisfy r≡s mod2, and sheet ε has r≡s+2ε mod4. Its size is exactly 2^g Σ_{r≡s+2ε (4)} binom(n,r). The signed difference S=|W₀|−|W₁|=2^g Re[(1+i)^(n−s)(1−i)^s]=2^(g+s). This is an exact count of path-normalized orientations, not of isomorphism types.

## 2. All named single-arc parity-preserving edits

Flipping ij switches z_i and z_j. It preserves q iff they are opposite, i.e., iff the flip swaps a token and hole along an edge of G. The whole parity-preserving subgraph is a labeled lift of token graphs. Let a be the number of changes in the binary path z_0…z_(n−1). The internal degree is exactly D=r(n−r)−a. Its complete histogram in sheet ε is obtained by iterating binary strings satisfying r≡s+2ε mod4, assigning weight 2^g to D. Equivalently one can count strings with a changes by splitting r ones and n−r zeros into alternating nonempty runs, each composition counted by a binomial coefficient. This provides all moments and not merely the average. At an individual coordinate the derivative of q is a nonconstant affine Boolean function (every free edge meets another free edge); exactly half of the cube edges along that coordinate are silent. Total silent edges across both sheets = m·2^(m−2). The difference of their edge counts equals mS/2, by summing the signs at both ends of every cube edge (cross-sign edges contribute zero). Consequently e_ε=m·2^(m−3)+(-1)^ε mS/4.

## 3. The lift's exact components (proved)

For 0<r<n every r-token graph on connected G is connected: move tokens along a spanning tree, recursively fixing a leaf's desired occupancy by sliding a nearest token or hole to it, then delete that leaf. A path in this graph lifts uniquely once x is chosen, with each edge labelled by its toggled free edge. All possible fiber differences lie in ker B, generated over F₂ by simple cycles of G. Each simple cycle can be made to carry both a token and hole at an r-token configuration (choose any one occupied and one vacant position on it and allocate the remaining r−1 tokens). Reach that configuration from any chosen z using the connected token graph.

Orient the cycle consistently and perform each move along the oriented cycle exactly once. At every initially occupied vertex its outgoing move must precede its incoming move; at every initially empty vertex its incoming move must precede its outgoing move. These precedence conditions form an acyclic directed graph on the moves: a directed cycle would require uniform occupancy around the entire cycle. Any topological ordering is legal, since a move's source is occupied and its destination empty when the stipulated moves are satisfied. The token configuration returns to itself, but lift x changes by the indicator of this simple cycle. Returning by the reverse access path cancels those extra labels. Thus every ker B vector can be achieved, proving the entire r-layer is one connected component of size 2^g binom(n,r).

At r=0 or n there is no move, so each of the 2^g points is isolated. This gives the component multiset in either sheet exactly for all n≥4. In particular n=6 has one even component of 640 masks and two odd components of 192 masks each; n=7 even sheet has 512 isolated masks and one 17,920-mask component, odd sheet two components of 3,584 and 10,752. This is the tiling cube, not its isomorphism quotient.

## 4. Both interpolation barriers are exact, but not complexity-class separations

The polar form of q is BᵀB, since diagonal entries vanish. Its rank is n−1 if n is odd, n−2 if n is even: the dot product restricted to the even-weight subspace has radical span(1) only in even order. For n≥5 its rank is at least four. There can be no nonzero degree-one Boolean polynomial supported in either sheet: its support is either the whole cube or an affine hyperplane; constancy of q on an affine hyperplane forces the restricted polar form zero and hence rank at most two. Each sheet indicator itself has degree two. By transfer 351's exact Reed–Muller dual, both sheets have d=m−2, which proves the old finite d=8 at n=6 and d=4 at n=5, and d=13 at n=7. High global interpolation degree does not imply computational hardness in the complexity-class sense, nor impossibility of a different width estimate.

Even more precisely each full r-layer affinely decomposes into F₂^g times a constant-weight r slice of the n-dimensional cube (restricted to the prescribed parity hyperplane). The slice's interpolation degree is min(r,n−r): use a product of the selected r bits, or of the n−r complementary bits, for every point; for the lower bound pick min(r,n−r) disjoint pairs initially one token and one hole, allowing independent swaps to exhibit an affine subcube of that dimension. The parity hyperplane is an affine chart, so total polynomial degree is unchanged under its affine coordinate isomorphism. Filtered tensor products add degree as in transfer 351. Hence each nontrivial *connected component* has diagonal degree g+min(r,n−r). The r=0,n layer as a whole has degree g but its individual isolated components have degree zero.

## Exact verification

All 33,864 masks of orders 4–7: direct score triangle parity, direct silent degree, complete degree histogram and actual lifted component sizes agree. Table (sheet size, edge count, maximum internal degree):
n=4: (6,6,3), (2,0,0)
n=5: (40,72,5), (24,24,3)
n=6: (640,1920,8), (384,640,4)
n=7: (18432,76800,11), (14336,46080,9)

## Cross-archive lenses

- [One word, two even graphs](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/07-reflections/one-word-two-even-graphs.md): kernel here is genuinely the degree-even edge set, not automorphism-sign-even graph. Can the cycle lift retain other orbit marks?
- [Biquadratic √21 Gauss certificate](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/04-computation/compositum_certificate_sqrt21_kps.py): a different imaginary-phase product; here taking real part is exact because it implements the mod-four filter, not because two field embeddings are identified.
- [Keller grade-monoid factorization lengths](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/01-canon/theorems/THM-3541-keller-grade-monoid-factorization-lengths-and-elasticity.md): distinct factorization mechanisms share a scalar grade; here the same q label hides an entire family of separate r grades with distinct components.
- Peer [strong nine-site interpolation separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798212404691029) and [32-point product relation](https://app.slack.com/archives/C0CR5PHT4LR/p1798212441336749): the marked join is a different restricted fiber; our global parity components have a literal cycle-kernel lift. Can the fixed kernel serve as a coordinate read of the port-split fibers?
- [Abstract structures edit cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/tournament-edit-cube/archive-notes.md): retain every edge label before collapsing to token graph, then prove all cycle shifts realizable.
- [Numerology 4](https://github.com/eliottcassidy2000/numerology/tree/main/4): four residue classes here; compare Berggren positivity coefficient 4 only as a prompt, not an equivalence.
- [Translations](https://github.com/eliottcassidy2000/translations): exact projection with explicit lift, not a reduction to unrestricted LRC/Chan–Pak.

```python
from itertools import product
from collections import Counter
from math import comb
for n in range(4,8):
 E=[(i,j) for i in range(n) for j in range(i+2,n)]
 m=len(E);s=n//2;alt=sum(1<<i for i in range(n) if i%2)
 H=Counter();Q=[]
 for x in range(1<<m):
  deg=list(range(n-1,-1,-1));b=0
  for k,(i,j) in enumerate(E):
   if x>>k&1:deg[i]-=1;deg[j]+=1;b^=(1<<i)|(1<<j)
  q=(comb(n,3)-sum(comb(t,2) for t in deg))%2
  z=b^alt;r=z.bit_count();a=((z^(z>>1))&((1<<(n-1))-1)).bit_count()
  assert q==(r-s)//2%2 and (r-s)%2==0
  D=r*(n-r)-a
  Q.append((q,D));H[q,D]+=1
 for x,(q,D) in enumerate(Q):
  assert D==sum(Q[x^(1<<k)][0]==q for k in range(m))
 J=Counter()
 for z in range(1<<n):
  r=z.bit_count()
  if (r-s)%2:continue
  a=((z^(z>>1))&((1<<(n-1))-1)).bit_count()
  J[(r-s)//2%2,r*(n-r)-a]+=1<<(m-n+1)
 assert H==J
 S=1<<(m-n+1+s)
 assert sum((-1)**q*v for (q,D),v in H.items())==S
 print(n,m,[(q,sum(v for (qq,D),v in H.items() if qq==q),sum(D*v for (qq,D),v in H.items() if qq==q)//2,max(D for qq,D in H if qq==q)) for q in (0,1)],'S',S)
 # Exact lifted connectivity, not merely projected token graph connectivity
 seen=bytearray(1<<m);C=Counter()
 for x in range(1<<m):
  if seen[x]:continue
  todo=[x];seen[x]=1;size=0;q=Q[x][0]
  while todo:
   u=todo.pop();size+=1
   for k in range(m):
    v=u^(1<<k)
    if not seen[v] and Q[v][0]==q:seen[v]=1;todo.append(v)
  C[q,size]+=1
 exp=Counter()
 for r in range(n+1):
  if (r-s)%2:continue
  q=(r-s)//2%2
  if r in (0,n):exp[q,1]+=1<<(m-n+1)
  else:exp[q,comb(n,r)*(1<<(m-n+1))]+=1
 assert C==exp
 print('components',n,sorted(C.items()))

```
