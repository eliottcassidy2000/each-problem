# Dyadic three-letter difference seed and the prime wheel

Write D for adjacent absolute differences. If a block a_0,...,a_h is in {0,1,2} and h is a positive power of two, then:

* If the block has a 1, D^h(a) is (a_0+a_h) mod 2.
* Otherwise it is |a_0-a_h|.

Proof. Modulo two, D^h is the end-bit XOR, since (1+X)^h=1+X^h in F_2. For the remaining question, show that a top 2 requires all letters even. The case h=1 is immediate. For h=2r, apply induction to the r-step intermediate row b_0,...,b_r. A final 2 makes every b_i even and requires some b_i=2 (on an even row, divide by 2 and use XOR). If p_i are initial parity bits, then b_i mod 2=p_i+p_(i+r), so the initial parity is r-periodic on the whole block. The intermediate 2 certifies an all-even window of length r+1 by induction. Its r consecutive zero parities exhaust all r classes, proving the claim.

Prime application: take h+1 consecutive prime gaps starting at a prime >5, and suppose every gap is 2,4, or 6. For a_i=gap_i/2−1, a top 2 would require gaps all 2 or 6. Modulo 3, there can be at most one gap 2: it moves from residue 2 to residue 1; gap 6 leaves the residue unchanged. Modulo 5, any run of gap 6 has length at most three, because five successive primes in such a run would cover all residues. So the all-even alternative has at most seven gaps. For h>=8 it is excluded, and the *unscaled* prime-gap difference at depth h is exactly 0 or 2, decided by the endpoint gaps modulo 4. In particular the dyadic apex bound uses alphabet membership and prime residues without requiring all gap values.

A finite exhaustive replay over the ternary alphabet at h=1,2,4,8 gives respectively 2,4,16,256 words with top 2, as also follows from the proof. This is for a named small-gap block, not an assertion about the first-column boundary or blocks containing larger gaps.

Connections: exact near-AP window constraints (fc5e928aeb760dffeca6c0c0765fca5e5576f312), shadow-or-loose corrections where a coarse observer leaves out rare escapes (9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83), chain-coarsened danger counts retaining a separate deficit (4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). The peer's chronological class-chain entropy (0365969f18c5c1f5a470c9333c76d126ed8e4377) likewise distinguishes keeping layer marks from retaining an endpoint statistic alone; here the intermediate parity marks permit exact recovery once the one exceptional branch is eliminated.