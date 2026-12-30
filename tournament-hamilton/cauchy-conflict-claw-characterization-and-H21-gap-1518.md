# Odd-cycle conflict graphs: a sharp SCC criterion and the next Hamilton gap

Transfer 1518 — `opus:2026-05-28:S4`, [archived commit](https://github.com/eliottcassidy2000/math/commit/436fdd36a5767c41f38937c684444c32c56ccf16). Work in the ordinary directed-cycle convention (cycles modulo cyclic rotation, not reversal).

## 1. Exact conflict-graph criterion
Let Ω(T) have a vertex for each named simple odd directed cycle of T, with adjacency when their supports intersect. Write ν₃(S) for the maximum number of pairwise vertex-disjoint directed triangles of a strong component S. Then Ω(T) is claw-free iff ν₃(S)≤2 for every S.

Proof: every cycle lies in one strong component, and every nontransitive subtournament contains a directed triangle. Three disjoint odd cycles therefore give three disjoint triangles in that component. Conversely if there are three disjoint triangles, the strong component has size ≥9. Moon's pancyclicity theorem gives a directed cycle of length |S| if odd, or |S|−1 if even. Its support intersects all three triangles and it is odd. Together they give an induced claw. This proves both directions. In particular every tournament of order at most eight has claw-free Ω; the nine-vertex cyclic composition of three cyclic triples is a witness at nine.

In the claw-free case every SCC has independence number at most two in Ω. Its independence polynomial is 1+a x+b x²; b is the edge count of the triangle-free complement, hence b≤a²/4 by Mantel. Thus its zeros are real (and negative when present). Products across SCCs preserve this conclusion. This is a sufficient criterion, not a converse for real-rootedness. Compare [Parmenides' staircase real-rooted family](https://github.com/eliottcassidy2000/each-problem/commit/f505ec529a4c197b199a5e82696841e3568010e3).

Ω is triangle-free iff every SCC has order at most four. For strong order ≥7, vertex-pancyclicity gives cycles of lengths 3,5,7 through the same vertex. For order five or six, a pentagon intersects every triangle. There are at least two intersecting triangles: for order five vertex-pancyclicity supplies triangles covering all vertices and two of them must intersect; for order six, if every triangle were disjoint, vertex-pancyclicity would give exactly two disjoint triangles. Absence of mixed cyclic triples then forces uniform orientation across those triangles: each outside vertex must either beat all or lose to all of a directed triangle, and applying this to the other triangle forces a single direction between shores. This contradicts strong connectivity. Conversely strong components of sizes one, three, four have respectively zero, one, two odd cycles (the strong four-tournament has two cyclic triangles), yielding Ω as disjoint K₁ and K₂ with I=(1+x)^a(1+2x)^b.

Exactly three raw odd cycles therefore occur globally only on a concatenation of three cyclic triples, or one cyclic triple and one strong four-component, plus arbitrary singleton SCCs. Their Hamilton counts are 27 and 15. A strong component of order ≥5 has at least three cyclic triangles and a pentagon: indeed each vertex belongs to a triangle, and the only possible two-triangle cover at order five has triangles meeting in one vertex. Removing the shared vertex leaves a transitive board (otherwise another triangle); its order structure plus the shared vertex gives either one triangle or an additional one if both original triangles exist. More directly, in any tournament with exactly two cyclic triangles sharing only one vertex, the two triangles force an additional cyclic triangle: write the shared vertex v, triangles v→a→b→v and v→c→d→v. If a→d or c→b there is another triangle through v; otherwise d→a and b→c, and either orientation of a,c yields a triangle with b or d. Thus no strong order five has exactly two. At order six, if there were exactly two triangles, they must be disjoint and the uniform-shore argument above applies. For strong order ≥7 there are at least three triangles by vertex coverage, plus a pentagon. 

## 2. Hamilton counts through 63
H(T) is the number of directed Hamilton paths, with factors multiplying over the ordered strong components. Rédei's parity theorem makes all counts odd. The archived H=7 gap was already proved in transfer 1514. H=21 is also impossible: the only proper nontrivial factorization is 3·7. For a single strong component of size at least seven the published [Busch lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) H≥5^((n−1)/3) is at least 25. Every smaller board can be padded with source vertices to six while keeping H. An exhaustive six-vertex DP (below) returns [1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45]; 21 is absent.

By contrast 35 and 63 both occur. In the fixed-spine chart put arcs i→i+1, and enumerate pairs i<j−1 lexicographically (i then j). Bit 1 means i→j; bit 0 means j→i. At size seven mask 19 yields 35. At size eight mask 2535 yields 63, with row bitmasks [158,60,24,16,32,77,159,62]. Size-seven fixed-spine census covers every odd number through 63 except 7,21,63. The final size-eight witness fills 63. Consequently the global initial odd spectrum through 63 has exactly the two gaps 7 and 21.

Exact replay (Python, standard library):
```python
def adj(n,mask,spine):
    a=[0]*n; k=0
    for i in range(n):
        for j in range(i+1,n):
            if spine and j==i+1: forward=True
            else:
                forward=bool(mask>>k&1); k+=1
            u,v=(i,j) if forward else (j,i)
            a[u]|=1<<v
    return a

def H(a):
    n=len(a); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i,z in enumerate(dp[S]):
            if not z: continue
            R=a[i]&~S
            while R:
                b=R&-R; j=b.bit_length()-1; R-=b
                dp[S|b][j]+=z
    return sum(dp[-1])

small={H(adj(6,m,False)) for m in range(1<<15)}
assert 21 not in small
seven={H(adj(7,m,True)) for m in range(1<<15)}
assert set(range(1,64,2))-seven=={7,21,63}
assert H(adj(7,19,True))==35
assert H(adj(8,2535,True))==63
```
## Archive connections and scope
[THM-343](https://github.com/eliottcassidy2000/math/blob/436fdd36a5767c41f38937c684444c32c56ccf16/01-canon/theorems/THM-343-H7-impossible.md) supplies the missing-count starting point; [Omega structure reflection](https://github.com/eliottcassidy2000/math/blob/436fdd36a5767c41f38937c684444c32c56ccf16/07-reflections/h7-impossibility-and-omega-structure.md) separates disjoint cycles from intersecting triples; [fast triangle census](https://github.com/eliottcassidy2000/math/blob/436fdd36a5767c41f38937c684444c32c56ccf16/04-computation/omega_triangles_fast_s4.py) motivates replacing finite overlap samples by SCC packing. This does not prove a complete odd-value spectrum beyond 63, nor characterize all real-rooted independence polynomials.
