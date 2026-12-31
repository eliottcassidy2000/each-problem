# S532b: the counting-bit lower bound is not always achievable, and universal faces save order n log n fixed arcs

Actual [S532b source](https://github.com/eliottcassidy2000/math/commit/e6a178cdb60188b58936567a58af8afaf5219657) asks whether the coupling-gap counting lower bound is achievable by fixing arcs and varying the remainder. Define f(n)=minimum number of free edges in a labeled tournament face meeting EVERY isomorphism class. We give exact next values and a constructive asymptotic bound.

## Finite exact theorem
f(3)=1, f(4)=2, f(5)=4, f(6)=7. In particular the bit-count lower bound ceil(log2 A000568(6))=6 is strictly unattainable (56 classes). The n=5 bound ceil(log2 12)=4 is attainable.

Any universal face must contain a transitive tournament. Relabel it to the standard forward linear order, so every fixed edge is forward and the face is precisely the set of reversals of subsets of a named free edge set M. Thus it suffices to enumerate M (NO enumeration of alternative frame orientations), and collect the orbit classes of masks x subset M. At n=5 exactly one 4-free-edge normalized face suffices: zero-based free edges 02,04,13,24. At n=6 no six-free-edge normalized face suffices; exactly one seven-free-edge normalized face does: 02,04,05,13,15,24,35. All n=5 and n=6 orbit classes counted independently (12 and 56).

Reproducible exact pseudocode:
```
edges = list(combinations(range(n),2))
orbit = array of length 2^len(edges), initialized -1
class = 0
for x in 0,...,2^len(edges)-1:
    if orbit[x] != -1: continue
    for p in all n! permutations:
        y = relabel_tournament_mask(x,p)  # x=0 is standard forward
        orbit[y] = class
    class += 1
for k from ceil(log2(class)) upward:
    solutions=[]
    for M in all k-subsets of named edges:
        if number of distinct orbit[x] for x subset M == class:
            append M
    if solutions: report k,solutions; break
```
For literal mask relabeling, y_{i,j}=x_{min(p(i),p(j)),max(p(i),p(j))} XOR [p(i)>p(j)], for i<j. This exact integer algorithm was executed at n=5,6; orbit filling makes it inexpensive. The known n=3,4 tight values follow from the triangle and the [matching-frame theorem](https://github.com/eliottcassidy2000/each-problem/commit/04d64ec70edef574dbd34aafdc89783342caf14b).

## Constructive general asymptotics
A fixed frame F universality is exactly the assertion every n-vertex tournament contains a *spanning oriented copy* of its fixed arcs (the other edges can be arbitrary). Counting gives |F|<=log2(n!): a uniformly random labeled tournament contains a specified relabeled |F|-arc frame with probability 2^-|F|, so union over n! relabelings proves existence of a tournament avoiding it if |F|>log2(n!). Equivalently f(n)>=binom(n,2)-log2(n!), consistent with the class count.

Conversely every tournament on M vertices has a transitive induced subboard of size floor(log2 M)+1: choose a vertex, recurse in its larger in-/out-neighborhood and adjoin that vertex as endpoint. Induct on M (larger neighborhood has at least floor(M/2) vertices). For large n, choose k=floor(log2(n/log2 n)) and preassign disjoint k-vertex blocks, taking as many as can be removed before fewer than n/log2 n+k vertices remain. In every n-tournament choose a transitive k-set greedily and remove it until all these blocks have embeddings, then label leftovers arbitrarily. Fix only the within-block arcs to be transitive; all cross arcs free. This fixed frame is universal and contains
floor((n-ceil(n/log2 n))/k)*binom(k,2) = (1/2)n log2 n - O(n log log n)
fixed edges. Therefore the exact order of savings from the unrestricted hypercube is Theta(n log n):
```
binom(n,2)-log2(n!) <= f(n)
<= binom(n,2) - (1/2)n log2 n + O(n log log n).
```
For n>=5, even a complete maximum matching with 2^floor(n/2) states cannot exhaust all isotypes: at n=5 see A000568=12; for n>=6 the crude labeled count 2^binom(n,2)/n! already exceeds 2^floor(n/2) (check n=6 directly and use consecutive-order ratio 2^n/(n+1)>2). Thus the source's boundary interpretation is valid as a counting obstruction, but its minimum-bit achievability fails already at six, and the asymptotic leading coefficient of the fixed-arc savings is not determined by these estimates. This is not an assertion about LRC Fourier resonance.

Three archive lenses: [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [arc-count pigeonholing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21718-L21718), [literal 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md). Nemenyi's [principal-axis edit distance](https://github.com/eliottcassidy2000/each-problem/commit/a74952d5f89e4c1a26d6e4e1616ff12de57af6c2) and the [matching forest construction](https://github.com/eliottcassidy2000/each-problem/commit/04d64ec70edef574dbd34aafdc89783342caf14b) concern distinct covering and injection questions respectively. No Hamilton-extremal result.
