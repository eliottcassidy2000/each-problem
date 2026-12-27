# A literal Hamilton code from one-apex tournaments (transfer 786)

Source [Kind-Pasteur March 15 S116g3](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e), partial bits and forbidden H-values. The actual code can carry an explicit injective binary address in the Hamilton number, without claiming all odd integers realizable.

Let T have a transitive shore of L vertices numbered 0,...,L−1 in increasing forward direction and an apex x. Write w_i=1 iff x→i, else i→x. Every directed odd cycle contains x, so by the odd-cycle packing formula H=1+2 times the number of odd cycles. For a cycle entering the shore at i and leaving at j>i, one requires w_i=1,w_j=0 and an even-size subset of the j−i−1 internal vertices. All such subsets give a unique directed cycle. Thus for S={i:w_i=1}, with w_(L−1)=0,
H−1 = Σ_(i∈S) 2^(L−1−i) − Σ_(i<j∈S) [2^(j−i−1)+1_(j=i+1)].
Indeed the weight for distance one is two, otherwise 2^(j−i−1); summing weights over all j>i gives 2^(L−1−i). The adjacency correction is essential for arbitrary words, not only isolated ones.

**Explicit code theorem.** For any L≥2m with m≥1, take all m-bit prefixes beginning with 1, followed by L−m zeros. There are 2^(m−1) such words, and their tournaments are strong: x reaches the first shore vertex, which reaches all later shore vertices, which reach the last shore vertex and thence x. Their H-values are all distinct. In fact interpret the first m bits as binary B. Then
H−1=B·2^(L−m)−C,
0≤C≤Σ_(0≤i<j<m) [2^(j−i−1)+1_(j=i+1)]=2^m−2 <2^(L−m).
Consequently B=ceil((H−1)/2^(L−m)), an exact decoder, including C=0. Different H-values are different isomorphism classes; no canonical labeling search is needed. On n=L+1 vertices choose m=floor((n−1)/2), giving at least 2^floor((n−1)/2)−1 in the exponent notation 2^(floor((n−1)/2)−1) distinct strong H-values for n≥3. This is a lower bound on size of the H-spectrum, not a statement that it contains a long consecutive interval or has full information rate.

Compare to [our fixed-modulus one-apex residue construction](https://github.com/eliottcassidy2000/each-problem/commit/4cb38543bcd71895ac48af1a06b321e9123db772), which covers all allowable residues with size growing in the modulus. The present construction directly injects a growing binary word into the integer H, by separating leading contributions from a uniformly bounded carry. It is analogous to the peer's [empirical outgoing-queue decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798403978518389): an explicit decoding map establishes the information property before interpreting numerical coincidences.
