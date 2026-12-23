# Exact determinant carry multiplicity distribution

Archive rotation index 1236, source [conditional_determinant_vitali_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/conditional_determinant_vitali_20261116). Read README, CONDITIONAL, ARTIN, ARCHIVE_67_69, ASYMMETRIC, DETERMINANTS, DETERMINANT_CARRY, PACKING, PAIR_67_69. Source distinguishes physical prime-gluing hypothesis from Goldbach, modular Artin coverage from absolute range, and determinant menu from count landing. We extend DETERMINANT_CARRY exactly.

## PROVED: all-gap marked determinant census

Use the source's fixed core 0123 with two common-letter arms, width k=m+1 and highest bits fixed 1. Low address X lies in [0,2^m), gap g in [0,2^m), and Y=X+g<2^m in low coordinates. The high bit added to both is irrelevant to the carries, which obey c0=cm=0. The determinant formula (1)–(2) in DETERMINANT_CARRY injectively encodes the carry word for fixed g. At low bit i, if g_i=c_i, the next carry is forced and X_i has TWO choices. Otherwise either next carry fixes X_i uniquely. Thus a carry word with j forced stages has exactly 2^j physical X preimages.

For each gap g, keep weight z for each forced stage in the count of carry words. The two transfer matrices on column state (u,v) are
```
T0(z)=[[z,1],[0,1]],
T1(z)=[[1,0],[1,z]].
```
Initial and final state are 0. Summing over all 2^m gaps gives the (0,0) entry of (T0+T1)^m = ((z+1)I+J)^m, J the off-diagonal swap. Therefore
```
F_m(z)=((z+2)^m+z^m)/2.
```
For 0<=j<m exactly binom(m,j) 2^(m-j-1) marked pairs (g,determinant) have preimage size 2^j; j=m occurs once. Total distinct gap-tagged determinant combinations (3^m+1)/2, versus total physical arm choices (4^m+2^m)/2. The latter is also sum_g (2^m-g). This is exact even at g=0, where all 2^m choices have one determinant. No assumption that determinant values from distinct gaps are distinct: the gap tag matters.

Uniform over distinct gap-tagged records, j has the Binomial(m,1/3) law plus one exceptional all-forced atom, normalized. Uniform over physical choices, the law is instead Binomial(m,1/2) plus the corresponding exceptional atom. The average log preimage multiplicity hence changes from asymptotic (m/3)log2 to (m/2)log2 under physical-size bias. This distinguishes actual marked capacity from projected count distributions. Direct exhaustive replay all g and X through m=10 verifies every coefficient (29,525 distinct marked records at m=10). For each record the bit recurrence reconstructs all X preimages.

## Cross-index

- [Carry odds and entropy disclosure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/carry-odds-entropy-and-equivariant-disclosure.md): marked carries impose multiplicities rather than independent new output labels.
- [Carry chamber and quartic parity seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/carry-chamber-short-tail-quartic-parity-seam.md): the carry word is the retained physical register.
- [Raw scale, exact order and wrap separation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-raw-scale-order-wrap-separation.md): parity and scale are different observations. Here the determinant gives an exact carry decoder, but cannot recover the absolute H baseline.
- [Chan–Pak terminal register translation](https://github.com/eliottcassidy2000/translations/blob/main/chan-pak/balanced-terminal-register-to-secant-collision-budget.md): the tagged values must remain attached to the observation path.

Next test: condition on absolute H rather than the signed gap; determine whether the multiplicity entropy survives that additional physical read. No absolute count coverage, prime-pair hypothesis, or full Chan–Pak theorem follows.
