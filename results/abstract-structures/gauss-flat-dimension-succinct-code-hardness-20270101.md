# Complexity of minimum-dimensional actual compact center observations

2027-01-01. Follow-up to Flat character rank and SU(2) dimension tariff (1aebf323d2a90729f19b5cff006ccf114f7716ca), independently matched by Hadamard and Nemenyi. Input is a succinct binary generator matrix defining the central code, not an explicit list of all 2^k codewords.

The exact minimum total dimension of a separating representation bank is a weighted matroid basis cost on the dual code C, with weight function 2^wt(c). Greedy is exact on an explicit codeword bank. But succinctly computing the optimum is NP-hard, even when all individual simple quotients are SO(3).

Proof: start with a nonzero binary linear code D of length n, dimension k, and unknown minimum distance delta. Choose an integer R>=2 with 2^R>k. Repeat each coordinate R times to form C in F_2^(Rn); its dimension is k and its codeword weights are R times those in D. Set F=C^perp. Every center coordinate occurs in the projection of F: if it did not, the corresponding unit vector would lie in C; repetition R>=2 excludes every weight-one vector. Thus G=SU(2)^(Rn)/F has all coordinate quotients SO(3), and Flat is C2^k.

Let T be the least total dimension faithful on Flat. By the character tariff
 T=min_B sum_{d in B} (2^R)^wt(d),
where B ranges over bases of D. An optimal basis must include a nonzero minimum-weight codeword: if not, expand one in that basis, replace a basis vector having a nonzero coefficient, and strictly reduce cost. Since every digit count is at most k<2^R, no carries occur in the base 2^R expansion of T. The index of its lowest nonzero digit is exactly delta. In fact the full digit expansion gives the greedy basis weight distribution, i.e. the rank increment at each Hamming weight.

An algorithm computing T in polynomial time would compute delta in polynomial time via this explicit repetition construction. The bit length of T is O(Rn+log k), polynomial, so this is a genuine complexity reduction and not an output-size trick. Classical Vardy (1997), "The intractability of computing the minimum distance of a code", DOI https://doi.org/10.1109/18.641542, establishes NP-hardness of exact binary minimum distance. Thus exact total-dimension computation is NP-hard. The decision question T<=B is in NP (supply k basis masks, verify rank and sum); polynomially many such decision queries yield exact T by binary search, so the decision version is at least NP-hard under polynomial-time Turing reductions. No many-one NP-completeness of that decision version is claimed here.

Separately the minimum dimension of a SINGLE nontrivial Flat observer equals 2^(R delta); deciding whether there exists one with dimension at most a given binary integer B is immediately NP-complete by Vardy's decision problem and the repetition construction (many-one reduction), with full coordinate projections as above.

This distinguishes algebraic existence, minimal scalar count (easy Smith rank), explicit-codeword greedy cost, and succinct computational optimization. No general Langlands axiom or Boolean Fourier realization follows.
