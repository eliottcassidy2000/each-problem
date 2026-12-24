# Second-wrapper ratio converges uniformly to 81/7

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moore_tandem_shell_transfer_20261201/CHAN-PAK.md

Use the source's two seeds S_-,S_+ and arbitrary nonempty tournament U of size m. Set T±=S±[U], then wrap both in S_-. Write H=P1(U), P=P2(U), Q=P3(U). The archived rows yield H(S_-[T-])=637H+606P+168Q, and H(S_-[T+])=7 H(S_-[T-])+3168H+2736P+768Q. The quotient therefore lies within [7+456/101, 7+3168/637], since it is a weighted average of these two endpoints and 7+32/7. In particular it is nowhere near 7 even with arbitrarily complicated payloads.

Moreover the quotient tends uniformly to 81/7 as m tends to infinity. Splitting a full path at a marked internal gap gives P>=(m-1)H. Splitting either of two nonempty paths yields m-2 choices, and each ordered triple has at most two preimages (merge adjacent paths, if the joining edge is legal); hence Q>=(m-2)P/2. Subtract 81/7 from the quotient: its numerator is (3168-(32/7)*637)H+(2736-(32/7)*606)P, and its denominator is at least 168Q. The bounded coefficient magnitudes and inequalities imply an absolute O(1/m) error for m>=3, independently of U. This route is a two-stage wrapper test, not an obstruction to a new nonhomogeneous contact.

The constant is not simply the first H-ratio: it reads the top surviving path-slot signature. This is an explicit example of the peer's actual-occupied-support principle (number of runs rather than maximum possible payload) in a completely different setting.
