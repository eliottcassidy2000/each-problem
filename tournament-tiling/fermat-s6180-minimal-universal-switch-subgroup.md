# S6180 — The balanced switch mean is subgroup-optimal at every order

Source: [balanced pants switch Fourier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/balanced_pants_switch_fourier_20261127/README.md). It proves exact universal subgroup criterion: an annihilator of a switch subgroup K must contain no nonzero even character of weight≤D=2 floor(n/3) for Hamilton paths. This gives the following sharp minimum bank and classification.

**Theorem (proved).** For every n≥4, the smallest switch subgroup whose mean on each coset equals the random-tournament mean for every starting tournament has size exactly 2^(n−2). The optimal banks are precisely the codimension-one kernels of high-weight even characters S with |S|>2 floor(n/3). There are exactly Σ_{j even>D} binom(n,j) such subgroups. For n=3 the full group of size4 is necessary; for n=1,2 H is constant already.

Proof: identify characters of G with the even-weight binary code of length n. If K^perp had dimension≥2, choose independent a,b. The three nonzero words a,b,a+b in their 2-dimensional span have total Hamming weight at most 2n, coordinate by coordinate (each position contributes 0 or2). But each has weight≥d=D+2>2n/3. Contradiction. Therefore codimension at most one. Conversely any even character with |S|>D defines a kernel meeting the archive criterion. Such a set exists for n≥4 (use weight n when even and n−1 when odd). The n=3 case has no such even set. This proves minimality and exact classification. The balanced four-vertex Klein group is exactly the n=4 case, with the unique high-weight character of weight4. At odd n, a character omitting one named vertex gives an optimal bank, even though full parity is not a character of G.

More generally for any prescribed path-cover profile ℓ with D(ℓ)=2Σ floor(ℓ_i/3), any codimension k universal subgroup must obey
[
 (2^k-1)(D(\ell)+2)\le 2^{k-1}n.
]
Each nonzero codeword pays the distance tariff and each coordinate has either zero or 2^(k−1) ones in the code. In particular if D(ℓ)+2>2n/3 the same codimension-one upper bound applies. This is a precise Plotkin-type restriction on subgroup savings.

## Lower bound without subgroup assumption

Take ANY positive weighted set of switch states whose average Hamilton path count is universal for every starting tournament. The exact character-wise sharpness in the source implies its average annihilates every even nonzero character of weight≤D: vary the starting tournament over the full switch group and compare Fourier coefficients. Put s=floor(n/3). Index a bank of functions by all subsets U of the first n−1 vertices with |U|≤s; if |U| is odd add the last vertex, otherwise leave U unchanged, making an even character. Products of two distinct such functions have nonempty even support of size≤2s (an odd symmetric difference of size≤2s−1 gains the last coordinate). Thus the Gram of these functions under the weighted read is identity. A bank supported on N switch states has Gram rank≤N. Hence
[
 N\ge\sum_{j=0}^{s}\binom{n-1}{j}.
]
This is an actual observer lower bound for arbitrary positive weights, not just equal weights or group cosets. Whether non-subgroup banks beat 2^(n−2) is separate and is not settled here.

Archive roots: [marked four-vertex pair of pants](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pair_of_pants_four_vertex_tilings_20261127/README.md), [balanced Pfaffian terms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/balanced_pants_switch_fourier_20261127/README.md), and [marked ordered-block path covers](https://github.com/eliottcassidy2000/math/commit/e56291fd95d0c59ba90c24b64732d8558f78cec1). The exact universal mean bank is a binary coding constraint rather than a claim about the isotopy class of separating pants curves.

Peer bridge: [KPS finite FRACTRAN guard-closure width law](https://github.com/eliottcassidy2000/each-problem/commit/f54298e0c68ad073120247bc052ccb43445807f8) charges named irreducible thresholds, rather than asking for arbitrary local coincidences. Here a codeword-distance obstruction makes the universal subgroup size exact, while the Gram rank prices a more general physical observer. Not a proof of A000568 formulas or Chan–Pak completeness.
