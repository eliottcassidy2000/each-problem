# A near-exact cycle converter need not have a small relative defect uniformly

[S213](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/README.md) characterizes equality (H(T)=2e_a(T)+1) for positive endpoint counts and separately establishes sparse total-path support in the binary cycle compiler. The path/cycle distinction persists even when every desired marked cycle count can be supplied.

Define the excess `δ=H−2e_a−1`. Since H is odd, δ is even. Thus any positive endpoint count not a power of two forces `δ≥2`, and relative defect at least `2/(2e_a+1)`; this lower bound tends to zero and does not by itself rule out a good relative approximation. A different exact test is a one-sided witness search for δ=2: record the retained endpoint first and search only within the corresponding count gap, not over unrestricted tournaments with H=2e_a+3. Merely realizing that scalar target elsewhere does not provide a converter. Conversely even a full family of uniformly bounded defects on a subset of endpoints would require explicit control of missing target residues, not just a small relative error.

**Next test:** take the smallest non-power-of-two positive endpoints and classify which admit δ=2 within an explicitly stated physical subclass. This tests the first possible repair level without overclaiming a global obstruction.
