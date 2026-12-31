# Triple-parallel tournament flips: rank four, with two terms at that rank

This computes the previously discarded nonloop error in [the S211 second-moment correction](https://github.com/eliottcassidy2000/each-problem/commit/e3a61d5f87a12af647b828305e0c4fa02dc62083). We use ordinary tournament isomorphism before merging converses. Put M=binom(n,2). Let m_CD count Aut(C)-orbits of edges whose reversal gives type D. Sum over **ordered** C≠D.

**Theorem.** Each of the following three sums has the same expansion:

* Σ binom(m_CD,3),
* Σ_{m_CD>0} binom(m_CD−1,2),
* the number of pairs with m_CD exactly 3.

For some absolute c>0 the expansion is

    (2^(M−4n)/n!) [1024 (n)_6 + 2048 (n)_5 + O(2^(−cn))],

with falling factorials. Thus the smallest example lives on five vertices but almost all the contribution comes from a six-vertex diagram with **two differently colored blocks, 4+2**. No conclusion about the separate diagonal/loop corrections follows.

## 1. Two simultaneous isomorphisms

Take distinct source dart orbits represented by edges a,b,c. Choose σ,τ sending T^a to T^b,T^c respectively. Write S for the union of their vertex supports, r=|S|. Partition S by orbits of the generated group, their sizes s_i≥2, and set d=Σ(s_i−1). All other vertices are fixed individually. An exterior vertex not touching a,b,c must see each orbit uniformly, by the two isomorphisms.

Compare the edge counts in every ordered pair of different orbits (include singleton orbits). Either all three flips are internal to orbits or all three join the **same** pair of orbits in the same original direction. In the latter case both permutations preserve the tournament within every orbit, so all sizes are odd: tournament automorphism groups have odd order since an involution would swap the ends of an edge. In particular, if one endpoint is fixed and its other orbit has size three, all three contacts must agree. The permutations then already preserve the source (they permute these three equal contacts and preserve all other contacts), identifying the darts, impossible. If that orbit has size five and d≤4, the induced group is transitive on five letters and contains a 5-cycle. In fact it is precisely cyclic: its odd order divides 120 and is divisible by 5, and a group of order 15 is cyclic, impossible in S₅. No three distinct changes of one sign in a five-bit necklace, in the same direction, can give equivalent outcomes in different dart orbits. For a constant word all sites are equivalent. With four eligible positions the two exceptional positions after a flip have each circular distance at most twice. With three eligible positions the two left after a flip would need all three distances on a triple of a pentagon equal. This is impossible. Thus the only cross case left at rank ≤4 is 3+3.

For internal flips every unedited orbit must have odd size by the same automorphism argument. The possible partitions at d≤4 consist of one orbit of size ≤5, or

    2+2, 3+2, 2+2+2, 4+2, 3+3, 3+2+2, 2+2+2+2.

The cases 2+2, 3+2 and 2+2+2+2 cannot work: two doublets have only two available edges, four require at least four, and on 3+2 one must edit the doublet and have two distinct neutral edits of the triple. In this last case the triple is transitive; the flip on the doublet preserves the triple and swaps the doublet relative to each of the two other boards. The two neutral edits of a transitive triple correspond to the two adjacent swaps. Thus its three rows of cross signs are permuted by an adjacent swap as the columns swap, for **both** adjacent swaps. Each row fixed by either swap is constant, and the row exchanges force the third constant too with the same value. Then the doublet is twin and its flip neutral.

On 2+2+2 the generators swap the first and second internal pairs of endpoints together, or the first and third together (number the pairs by a,b,c). Between any two pairs, each row and column swap independently preserves the cross matrix. Thus all pairs are twins and the target is neutral. On 3+2+2 one must edit each doublet and the triple once. The triple must have a neutral edit, so it is transitive. Comparing the three restrictions can induce only the identity and the one corresponding adjacent swap, not a transitive action on the triple. This rules it out.

## 2. The finite remaining table

For a single orbit, or 3+3 or 4+2, every exterior site sees each block uniformly. Therefore a block-preserving internal automorphism extends by the identity. Our three darts must already be distinct under this colored group and the target must be a different colored class. Conversely such triples are valid **locally**; arbitrary global extensions can still merge them.

Use lexicographic unordered edges starting with (0,1), bit 0 least significant, a set bit directing smaller to larger. Classes are represented by least mask. The exact replay below gives:

    blocks    classes     directed source → target with ≥3 darts
    3              2     none
    4              4     none
    5             12     10 ↔ 41
    3+3          928     none
    4+2          704     5428 ↔ 5429

The two-vertex case is trivial. Each arrow has exactly three darts, and each named endpoint has trivial colored stabilizer. At 10 the edges are 13,14,24 and at 41 they are 02,03,23. On 4+2 both use 01,23,45. In particular it is the combined action, not three independently flippable twin pairs. The two directions are counted separately.

```python
from itertools import combinations,permutations,product
def analyse(parts):
 n=sum(parts)
 p=list(combinations(range(n),2)); P=[tuple(range(sum(parts[:i]),sum(parts[:i+1]))) for i in range(len(parts))]
 G=[sum(s,()) for s in product(*[permutations(x) for x in P])]
 trans=[[(p.index(tuple(sorted((s[i],s[j])))),s[i]>s[j]) for i,j in p] for s in G]
 def op(t,s):return sum((((t>>k)&1)^f)<<i for i,(k,f) in enumerate(s))
 seen={};a={}
 for t in range(2**len(p)):
  if t in seen:continue
  z=[op(t,s) for s in trans]
  for i in z:seen[i]=t
  a[t]=[s for s,w in zip(trans,z) if w==t]
 print(parts,len(a))
 for t,st in a.items():
  d={}
  for l in range(len(p)):
   b=seen[t^(1<<l)]
   if min(s[l][0] for s in st)==l and b!=t:d.setdefault(b,[]).append(p[l])
  for b,z in d.items():
   if len(z)>=3:print(n,t,b,z,len(st))
for n in [3,4,5]:analyse([n])
analyse([3,3])
analyse([4,2])
```

## 3. Accuracy of the count

A rank-four diagram on r sites (r=5 or 6) permits exactly

    2(n)_r · 2^(binom(n−r,2)+(r−4)(n−r))

labelled placements including exterior contacts. The factor 2 selects the directed source, the injection orders the sites without redundancy by colored rigidity. This is a count with the diagram marked. Dividing by n! gives the asserted terms, since the exponent is M−4n+10 for r=5 and M−4n+9 for r=6.

The unlabelled marked count equals this quotient up to relative O(2^(−cn)). Indeed its only possible stabilizers act on the exterior tournament. On N exterior vertices a permutation moving l≥2 points fixes a random tournament with probability at most 2^(−l(N−2)/4): at most l/2 touched unordered pairs are fixed and every other touched orbit loses at least half its bits. Sum over ≤N^l permutations for each l to bound the expected stabilizer excess exponentially. Exterior contact marks can only decrease it. This proves the required upper bound on low-rank triples: each marked placement specifies only one unordered triple of physical edges and hence at most one unordered triple of dart orbits in its source.

For the matching lower bound, compare each pair of vertices by the Hamming distance of their orientations toward all other sites. With exponentially high probability in the displayed random extension all pairs not in one block have distance >10. Indeed the comparisons against exterior sites, excluding the compared vertices, are independent fair bits for such a pair. Also the exterior is rigid with exponentially high probability. Within a block the distance is at most four. Thus the graph joining pairs of distance ≤6 identifies exactly the blocks and singletons on the source and after **any** one flip (distances change by at most one). This intrinsically separates the five- and six-site diagrams and preserves the colors. The exterior and the local colored source are rigid. An exterior or cross edit cannot give the same target as the internal flips: it leaves the internal colored type unchanged. The table therefore gives exactly one ordered pair of multiplicity three for each such unlabelled marked extension, recoverable without the mark.

## 4. High-rank witnesses are negligible even at this precision

For d≥5 and r≤16 the contact constraints cost at least 5(n−r−6) bits, ignoring all outside vertices touching the three edges. Choices of supports, permutations and edges cost only polynomial factors. For r≥17, with σ,τ and the three edges fixed, every unordered-edge orbit under the generated group allows at most one free bit: each generator transports the orientation up to predetermined sign changes. Among touched pairs at most r/2 are singleton orbits. The loss is at least r(n−2)/4, as above. Even after multiplying by n^(2r) M³ for the choices and summing over r≥17, this costs at most 2^(M−4n−cn) labelled witnesses for some c>0.

Finally a triple with **no** low-rank realization accounts for at least n! labelled witnesses. Order its dart orbits once. If A,D are source and target automorphism orders and b_i the marked-edge stabilizer sizes, there are

    (n!/A) · Π_i(A/b_i) · D² ≥ n!

choices, since b_i≤min(A,D) by commuting with the marked flip. Thus the tail estimate survives division by n!. Triples that have even one low-rank realization were already covered in §3. Sandwich the other two statistics between the good-extension count and the triple count, using binom(m−1,2)≤binom(m,3) for m≥3. This completes the proof.
