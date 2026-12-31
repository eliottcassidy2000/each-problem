# A single feedback vertex cannot give full Chan–Pak: universal ln(2) upper density

Motivated by Cauchy and Hadamard's exact apex quadratic / rank-one SCC compiler (Slack 1798753662.732189, 1798753714.814289). Consider ALL finite tournaments that become transitive upon deleting one designated vertex v, including arbitrary padding and unbounded order. Let A(X) be number of distinct odd Hamilton-path counts <=X obtained in this family. Then

limsup_{X->infinity} A(X)/# {positive odd integers <=X} <= ln 2 = 0.693147...

In particular a positive lower density at least 1-ln2 of odd values is missed by the entire one-feedback-vertex family. This is not a missing-value theorem for arbitrary tournaments.

Proof. Order the base transitively at sites 1,...,l, and encode b_i=1 iff v beats site i. Every directed odd cycle contains v; the odd-cycle Hamilton expansion (as in the repository's Grinberg–Stanley specialization) gives H=1+2 times the number of directed odd cycles. Starting and ending base sites of such a cycle must have i<j,b_i=1,b_j=0. Choosing an even number of intermediate sites produces w_{j-i} cycles, where w_1=1 and w_d=2^{d-2} for d>=2. Thus H=1+2 sum_{i<j} b_i(1-b_j)w_{j-i}. Leading zeroes and trailing ones contribute nothing, so every nontrivial H is represented by a normalized binary word beginning 1 and ending 0. The end-to-end term gives H>=1+2^{l-2} for l>=2 (l=2 has an even stronger inequality). Reverse-complement preserves the quadratic, so at most one distinct value per two-element orbit; fixed words number at most 2^{ceil(l/2)}, negligible against 2^{l-2} at large l.

For a uniform normalized length-l word, define A_l=sum_i b_i 2^{-i}, B_l=sum_j (1-b_j)2^{j-l-1}. Then H / 2^l = A_l B_l+O(l 2^{-l}) uniformly. Indeed extend the weighted sum (with weights 2^{j-i-2}) to all i,j, including j<=i: total added mass is O(l) by geometric summation, and the adjacent-weight correction is O(l). The full double sum factorizes to 2^{l-1} A_l B_l. The first few binary digits of A_l and B_l, apart from the fixed initial ones, are independent for large l (disjoint prefix and suffix), so the pair converges in distribution to independent uniforms on [1/2,1]. Their product has continuous CDF F:
F(x)=0 for x<=1/4,
F(x)=4x log(4x)-4x+1 for 1/4<=x<=1/2,
F(x)=4x-4x log x-3 for 1/2<=x<=1,
F(x)=1 for x>=1.
Integrate the rectangular uniform density to verify both branches. By continuity, the empirical distribution functions of H / 2^l converge uniformly to F, so counting at varying dyadic threshold is legitimate.

Write X=κ2^m with 1<=κ<2. No normalized word of length >=m+3 can contribute. Counting all normalized words of lengths <=m by reverse-complement orbits gives <=2^{m-2}+o(2^m). Length m+1 contributes at most 2^{m-2}(F(κ/2)+o(1)); length m+2 at most 2^{m-1}(F(κ/4)+o(1)), with errors uniform in κ. Add the transitive value 1 if needed. Dividing by the number of odd integers <=X (=κ2^{m-1}+O(1)) gives an upper bound

[1+F(κ/2)+2F(κ/4)]/(2κ)+o(1).

The two explicit CDF branches cancel exactly: the numerator is 2κ ln 2. Thus the asymptotic upper bound is independent of the cutoff's dyadic position. Distinct-word collisions can only reduce the density further. The upper bound ln2 is an orbit-count bound; no assertion of equality for distinct Hamilton values.

Exact small scan (normalized and padded one-apex orientations) gives m=15: 6245 distinct values, maximum 32387; m=16: 12408, maximum 65027; m=17: 24681, maximum 130307, agreeing that substantial additional collisions occur. These finite counts are not used in the proof.

Archive links: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [stopped/random phase readings](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The next question is which fixed founder module alphabet can overcome this obstruction while preserving deterministic count coverage, rather than merely finding individual masks.
