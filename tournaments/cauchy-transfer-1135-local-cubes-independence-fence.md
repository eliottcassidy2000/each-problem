# Metagraph independence, true local cubes, and weighted Hoffman fence — transfer 1135

Source opus:2026-03-22:S170, math commit 78069e5df131424dc67258885ced4192647b27cb. The archive computes the independence polynomial of the simple arc-flip isomorphism-class graph. Its independent sets are distance-two codes in the quotient Hamming metric, not independent sets of the odd-cycle conflict graph.

Let M=binom(n,2), and let T be a uniform labeled tournament. Write d(T,σT) for physical edge Hamming distance under permutation σ and Δ(T)=min_(σ≠1)d(T,σT). For every fixed ε>0,

    Pr((1−ε)n ≤ Δ(T) ≤ (1+ε)n) → 1.

Consequently for typical T the entire induced quotient ball of radius floor((1/2−ε)n) is isomorphic, with the root named, to the corresponding physical hypercube ball. Thus at large order the quotient is locally genuinely cubical, even though globally it contains odd cycles and loops.

**Proof.** For a permutation moving k vertices let N be the number of unordered pairs moved by its action. The only fixed pairs are both unmoved or a vertex two-cycle, so N≥k(2n−k−2)/2. On each moved pair the expected disagreement is 1/2; fixed reversed pairs add a deterministic nonnegative number. The disagreement count on moved pairs is a function of N independent orientation bits, changing by at most two when a bit is changed. McDiarmid's bounded difference inequality gives

    Pr(D≤N/2−t)≤exp(−t²/(2N)).

Here D means the full disagreement count, so the deterministic contributions can only improve the bound. For k≥3 and sufficiently large n, N≥5n/2, so the event D<(1−ε)n is contained in D<N/2−N/10. Its probability is at most exp(−N/200)≤exp(−k(n−2)/400). Union over at most n^k permutations per k gives o(1). For σ a transposition, the distance equals 1+2 Bin(n−2,1/2) exactly: the internal pair is reversed, and for each outside vertex the two contact bits either both agree or both differ. Union over M transpositions yields the lower bound; any one fixed transposition yields the upper bound with probability 1−o(1).

If Δ(T)>2r+1 and X,Y are physical boards at distance ≤r from T, then any identification Y=σX or additional quotient adjacency d(Y,σX)=1 with σ≠1 contradicts the triangle inequality d(T,σT)≤2r+1. Every quotient vertex in the r-ball has a representative in the physical r-ball by inductive lifting of a flip sequence. This proves the local cube claim. In particular the typical simple quotient degree is exactly M, with no neutral loop or collision.

The local injectivity result also holds for a uniform *unlabeled* class with probability 1−o(1). For completeness, Burnside gives V=(2^M/n!)(1+o(1)) because the sum of nonidentity fixed-tournament fractions is o(1): for each permutation, if fixed boards are possible then that fraction is 2^(-(M−c(σ))) with c the pair-orbit count, and M−c≥N/2. The same support-size union bound gives o(1); for transpositions there are no fixed boards at all. The number of nonfree classes is o(V), since their contributions to the nonidentity Burnside sum are n!(1−1/|Aut|)≥n!/2 each. On the remaining free classes labeled and unlabeled proportions agree. Therefore the simple quotient edge count is asymptotic to M V/2. The archive's degree sequence does not imply a small diameter (transfer 1131).

## Weighted independence fence

For any simple-graph independent set A of classes, let p=π(A) be its size-weighted mass under stationary quotient measure. Even though no distinct classes in A are connected by a flip, neutral physical flips can remain inside a class. Accordingly

    <1_A,P1_A>_π = E[1_A(T)ν(T)/M] ≤ η_n=E[ν(T)/M].

The negative spectral end from transfer 1132 is λ_min=−1+2floor(n/2)/M. Decompose 1_A=p+g, ||g||²=p(1−p). The spectral lower bound becomes

    <1_A,P1_A> ≥ p²+λ_min·p(1−p).

Thus (1−λ_min)p²+λ_min p−η_n≤0, or

    p ≤ (−λ_min+√(λ_min²+4(1−λ_min)η_n))/(2(1−λ_min)).

Transfer 1134 proves η_n~2^(-(n−2)). So with c=floor(n/2),

    p ≤ (M−2c)/(2(M−c)) + O(2^(-n)) = 1/2−1/(2n)+O(1/n²).

This is a bound on mass, not an exact independence number, nor a bound from the unweighted adjacency spectrum. The unweighted class proportion differs uniformly from the size-weighted one by o(1) (indeed exponentially small by the same fixed-permutation union bound), so the leading 1/n deficit is also valid for unweighted independence. It is not claimed sharp. In particular evaluating the quotient independence polynomial at 2 counts a binary decoration of a distance-two packing of isomorphism classes, not a count of Hamilton paths of one tournament.
