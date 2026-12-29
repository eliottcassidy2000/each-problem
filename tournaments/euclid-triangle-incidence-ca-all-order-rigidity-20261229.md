# Triangle-incidence tournament cellular automata: complete rigidity at every order

Transfer 562, frozen archive index 4273, mac-mini July 19 S132. [Source and full historical census](https://github.com/eliottcassidy2000/math/commit/9972ea471452241aedbb546e75a553baef8a0bc3). This closes the precise finite analogue in that session at *all* orders, not the ordinary Dixmier conjecture in an unrelated category.

Let T be a labeled n-tournament. For each arc e let c_T(e) count directed triangles containing it. For a Boolean rule f:{0,...,n-2}→{0,1}, define F_f(T) by reversing precisely the arcs with f(c_T(e))=1, simultaneously. Let H(T) count directed Hamilton paths.

**Theorem.** For n≥5, F_f is bijective iff it preserves H pointwise iff f is constant. At n=4 the four rules with f(1)=f(2) satisfy both conditions; at n=2,3 every rule does. Thus the global all-order rule class is exactly identity/converse (if a single f on all nonnegative integers is required to work at every n). No equivalence for arbitrary equivariant maps is claimed.

## Proof
Complementing f postcomposes with global converse. Converse preserves H and is bijective. First suppose the values of f on positive incidence counts are not all equal. Choose k in [1,n-2] with f(k)≠f(1). Build three nonempty transitive blocks A,B,C of sizes 1,k,n-1-k, with A→B→C→A. Internal arcs have zero directed-triangle incidence. Each cross arc has incidence exactly the size of the opposite block. Because the three cross flip bits are not all equal, the three-cycle quotient becomes transitive: precisely the two uniform flip vectors preserve its cyclicity. Internal blocks remain transitive whether flipped or not. Hence the whole output is transitive. Every transitive output has a transitive input (the rule on all zero-incidence arcs is either identity or converse), so F_f is not injective. Also H(T)≥3: the directed triangle has three Hamilton paths, and each path can be extended by inserting the other vertices one at a time. Insertion is always possible in a tournament: prepend if the new vertex beats the first; append if the last beats it; otherwise some consecutive pair straddles the transition from beating the new vertex to losing to it. Distinct starting paths yield distinct final paths because the relative order on the triangle survives. The output has H=1, proving nonpreservation.

It remains to assume all positive incidence counts have the same flip bit. Up to complement, besides the constant rule the only case is f(0)=1 and f(k)=0 for k>0. Call this Z. There is a five-site collision: encode arc i→j (i<j) by bit 1 at its lexicographic pair index starting at zero. Masks 25 and 57 both map by Z to mask 249. Their Hamilton path counts are respectively 9 and 11, while the common image has 11. Equivalently, with pair order 01,02,03,04,12,13,14,23,24,34, the masks are the sums 1+8+16, 1+8+16+32, and 1+8+16+32+64+128. The following replay verifies the values. At any n≥5 take ordinal sum of these two boards with the *same arbitrary* tournament R on n−5 sites. No cross arc belongs to a triangle; all reverse under Z, and Z acts componentwise. Thus the outputs coincide, and H of an ordinal sum is the product (a Hamilton path cannot return across the one-way seam). Since H(R)>0, the unequal H counts remain unequal. In particular at least 2^binom(n−5,2) separate unordered collision pairs exist on a fixed partition, and at least that many input boards have incorrect H.

At n=3 every transitive board has zero incidence throughout and every directed triangle has incidence one throughout, so each of the two strata is preserved bijectively. At n=4 the differing-positive case is excluded by the same three-block proof. The zero-only rule takes transitive and one-cycle-plus-singleton boards to their respective strata by reversing all zero arcs. On a strongly connected four-tournament (the unique isomorphism type, as follows from score vector 1,1,2,2 and a directed triangle plus its fourth vertex), the single zero arc joins two vertices with identical orientations toward the other two. Flipping it is just swapping those two vertices, leaves the triangle-incidence pattern unchanged on all other arcs and is an involution preserving H. The complete small census below independently verifies the boundary cases.

## Reproducible check (Python, no dependencies)
```python
from itertools import combinations, permutations
for n in range(2,6):
    E=list(combinations(range(n),2))
    I={e:i for i,e in enumerate(E)}
    def arc(m,i,j):
        return bool((m>>I[tuple(sorted((i,j)))]&1) ^ (i>j))
    def H(m):
        return sum(all(arc(m,i,j) for i,j in zip(p,p[1:])) for p in permutations(range(n)))
    def counts(m):
        out=[]
        for i,j in E:
            a,b=(i,j) if arc(m,i,j) else (j,i)
            out.append(sum(arc(m,b,k) and arc(m,k,a) for k in range(n) if k not in (a,b)))
        return out
    ee=list(range(1<<len(E)))
    h=list(map(H,ee)); c=list(map(counts,ee))
    for f in range(1<<(n-1)):
        out=[m^sum(1<<k for k,t in enumerate(c[m]) if f>>t&1) for m in ee]
        expected=(f in (0,(1<<(n-1))-1)) if n>=5 else (n<4 or f in (0,1,6,7))
        assert (len(set(out))==len(ee))==expected
        assert all(h[m]==h[out[m]] for m in ee)==expected
        if n==5 and f==1:
            assert out[25]==out[57]==249 and (h[25],h[57],h[249])==(9,11,11)
```
Independent integer subset-DP replay covered 16,932 rule-board evaluations (n2:4,n3:32,n4:512,n5:16384). Rule image sizes at n5 in mask order 0..15: 1024,784,424,264,424,544,624,864,864,624,544,424,264,424,784,1024.

## Cross-links and limits
* The previous [binary Keller fiber theorem](https://github.com/eliottcassidy2000/each-problem/commit/e265cd7051c9b1e957313edc60a2504c0339f5b5) corrects the archive’s characteristic-2 language: generically a purely inseparable degree-two field extension, not birational despite single geometric points and Mersenne exceptional fibers. Its exact histogram was already proved in transfer 560.
* [THM-1315 correction](https://github.com/eliottcassidy2000/each-problem/commit/c397cd65dbcc91889e4aae59d033ee05f085ace0) gives actual missing curve in characteristic zero, so the repeated assertion of surjectivity in S132 is false. No contradiction with the valid Keller counterexample.
* [Three-block lower bound](https://github.com/eliottcassidy2000/each-problem/commit/eb6184336d1090c20c80842b3c0a0c414d07e246) is a complementary peer result: here a three-block quotient serves as an exact rule detector rather than a Hamilton extremum. The 3→5 transition is literal: order three allows independently reversing the two incidence strata, order four forces the two positive bits equal, and order five forces the zero bit equal too.
* The source’s 89 inverse coefficient and Mersenne fiber counts are numerical echoes, not an argument for this rigidity. The LRC far-duty conjecture and ordinary Jacobian/Dixmier problems remain separate.
