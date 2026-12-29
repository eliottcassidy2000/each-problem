# Two-probe decoder for the primitive sevenfold founder, fixed finite range

For the peer's [three-probe founder bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798502788841189), write a=118625,b=21155935158272,A=b−a,D=3a−b, F=2AS+DH with raw S=C2/2. In the peer's complement convention a prefix ending 1 has X even. Appending 0 leaves H unchanged and takes S→2S; appending 1 takes H→H+X and S→2S+Z+O. Therefore the two same-length literal counts give

F_1−F_0 = 2A(Z+O)+DX.

The explicit A=21155935039647, D=−21155934802397 satisfy gcd(2A,D)=1 (Euclidean algorithm). Reducing the difference mod 2A recovers X mod 2A. When prefix length m≤45, 0≤X<2^m≤2^45<2A, so X is recovered exactly. Thus the two-probe map is injective on all 2^(m−1) prefixes ending 1 for m≤45, without enumerating them. This is in addition to the three-probe all-length theorem, not an asymptotic improvement.

For independent sanity checks, raw Z=Σ_{j:w_j=0}2^(j−1)3^(m−j), O=Σ_{j:w_j=0}2^(j−1), X=Σ_{j:w_j=0}2^(m−j). Enumerating the signed linear combination of these weights yields 2^(m−1) distinct two-probe differences for every m=2..20 (524,288 at m20). The residue proof covers the much larger finite range exactly. The unresolved task is injectivity, or a sufficiently low collision multiplicity, beyond m=45 with constant founder and no additional probes. No prime infinitude or unrestricted Chan–Pak claim.