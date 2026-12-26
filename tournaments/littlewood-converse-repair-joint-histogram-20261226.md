# The converse-repair metagraph: exact two-matching histogram and quadratic distance scale

Archive pass 834/5413, chronological index 570, [Opus S90da](https://github.com/eliottcassidy2000/math/commit/c6f262541fa6ccfe8df811c1056952b32fc6bd76). The source distinguishes fixed converse classes and paired classes, computes flip-distance at orders 3–5, and proposes an erroneous Burnside formula. This note uses literal named matchings to obtain exact *joint* repair histograms, not merely class counts.

## Orbit count and the actual repair problem
If A is the number of isomorphism classes, F the number self-converse, and B the number of orbits after adjoining reversal, then B=(A+F)/2, F=2B−A. By Burnside F=(1/n!) sum_σ Fix(σ∘reversal), while B has the source's 1/(2n!) double sum. The paired classes number A−F and paired orbits number (A−F)/2. The source's observed fractions 1,1/2,2/3 are not decreasing. No number-field classification follows from the analogy.

Let T be a labeled tournament. Its class distance to the self-converse locus in the one-arc-flip metagraph equals the minimum number of arc flips to a labeled self-converse tournament. Every quotient path lifts sequentially by relabeling representatives at each step, so the two minima agree. Every self-converse tournament has an involutory anti-automorphism: an automorphism group of a tournament has odd order, since an involution would swap the ends of some edge and contradict orientation; Cauchy's theorem then excludes even order. If σ relates T to its converse, σ² is an automorphism, whence σ has order twice an odd number. Raise σ to that odd exponent. The resulting involution M has at most one fixed vertex (two fixed vertices would violate the reversed edge between them), exactly one at odd n.

Thus candidate M is a perfect matching of 2m vertices, with one possible extra fixed vertex. For E=binom(n,2), its induced action on unordered pairs has m singleton edges (the matching edges; reversal automatically correct there), and R=(E−m)/2 two-edge orbits. For each pair orbit, the anti-automorphism condition fixes the XOR relation of the two orientation bits. Choose a reference orientation i<j. If M sends edge e={u,v}, u<v, to f, the required xor is b=1 when M(u)<M(v), 0 otherwise. The failure bit is s_e XOR s_f XOR b. Let F_M be their count.

**Exact repair distance:** D(T)=min_M F_M(T). Each failed pair needs one flip, and choosing either edge independently suffices. All unmarked distances therefore reduce to an integer matching optimization on named arc pairs. Each fixed M has a repair neighborhood with exactly 2^F_M nearest labeled targets in its fixed locus (different matching loci may overlap).

## Exact joint histogram of two candidate matchings
For M,N form a multigraph whose vertices are physical unordered edges of K_n. For each two-edge orbit of M add a red edge, for N a blue edge, with bit label b as above. Each color is a matching. The multigraph has alternating paths, even alternating cycles (including two parallel edges), and isolated vertices. On a uniform tournament its vertex bits are independent fair bits.

A path with r red and s blue edges contributes to the joint probability generating function of F_M,F_N the factor
`((1+x)/2)^r ((1+y)/2)^s`.
Indeed every choice of path failure bits has exactly two vertex-bit preimages. A cycle with a red and a blue edges (a of each color) and parity ε = xor of its 2a edge labels contributes
`[(1+x)^a(1+y)^a + (−1)^ε(1−x)^a(1−y)^a]/2^(2a)`.
All choices of its failure bits have exactly two preimages iff the total xor equals ε, zero otherwise. An isolated vertex contributes 1. Components are independent, so multiply the factors. This is exact at all orders: retain only component lengths, end colors and holonomy bits after building the union, not any assumption of independent repairs.

Equivalently ε on a cycle is whether the corresponding composite vertex transport reverses the ordered endpoints after one circuit: the number of edges in that alternating cycle is even, so the xor of the orientation-preserving b bits equals the xor of the orientation reversals.

### Sharp covariance and hidden higher correlations
Let c be the number of common vertex matching pairs, a4 the number of alternating four-cycles in the union on **vertices** of M and N, and z=1 when they have the same fixed vertex, else 0. Then
`Cov(F_M,F_N)=(c(c−1)−a4+zc)/4`.
The only correlated individual red/blue failures have the very same two arc-variable vertices. Two common vertex pairs supply two common pair comparisons with matching labels, hence +2 per unordered pair of common matching pairs. An alternating vertex four-cycle supplies one common comparison with opposite label (the third matching of those four sites), hence −1. The adjacent-edge comparison shared by both involutions needs the same fixed center and a common matching pair, giving zc. This exhausts the possibilities: two disjoint physical edges can be exchanged by either of just two vertex bijections, and two intersecting physical edges must have their common point fixed. Two distinct constraints in any other component are independent. Alternatively differentiate the exact product above at x=y=1; only parallel cycles survive.

Example n=6: M=(01)(23)(45), N=(05)(12)(34) form a vertex six-cycle. The arc graph consists of three paths of one red and one blue each and one even-parity six-cycle. Hence
`E[x^F_M y^F_N] = [(1+x)^6(1+y)^6+(1−x)^3(1−y)^3(1+x)^3(1+y)^3]/2^12`.
Covariance is zero, but the joint law is not independent; the first interaction in the normalized-Taylor expansion is at degree (3,3). This is the repaired analogue of a small marginal register missing named higher correlations.

## Quadratic distance, not an asymptotic one-flip wall
For fixed M, F_M~Bin(R,1/2). Number L= n!/(2^m m!) of candidate matchings (same formula for odd n, the fixed point is marked). By union bound and Hoeffding,
`Pr(D≤R/2−t) ≤ L exp(−2t²/R)`.
A uniform tournament has D≥R/2−O(n^(3/2)√log n) with probability tending to one. This matches the following deterministic upper asymptotic: D≤R/2 for even n, D≤R/2+O(n) for odd. To see it, average F_M across all matchings. Any disjoint arc pair exchanged by M has two equally numerous endpoint bijections, with opposite b labels, so its average failure is 1/2. In the even case every comparison in F_M is disjoint. In the odd case exactly m comparisons use the unique fixed point. Their average is
`1/[n(n−2)] ∑_v [binom(d⁺(v),2)+binom(n−1−d⁺(v),2)]`
since the fixed vertex is uniform and each unordered pair of other vertices is matched with probability 1/(n−2). Thus this extra term is at most m, and the disjoint contribution m(m−1)/2 still averages exactly. These imply D/n²→1/8 in probability, and the maximum possible D/n²→1/8. The source's order-4/5 every-paired-class one-step repair cannot persist.

For counts, the union bound at t=R/2 or the exact probability of each zero-repair locus gives labeled self-converse fraction ≤L 2^(−R). The unmarked fraction is ≤n!L 2^(−R), by dividing the total labeled count by n! to bound the number of classes below. Hence both vanish exponentially on the n² scale without requiring monotonicity at every n. These are bounds, not the finer enumeration asymptotic.

## Exact census
Enumerate a representative per labeled orbit, using all vertex permutations to mark its orbit, and compute min F_M over all complete involutions. Also independently compare reversal to the orbit: d=0 iff self-converse. 48,918 representative/matching checks; all 2,131,016 labeled masks at orders 3–7 covered (sum of 2^3+2^6+2^10+2^15+2^21 = 2,131,016).
```
{
 "3": {
  "classes": 2,
  "classHist": {
   "0": 2
  },
  "labelHist": {
   "0": 8
  },
  "maxrep": {
   "mask": 0,
   "d": 0
  }
 },
 "4": {
  "classes": 4,
  "classHist": {
   "0": 2,
   "1": 2
  },
  "labelHist": {
   "0": 48,
   "1": 16
  },
  "maxrep": {
   "mask": 2,
   "d": 1
  }
 },
 "5": {
  "classes": 12,
  "classHist": {
   "0": 8,
   "1": 4
  },
  "labelHist": {
   "0": 704,
   "1": 320
  },
  "maxrep": {
   "mask": 2,
   "d": 1
  }
 },
 "6": {
  "classes": 56,
  "classHist": {
   "0": 12,
   "1": 36,
   "2": 8
  },
  "labelHist": {
   "0": 7040,
   "1": 23040,
   "2": 2688
  },
  "maxrep": {
   "mask": 72,
   "d": 2
  }
 },
 "7": {
  "classes": 456,
  "classHist": {
   "0": 88,
   "1": 308,
   "2": 58,
   "3": 2
  },
  "labelHist": {
   "0": 380416,
   "1": 1485120,
   "2": 229600,
   "3": 2016
  },
  "maxrep": {
   "mask": 268,
   "d": 3
  }
 }
}
```
Here mask bits are i<j lexicographic edge order (one means i→j). In particular n6 class distance histogram (12,36,8); n7 (88,308,58,2). Max at n7 is 3; one witness mask 268.
For each n=3..7 fix first M and scan every N; compute the colored component signature including parity (and verify covariance identity). Group equal signatures and independently enumerate every orientation-bit assignment for one representative per signature. Replay 14782608 tournament-pair cards over 18 joint signatures:
```
{"3":{"signatures":2,"matchings":3},"4":{"signatures":2,"matchings":3},"5":{"signatures":4,"matchings":15},"6":{"signatures":3,"matchings":15},"7":{"signatures":7,"matchings":105}}
```
Both marginals are the stated Bin(R,1/2). For a path of r+s edges multiply its unnormalized histogram by 2; for a cycle multiply binomial product by 2 if parity matches, else zero; for isolated variable use factor 2. The resulting integer product compared entrywise to brute enumeration.

Minimal replay sketch (Python; use group orbit enumeration for efficiency):
```python
from itertools import permutations
from collections import Counter
def chart(n):
    E=[(i,j) for i in range(n) for j in range(i+1,n)]
    ix={e:i for i,e in enumerate(E)}
    def cs(p):
        out=[]
        for i,(a,b) in enumerate(E):
            u,v=p[a],p[b]
            j=ix[tuple(sorted((u,v)))]
            if i<j: out.append((i,j,int(u<v)))
        return out
    inv=[p for p in permutations(range(n)) if
         sum(p[i]==i for i in range(n))==n%2 and all(p[p[i]]==i for i in range(n))]
    return E,inv,[cs(p) for p in inv]
def cost(x,C):
    return sum(((x>>i)^(x>>j)^b)&1 for i,j,b in C)
E,I,C=chart(6)
print(Counter(min(cost(x,c) for c in C) for x in range(1<<len(E))))
print(Counter((cost(x,C[0]),cost(x,C[-1])) for x in range(1<<len(E))))
```

## Archive and discussion links
* [Dyadic eight-vertex converse trace obstruction](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/tournament_dyadic_eight_vertex_self_converse_trace_obstruction_20261213.md): a specified involution defines a marked quotient, not a universal spectral classifier.
* [Petersen seam-code parity](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/m05-petersen-tournament-seam-code-and-seven-point-torsion-repair.md): the cycle xor is the actual obstruction, rather than an aggregate orientation sign.
* [Tiling staircase reflection and black twins](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/chanpak_tiling_viewpoint_20261123/LINES.md): do not conflate a single physical arc flip with the complement involution.
* [Peer rooted transfer counterexample](https://github.com/eliottcassidy2000/each-problem/commit/40da58287863fb368700d6d2d9c8848dba17c250): the isomorphism-class-only compression loses named boundary data; here two named candidate involutions reveal the joint constraints.

Next: identify the exact worst-case distance at 8 and larger orders, or sharpen the typical deficit below R/2 from the union-bound scale using the covariance/holonomy bank. No claim that pairwise joint statistics suffice for the minimum over all matchings; this is not a Chan–Pak proof.
