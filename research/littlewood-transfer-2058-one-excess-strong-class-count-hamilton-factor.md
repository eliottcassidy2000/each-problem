# Transfer 2058 — exact one-excess strong tournament classes, self-converse sector and cyclic module Hamilton factor

Source: [monad-compute S5](https://github.com/eliottcassidy2000/math/commit/50d183c6b52607f113f0d1d2ce9317205efc955d) closes the old c3≤10 population at n=13. This session extends the [S4 triangle-excess shape theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6756c7e646f6fbd433f1f5792465df0192bb0a35) to the entire first nonminimum *isomorphism-class* shell at all n, rather than repeating score counts or the finite H21 obstruction.

## 1. Width-state transfer gives exact sorted-label count

Let Δ=c3−(n−2)=1. By S4, on the score-sorted order exactly two consecutive proper cuts j,j+1 (2≤j≤n−3) have ascent count a=2; all others a=1. Every ascent arc i→k gives interval [i,k); interval start/termination across cuts is reversible and determines the board. Width two has two states: S, both active intervals have same start; D, distinct starts. At a vertex we may terminate at most one interval from each distinct start (no repeated arc), keep the rest active, then open as many new intervals as needed for the next width. Choices among repeated starts are indistinguishable until their endpoints differ; thus the following transfer directly counts every distinct ascending arc bank once:
  1→1: 2 (keep, or end and reopen)
  1→2: row [1,1] in S,D order (end/reopen2, keep and open1)
  2→2: matrix [[1,1],[1,3]] (S: keep both, or end one/open one; D: end both/open2, or keep both or end either/open1)
  2→1: column [1,3].
First and last cut have width1. Three special transitions contribute [1,1] [[1,1],[1,3]] [1,3]^t=14; the other n−5 internal transitions each contribute2. Hence **14·2^(n−5)** labelled boards in sorted order per j, independent of position. The scores are guaranteed by the intervals and strict Landau ensures strength.

## 2. Burnside removes the actual ties

The scores have precisely a tie triple at j,j+1,j+2. In addition there is a low-end pair if j>2 and high-end pair if j<n−3. All others are unique (two extremes at n=5 are singles). Write ε=1_(j>2)+1_(j<n−3). Only permutations in G=S3×(S2)^ε can preserve the named score vector. Isomorphism classes at this score are exactly these orbits, and their stabilizers are the full automorphism groups. Nonidentity ordinary automorphisms have odd order, so the only possible nonidentity fixed permutations in G are the two cycles of the triple. Fixing one means that trio is cyclic and every exterior vertex has uniform adjacency to it. Any ascending exterior-trio arc would force three arcs crossing the adjacent exterior cut, contradicting width1. Therefore all such external arcs point downwards. The remaining exterior ascent intervals must partition the ordered n−3 exterior vertices from one endpoint to the other; every partition gives a single crossing on both internal triple cuts. The cyclic triple contributes another unit crossing on each of the two cuts, in either of its two orientations.

Thus each triple cycle fixes exactly 2·2^(n−5) boards. Burnside:
  U_j=[14·2^(n−5)+2·2^(n−4)]/(6·2^ε)=3·2^(n−5−ε).
Of these, U_j/3 have group C3 (label orbit size |G|/3) and 2U_j/3 are rigid. There are no other groups because odd automorphisms of the tie blocks are exactly these cycles. Summing j gives exact ordinary class counts
  U(5)=3, U(6)=6, U(n)=3(n−2)2^(n−7) for n≥7.
One third in each order is C3, two thirds rigid. In particular at n=11, U=432 plus 128 Moon-minimal classes (their 2^(n−2) sorted interval partitions have free action of the two endpoint pair swaps, giving 2^(n−4) classes for n≥4) gives 560, reproducing the S4/S5 c3≤10 census by a direct all-length formula. At n=5 the distinct score vector is (1,2,2,2,3); no n<5 has excess1.

## 3. Self-converse class count, exact reflection pairing

Converse reverses the sorted-score profile and maps j→n−j−1. A self-converse class requires odd n and j=(n−1)/2. In this case an anti-isomorphism must interchange the exterior score shores and act on the triple by a transposition (any anti-isomorphism fixes at most one vertex; it cannot have a 3-cycle because its odd power would fix all three). On exterior endpoint tie pairs the two bijections from one end to the other must be inverses (square is ordinary automorphism, acts trivially on size2 groups); all other marks are forced. Thus number of possible anti-permutations is 3 for n5, 6 for odd n≥7, and each is conjugate within G to sorted reflection R(i)=n+1−i. As in ordinary stabilizer-resolved Burnside, each self-converse class contributes exactly |G| labelled anti-fixed pairs, regardless of aut order.

For R-fixed ascending banks, count left half up to the last cut before center. The two partial states S,D occur 2^(j−2) times each. At center, S (equal starts) cannot both terminate there or both pass to the reflected same endpoint, because that would duplicate an arc. Exactly one terminates and the other passes, unique. D (distinct starts): both terminate (1), one terminates (2), neither terminates (2 possible involutive matchings of starts to reflected ends). These choices fully determine the right half by reflection. Thus each anti-map fixes (1+5)2^(j−2) boards. Of these the C3-stabilized ones have the two cyclic orientations and a reflection-symmetric exterior minimum partition; the latter freely chooses one separator per reflected pair among n−5 exterior internal vertices, giving 2^((n−5)/2). Exact self-converse counts are therefore
  SC(5)=3, SC even=0, SC(n)=3·2^((n−7)/2) for odd n≥7,
again with one third aut=C3 and two thirds rigid. This counts classes, not marked copies or all self-converse strong tournaments.

## 4. Exact Hamilton factor in the nonrigid sector

The cyclic trio in every aut3 class is a literal module, not merely a score tie. The unique ascending exterior arc crossing its position governs all visits. Between two visits to the module, a directed path must leave to the lower exterior shore and reenter from the upper shore. It must therefore use the unique ascending arc crossing that shore cut. Since no Hamilton path can use an arc twice, it visits this module at most twice in distinct maximal consecutive runs.

Let A count one-run skeletons (replace module by one marker), and B count two-run skeletons (replace the two distinct nonempty runs by ordered markers). Both skeleton counts are independent of module size and internal orientation. Replacing the module by a transitive k-site chain gives
  H(TT_k)=A+(2^k−2)B,
because any nonempty ordered split between two transitive paths gives exactly one internal path for each subset. For C3 the full path count is3, and its six nonempty ordered splits into singleton and pair each have one path per part. Hence the actual C3-module count is
  H(C3)=3A+6B=3H(TT2).
The TT2 replacement has one ascent crossing each sorted cut and is itself a strong Moon-minimal board of order n−1. This is stronger than the divisibility H≡0 mod3 from automorphisms acting freely on paths: it gives a literal strong minimum-triangle witness for the quotient. It also proves no prime height occurs anywhere in the nonrigid first-excess sector, although no assertion is made for the rigid sector.

## 5. Exact replays and review

Independent interval, group and reflection enumeration by reviewer through n=11 agrees with all formulas; independently checked Hamilton factor and physical module replacement. A second exact chart generator ran 25102 sorted boards through n12. Table total=[ordinary,ordinary Aut3,self-converse,self-converse Aut3], bcount=labelled sorted charts across all j:
```json
[{"n":5,"total":[3,1,3,1],"bcount":14},{"n":6,"total":[6,2,0,0],"bcount":56},{"n":7,"total":[15,5,3,1],"bcount":168},{"n":8,"total":[36,12,0,0],"bcount":448},{"n":9,"total":[84,28,6,2],"bcount":1120},{"n":10,"total":[192,64,0,0],"bcount":2688},{"n":11,"total":[432,144,12,4],"bcount":6272},{"n":12,"total":[960,320,0,0],"bcount":14336}]
```
Additional exact subset path DP on 321 physical (exterior partition,position) cards through n10, with all H3=3H2:
```json
[{"n":5,"lo":15,"hi":15,"heights":[15]},{"n":6,"lo":27,"hi":27,"heights":[27]},{"n":7,"lo":45,"hi":51,"heights":[45,51]},{"n":8,"lo":75,"hi":99,"heights":[75,81,87,99]},{"n":9,"lo":135,"hi":195,"heights":[135,147,153,159,195]},{"n":10,"lo":225,"hi":387,"heights":[225,243,255,261,267,273,291,297,303,387]}]
```
To replay the counts without any isomorphism heuristic, generate all interval banks with open-start multisets. At vertex v, choose a subset of distinct open starts to end at v (remove exactly one occurrence of each); append a_v−remaining_size copies of v if nonnegative; continue until n and verify no open starts. For each bank add number of ordinary fixed permutations in G to ordinary Burnside total; add number of anti-fixed permutations gR for g in G when j central to anti total; divide by |G|. For aut3 split, restrict each sum to boards with exactly three ordinary fixed permutations. This directly replays the listed integer counts. The path DP uses h(S,v)=Σ_(u→v,u∈S\{v}) h(S\{v},u), initialized at singletons, and H=sum at full S. To construct the nonrigid module charts, choose arbitrary exterior subset of internal vertices as spine separators, insert C3 or TT2 at j, retain all exterior ascending spine arcs, and let all other cross arcs descend.

Three archive lenses: [literal orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). [Nemenyi's SCC jump factorization](https://github.com/eliottcassidy2000/each-problem/commit/26ac35ed2bcffc88e57b4c3a742448ca39584592) separates the named runs before multiplying; here the single cross arc caps the number of runs. The [Busch strong minimum theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) underlies Hadamard's separate rooted factor minimum construction. No claim on Δ≥2 or unrestricted Chan–Pak.
