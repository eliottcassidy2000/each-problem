# S263: exact invariant Eulerian cut-cycle ranks at all orders and cycle types

Source [opus S263](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92). First distinguish two graph meanings: Eulerian means all degrees even; Royle-even means all automorphisms reverse an even number of reference-oriented edges. The latter class count equals tournament counts, but it is NOT the former. S263's GF2 rank formulas concern Eulerian graphs. We can close every cycle type and even-order intersection exactly, including the extra even-edge-count restriction relevant to the Petersen binary critical register.

Let g∈S_n have vertex cycle lengths ℓ_i, i=1..k, o odd cycles, c pair orbits. The unordered pair permutation module W=F2^{binom(n,2)} has invariant dimension c. Let ∂ record degrees mod2, K=ker∂ cycle space (Eulerian masks), and C=im ∂^T cut space.

## Exact parity rank on invariant masks

The invariant vertex parity vectors are constant on each vertex cycle. Use these k coordinates. A pair orbit internal to a vertex cycle has parity column zero if it is not the antipodal orbit; for an even ℓ_i the antipodal orbit has parity e_i. A cross orbit between cycles i,j contributes ℓ_j/gcd(ℓ_i,ℓ_j) neighbors at each vertex i, and ℓ_i/gcd(ℓ_i,ℓ_j) at each vertex j. Thus mod2 it gives e_i+e_j if their 2-adic valuations agree, and e_j at the **larger** valuation otherwise (reverse notation if i is larger). All even-cycle parity coordinates are independent thanks to antipodal pairs, and on the odd cycles every column either pairs two odd cycles or vanishes. The odd-odd columns span the sum-zero subspace if o>0. Therefore
rank(∂|W^g)=k−1_{o>0},
dim K^g=c−k+1_{o>0},
**Fix_Eulerian(g)=2^(c−k+1_{o>0}).**
This works at every n, including even n with all cycles even, which is the precise missing case in the archive. When all vertex cycles are odd, Fix_tourn(g)=2^c=2^(k−1) Fix_Eulerian(g). This is an equality of fixed counts, not the Royle-even theorem. In odd n at least one odd vertex cycle exists, so the archived Eulerian count is indeed correct for all permutations.

## Exact cut interaction, including even n

A cut represented by a vertex vector x is invariant iff gx=x or gx=x+1. The second option is possible iff all vertex cycles are even, when alternating values around each cycle give a solution. Quotient constant vectors:
dim C^g = k−1+1_{o=0}.
Together dim C^g+dim K^g=c for every cycle type. But their sum need not be direct. On the full vertex space, ∂∂^T=nI+J over F2. For odd n this gives C∩K=0, so invariant spaces split directly. For even n, a cut δx is Eulerian iff sum x=0. Fixed vertex vectors have sum the sum of choices on odd cycles. If o>0 (necessarily even), this is one nontrivial constraint, giving
dim(C∩K)^g=k−2.
If o=0 all genuinely fixed vertex vectors have even sum; an alternating solution of gx=x+1 has sum n/2 mod2. Hence
dim(C∩K)^g=k−1+1_{4|n}.
These dimensions are exact loss of uniqueness; since the two invariant dimensions add to c, they also equal the codimension of C^g+K^g in W^g. Globally at even n the intersection has dimension n−2 (identity permutation). This is the actual obstruction to a direct-sum chart, even though the fixed-count exponent identity persists.

## Refined even-edge-count Eulerian space

For the additional condition that the number of edges is even, each invariant coordinate's parity contribution is its pair-orbit length mod2. The extra row is independent of degree parity iff
o>0 AND [some odd ℓ_i≥3 OR o≥3 OR some even ℓ_i≡2 mod4].
Why: an internal odd-length cycle orbit has zero degree column and odd edge length if odd ℓ_i≥3; if o≥3, the three cross-odd-cycle orbits yield a zero degree sum with odd total length. If an even cycle is 2 mod4 and at least one odd cycle exists, its antipodal orbit has parity1 while an odd/even cross orbit has the same degree column and parity0. These three witnesses suffice.
Conversely if o=0, the edge-count parity functional is exactly the sum of degree parity coordinates at cycles of valuation1: the antipodal length ℓ_i/2 is odd precisely there, all non-antipodal internal orbit lengths even, and the cross-column check gives zero. If o=1 or2 without the three witnesses then every odd cycle is a singleton and every even cycle has size divisible4; only a possible pair of odd singletons has odd orbit length. Its parity is read from one odd degree coordinate. Thus the extra row is dependent in all remaining cases.
If ε is the indicator of that condition,
**Fix_even-edge Eulerian(g)=2^(c−k+1_{o>0}−ε).**
This recovers the even-weight Eulerian chart used in the Petersen critical-group factor, now at arbitrary permutations.

## Exact Burnside counts and asymptotic distinction

Using c=sum_i floor(ℓ_i/2)+sum_{i<j} gcd(ℓ_i,ℓ_j), cycle-type weight 1/z_λ, the counts of unlabelled Eulerian and even-edge Eulerian graphs are obtained by summing the respective fixed counts over ALL partitions. Exact table n | Eulerian | even-edge Eulerian | tournament (=Royle-even):
1 | 1 | 1 | 1
2 | 1 | 1 | 1
3 | 2 | 1 | 2
4 | 3 | 2 | 4
5 | 7 | 4 | 12
6 | 16 | 10 | 56
7 | 54 | 27 | 456
8 | 243 | 131 | 6880
9 | 2038 | 1024 | 191536
10 | 33120 | 16740 | 9733056
11 | 1182004 | 591002 | 903753248
12 | 87723296 | 43874204 | 154108311168
13 | 12886193064 | 6443096892 | 48542114686912
14 | 3633057074584 | 1816532025280 | 28401423719122304
Already n4 separates Eulerian3 from Royle-even4. The identity term in Eulerian Burnside is 2^(M−n+1)/n!, nonidentity terms are exponentially smaller: deficit from identity is (M−c)−(n−k)+(1−1_{o>0}); for support m, use M−c≥m(n−2)/4 and n−k≤m, yielding geometric decay even after n^m choices. At n>=3 the identity contributes half as much with the extra edge parity. Thus Eulerian class count asymptotic 2^(M−n+1)/n!, even-edge Eulerian half of this; Royle-even/tournament class count asymptotic 2^M/n!. Confusing these two even notions loses a factor 2^(n−1).

For all-odd vertex cycles, the marked twin fixed factor 2 binom(f,2) Fix_Eulerian(g) is correct (f fixed vertices): choose fixed ordered apex pair, require equal contact rows to all other vertex cycles, fixing every boundary direction as a common bit per cycle, apex orientation one bit; orbit count reduction by k−2 gives 2^(c−k+2). Equivalently it follows from contraction to a rooted tournament. This gives the same B_n as the [corrected gap analysis](https://github.com/eliottcassidy2000/proven-conjectures/commit/1b6bfb75a4725f47b9f134e512397110ef276a23), with residual T−B−2E twice the additional marked gap, asymptotically O(Z n^10 2^(−2n)); not a closed-form simple adjacency formula.

Three archive lenses: [S263 exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92), [even graph cut-cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [Petersen integral parity gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md). Both even notions and the weighted versus simple quotient distinctions are now explicit. No Chan–Pak conclusion.
