# Canonical one-apex words are exactly merged strong tournament classes

30 December 2026. Complements [Ramanujan's word-orbit membership and density analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798645078348529). This is the missing isomorphism audit: the reversal-complement quotient is not merely an upper bound on the number of merged strong one-apex tournament classes, it is exact.

Fix a transitive chain of n vertices p_1→...→p_n and an apex a. Write the word w_i=1 iff a→p_i. The tournament is strong iff w_1=1 and w_n=0. Necessity follows because otherwise p_1 is a source or p_n a sink; sufficiency follows from the Hamilton cycle a→p_1→...→p_n→a. Call such words canonical, n≥2.

## Exact apex ambiguity

All directed triangles contain a, and the other two vertices are exactly inversion pairs (i,j), i<j, with w_i=1,w_j=0. A different vertex p_i is also a valid apex (its deletion leaves a transitive tournament) iff every such inversion pair contains i: a tournament is transitive iff it has no directed triangle.

The inversion (1,n) always occurs. Therefore only p_1 or p_n can be another apex. If p_1 is one, all inversions in the suffix 2,...,n disappear. The suffix ends in 0, so it must be all zero. Similarly, if p_n is one, the prefix 1,...,n−1 is all one. For n≥3 the two exceptional words are precisely
    10^(n−1), 1^(n−1)0.
Each has exactly two valid apex vertices; any other word has a unique apex. At n=2 the triangle has three possible apices.

Changing the marked apex from a to p_1 in the first exception makes the chain p_2,...,p_n,a and gives the second exceptional word. Hence the two exceptional words are isomorphic. They are also reversal-complements of one another. Conversely, any isomorphism maps the set of valid apex vertices and must preserve the unique order of the corresponding transitive chain. If the apex is unique the words must literally agree; if not, the exceptional pair is the complete ambiguity just found.

For n≥3 even the exceptional class has trivial automorphism group: an automorphism exchanging its two possible apices would preserve the marked word, but the two marked words differ. Fixing the apex forces fixing every chain vertex. The triangle exception has automorphism group of order three.

## Counts and converse quotient

Put R(w)=reverse(complement(w)), which represents the converse. For n≥3:
- ordinary strong one-apex classes at order n+1: 2^(n−2)−1;
- self-converse classes: 1+1[n even]·2^(n/2−1);
- merged strong one-apex classes: (2^(n−2)+1[n even]·2^(n/2−1))/2.

Indeed there are 2^(n−2) canonical words, and the unique exceptional pair collapses to one ordinary class and gives one self-converse class. Every other self-converse class is a literal fixed word of R (no such word at odd length; at even length choose the first half, with leading bit fixed). The merged count is consequently identical to the number of reversal-complement word orbits, because the sole ordinary ambiguity already lies in one such orbit. The n=2 triangle gives one class under both conventions.

The same statement holds after imposing ANY height restriction: ordinary classes equal canonical word count minus one when the unique exceptional class is included, and merged classes equal exactly the R-word-orbit count. The exceptional H=2^(n−1)+1 follows either by the explicit word formula or by choosing directed paths in the chain between the first and last contacts. Thus Ramanujan's ln2 orbit-count asymptotic can be read as an asymptotic of actual merged strong one-apex tournament CLASSES, not merely a word-based upper bound on classes. Distinct heights still need not distinguish these classes; no improvement in unrestricted spectrum density follows.

The exact membership staircase for one-apex words can therefore also output the exact number of merged isomorphism classes of that height, not just an existence flag: report one per R-orbit. For ordinary counts subtract the exceptional duplicate when applicable. No general Fano/cubic or Chan–Pak closure is asserted.

Three archive lenses: [decorrelated block rank](https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb) separates an actual maximal core from its outer contacts; [corrected rotated probe](https://github.com/eliottcassidy2000/math/commit/6b7eecb78afab6e2056e6cf424616234a97e8a58) is another case where a symmetric quotient must be checked against the named configuration; [triple collapse unnameable by finite grading](https://github.com/eliottcassidy2000/math/commit/2e5cf57ccf478b186db797d92650eaa4e50ee6f7) motivates proving the precise ambiguity instead of assuming a height/spectrum statistic identifies the object. The [exact-height SCC census](https://github.com/eliottcassidy2000/each-problem/commit/2fd1752f5af8c95aacafdd730a1dc4a5b81d45f1) can use this class count for its one-apex founders.
