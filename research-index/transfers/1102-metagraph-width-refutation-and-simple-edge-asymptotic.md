# Pass 1102 — Metagraph width is not Pascal width; the simple edge count has a sharp first correction

Source [Kind-Pasteur March 22 S20bu](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227), index 838/raw 839. This session inventories G_n and extrapolates its width as binom(n−2,floor((n−2)/2)), identifying the maximum number of equal Hamilton values with the width of a reachability poset, and suggests simple edge density approximately 2/n. These are separable questions; both extrapolations fail. The same session's 1,5,30,290 edge sequence uses ordinary tournament isomorphism, one edge per distinct pair of classes connected by a single arc reversal, excluding loops. That is the convention below.

## 1. Two widths already disagree at six vertices

Let G_n be the above simple undirected graph. Give every edge with unequal Hamilton counts the direction from lower to higher H, and exclude equal-H edges when forming the strict reachability poset P_n. This is a DAG by definition, not a theorem about all physical flip orientations. Equal-H classes are an antichain, but a larger antichain may use many values.

Exact census by signed vertex-permutation orbits, subset-DP Hamilton counts, strict transitive closure and bipartite maximum matching (Dilworth):
```
n | vertices | edges | max equal-H level | reachability width | equal-H edges
3 |    2     |    1  | 1                  | 1                  | 0
4 |    4     |    5  | 2                  | 2                  | 0
5 |   12     |   30  | 3                  | 3                  | 1
6 |   56     |  290  | 6                  | 9                  | 15
7 |  456     | 4086  | 15                 | 35                 | 136
```
At n=6 the largest equal-H level is H=15; at n=7 it is H=91. Thus even interpreting "width" as a largest single level, the Pascal prediction 10 at n=7 is false (15 actual). The reachability interpretation already fails at n=6 (9 rather than 6).

Explicit antichain of nine six-site orbit-minimum masks [314,154,140,24,147,81,178,72,28] in lexicographic upper-triangle order, bit 1 reverses i→j; their H values [15,29,15,23,23,23,15,15,23]. The matching computation certifies width nine, and direct reachability checks verify pairwise incomparability. At n=7 an antichain of 35 has orbit minima:
```
792,4654,665,292,819,1650,1078,677,550,565,296,316,5619,664,272,184,610,1196,
1075,675,4715,1394,613,1521,570,700,822,306,1269,1395,309,1388,369,352,745.
```
Replay: construct every signed permutation map from upper-triangle bit masks, visit the orbit of the least unassigned mask. For each resulting representative compute H by DP; its neighbors are distinct orbit IDs of one-bit masks except itself. Sort by descending H and union reachability sets strictly uphill. Turn the transitive closure into a bipartite graph with an edge from left i to right j iff i reaches j. Width is number of classes minus maximal matching size (47,421 at n6,7). The explicit antichain comes from left vertices reachable in an alternating matching search but not reachable on the right copy. Counts use all 2^21 labels at n=7 and not merely sampled classes.

The eventual contradiction is much stronger. Let A_n be the number of classes and μ_n=n!/2^(n−1). Uniform labeled H satisfies Var(H/μ_n)=2/n+O(n^−3), and uniform classes differ in TV by an exponentially small amount (see [marked Burnside](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md), [path forest expansion](https://github.com/eliottcassidy2000/math/blob/56ded0d653f88077c628a5d582601bd3477108cb/research/random_tournament_hamilton_paths_triangle_fourier_expansion_20261213.md)). Chebyshev places a fixed positive fraction of classes in an H interval of length O(μ_n/sqrt(n)). Pigeonhole over integer heights gives for both widths
```
width ≥ max equal-H level ≥ c A_n sqrt(n)/μ_n
      = Ω( sqrt(n)·2^(binom(n,2)+n−1)/(n!)² ).
```
This is superexponentially larger than the claimed middle binomial of n−2. It is not a sharp asymptotic for width, and does not estimate the largest Hamilton atom from below sharply.

## 2. Simple metagraph edge count: the rare-twin correction

Put M=binom(n,2), A=A_n. The following is for **distinct simple edges**, not counts of arc-marked flip pairs nor a weighted quotient adjacency spectrum:
```
|E(G_n)| = (A M/2) [1−2^(−n+2)+O(n^8 2^(−2n))].
```
Thus average simple degree is asymptotic to M, with the first relative correction from literal twins, and graph density is asymptotic to M/A, not 2/n. This is an asymptotic resolution of the source's keystone edge question, not an exact all-n formula for the simple quotient.

Proof. Start with the M physical arc flips at a labeled T. Call L(T) the number returning to its own isomorphism class. Write C(T) for the number of additional flips discarded when several remaining flips reach the same other isomorphism class (so deg([T])=M−L(T)−C(T) exactly).

A pair {u,v} is a twin if every other vertex sees u and v identically. Swapping its two labels reverses just their mutual arc, so each twin pair gives a loop. With independent uniform arcs the probability a specified pair is twin is exactly 2^(−(n−2)). A transposition swapping vertices u,v has Hamming relabeling distance 1+2r, where r is the number of external vertices seeing the pair differently. Thus it can give a distance-one relabeling exactly in this twin case.

The remaining near-relabelings are negligible. If σ is neither identity nor a single transposition, the probability that d_H(T,σT)≤2, summed over all such σ, is O(n^8 2^(−2n)). To prove this, for fixed σ trace its signed pair orbits. If at most two comparisons disagree, there are at most 1+M+binom(M,2)=O(n^4) choices for the failure locations. On each pair orbit, specifying these locations and its starting orientation propagates all orientations, with end consistency possibly impossible. Hence at most 2^o boards for each pattern, where o is the number of unsigned pair orbits. The normalized weight is ≤O(n^4)2^(−loss), loss=M−o.

For support s, all but at most s/2 touched unordered pairs (swapped diameters from 2-cycles) lie in orbits of length≥2, so loss≥s(2n−s−2)/4≥s(n−2)/4. For s≥9, sum this bound with at most n^s permutations, obtaining a negligible large-support tail even after the n^4 factor. At s≤8, if a permutation is not identity or a transposition its vertex-cycle defect is at least two. Fixed-to-moved pairs alone lose D(n−s) freedoms, and D=2 requires s≤4. This yields O(n^8 2^(−2n)) for the entire near-relabeling event bank.

Consequently E_label[L]/M=2^(−n+2)+O(n^8 2^(−2n)), since a non-twin loop would require one of those exceptional relabelings. Distinct flip collisions imply the same exceptional event: if σT^e=T^f for distinct arcs e,f then σT differs from T on either zero or two arcs, and σ is not identity. A transposition has odd Hamming relabeling distance, so cannot be the witness. Thus C(T)≤M·1_exception, and its label expectation/M is of the smaller order.

Transfer the bounded observable deg/M to uniform **class** sampling. Ordinary Burnside gives E_label(|Aut|−1)=O(n^3 2^(−2n)), so by orbit-stabilizer the total variation between the labeled class distribution and uniform classes is at most that order. It is absorbed in the remainder. The handshake lemma completes the claimed simple edge count. In particular no unjustified substitution of marked edge orbit counts for distinct neighboring class pairs is involved.

## 3. Where the Wallis fraction actually belongs

The source's f(n)=binom(2(n−2),n−2)/4^(n−2) is exact for the probability that the two named endpoints of a reversed arc have net-zero *combined score transfer under an appropriate sorted/bucket observer*, not the asymptotic probability that an unrestricted flip is a loop in the ordinary unlabeled quotient. The exact loop probability above is exponentially small to leading order, not n^(-1/2). One can get the displayed central binomial from equality of two independent Bin(n−2,1/2) external win counts; equality of these counts is far weaker than actual identical external orientations. More precisely ordinary score-multiset preservation of a single reversal requires the tail's outdegree to exceed the head's by exactly one (the two scores swap), giving that same Wallis probability, while an actual class loop is only a subset. Thus the arithmetic identity is useful in the correct observer but cannot determine distinct graph edges.

The H-adjacent strict DAG also cannot establish an always-unique source or sink without a genuine graph argument. For example orienting by H makes all decreases absent tautologically; there can be incomparable levels as the finite census demonstrates. The ordinary tiling fiber H/|Aut| has already been proved through orbit-stabilizer for **every** order, not by extrapolating a six-vertex test.

Archive lenses:
- [Riemann's sign-twist Burnside metagraph spectrum](https://github.com/eliottcassidy2000/math/blob/88d56d5a804aa3b767b7de40adc3992de29db6c2/05-knowledge/results/riemann_tournament_sign_twist_burnside_metagraph_spectrum_20261211.md) is a weighted quotient operator, distinct from the simple edge count.
- [Gauss directed class cycle/path exact asymptotic](https://github.com/eliottcassidy2000/math/blob/88d56d5a804aa3b767b7de40adc3992de29db6c2/05-knowledge/results/gauss_directed_class_cycle_path_exact_asymptotic_20261212.md) keeps actual class realizations and helps separate aggregate weights from integer structure.
- [Hadamard relabel distance and isotropic orbits](https://github.com/eliottcassidy2000/math/blob/88d56d5a804aa3b767b7de40adc3992de29db6c2/research/hadamard-crypto201-tournament-relabel-distance-and-isotropic-orbits.md) suggests reading a rare near-automorphism as an actual displacement, rather than treating all fixed score classes as identical.

New results: first simple-edge density correction, strict-width counterexamples and superexponential lower bound. Next exact target: classify the defect-two near-relabelings and compute the first subleading simple-edge correction, where duplicate neighboring classes actually enter; this cannot be read from an ordinary Burnside count alone.
