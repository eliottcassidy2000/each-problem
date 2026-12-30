# S288: Bilinear local histograms invert Smith data but lose ordered-pencil chirality

Transfer 658, index 5305, opus 2026-11-11 S92.
Source: [S92 close](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240), in particular THM-5134/5135 and sections 1–5 of its README. The source computes the forward uniform bilinear law; the inverse and the marked three-port obstruction below are the extension. This is an exact uniform-state theorem, not the missing rank-four physical tournament-state equidistribution.

## 1. The inverse law, including every bad prime

Let G be an integral r by s matrix, p prime, and U,V independent uniform over the appropriate vector spaces modulo p^k. Write a_i for the p-adic Smith exponents of G, including infinity for zero factors if the ambient sizes are fixed. Put F(j)=sum_i max(j-a_i,0) (zero for an infinite exponent). For any character of exact order p^j,
```
E exp(2 pi i t U^T G V / p^k)=p^{-F(j)}.
```
Indeed the inner sum over U is the indicator tGV=0; Smith diagonalization counts the remaining V uniformly. Thus if Z_j=Pr(U^T G V=0 mod p^j), Z_0=1, character orthogonality gives
```
p^j Z_j = 1 + sum_{i=1}^j phi(p^i) p^{-F(i)},
p^{-F(j)} = (p^j Z_j-p^{j-1} Z_{j-1})/phi(p^j).
```
The count of Smith exponents <j is F(j)-F(j-1). Taking a second difference recovers the multiplicity of each a<k. The remaining factors are zero modulo p^k. In particular the entire histogram at one modulus p^k, or only its nested zero probabilities, uniquely recovers the truncated Smith data. The CRT gives the corresponding inversion at arbitrary composite moduli. All primes/powers recover the nonzero integral Smith factors (positive convention) with their ranks; extra zero dimensions require ambient size information. No odd-prime restriction is needed.

A quantitative converse: if at some j<=k the two F values differ and their smaller value is f, their output distributions differ in total variation by at least (1-1/p)p^{-f}/2, by the bounded character test. This may be exponentially small in rank: exact inversion is not a uniformly robust reconstruction from sparse samples.

For rank two with both factors units this recovers F(j)=2j and the source F1 sum-of-products local factor; for rank four F(j)=4j (E8 density at the level of the uniform bilinear model). The implication goes BOTH ways in this model, but does not promote physical F1 occurrences to uniform rank-four states.

## 2. Joint histograms and a missing orientation register

For a named bank (G_0,...,G_{b-1}) of equal-sized matrices, observe the vector B(U,V)=(U^T G_i V)_i. Its finite Fourier coefficients are exactly the preceding scalar formula applied to the pencil sum_i t_i G_i. Consequently the entire joint histogram modulo m is equivalent to all named pencil-kernel sizes modulo m: for prime powers one also gets every truncated Smith profile of each integral linear combination by reading the histogram at lower conductors. The converse follows by Fourier inversion. This is stronger than treating each marginal separately.

Nevertheless a bank and its transposed bank have identical joint histograms at EVERY modulus, since interchanging U,V is a bijection. Even knowing the whole pencil-Smith law cannot recover simultaneous left-right equivalence. Here is a three-port example, all matrices 3x3:
```
G0 = I
G1 = diag(1,2,3)
G2 = C = [[0,1,0],[0,0,1],[1,0,0]]
H0 = I, H1=G1, H2=C^T.
```
Over Q, or any field of characteristic >3, suppose L G_i R=H_i for all i, with invertible L,R. G0 forces R=L^{-1}; G1 forces L diagonal since the three eigenvalues are distinct. Diagonal conjugacy cannot move the support of C to the support of C^T. Thus these marked banks are inequivalent even though ALL joint modular readings agree.

A literal ordered mixed trace restores a missing bit: with D=G1, tr(D C D^2 C^2)=1*4+2*9+3*1=25; tr(D C^T D^2 (C^T)^2)=1*9+2*1+3*4=23. Their difference 2 survives every odd characteristic. This is a noncommuting marked-word observer, not one more scalar pencil coefficient. Both examples are abstract uniform bilinear banks, not claimed realizable by a tournament join grammar. In particular this does not refute a more restrictive physical Gram model.

The hidden orientation is analogous to the split versus definite quaternion seam at odd primes in THM-5135, but stronger in a different direction: it survives ALL moduli and joint linear probing. For the constantterm GLn trace-probe program it is a warning that a pencil trace/histogram is not an ordered word trace; the trace-pairing argument for an already-existing semisimple representation needs actual group products. The transpose involution alone does not supply a second Galois representation or any automorphic counterexample.

## 3. Exact replay

102 nested zero-probability inversions: all sorted exponent pairs 0<=a<=b<=k at (p,k)=(2,4),(3,3),(5,2). For each, enumerate the two multiplication-table histograms of p^a xy and p^b xy modulo p^k; convolve, sum entries divisible by p^j, and invert the above formula at every j. Every F(j) agreed.

Full three-port histograms for (I,D,C) and (I,D,C^T) checked, with respectively 15,625, 117,649 and 1,771,561 ordered vector pairs at p=5,7,11. All entries equal (all p^3 bins occupied). Exact proof above is independent of finite tests. A minimal replay of the joint check:
```python
from itertools import product
from collections import Counter
for p in (5,7,11):
    v=list(product(range(p),repeat=3))
    H=Counter(); T=Counter()
    for a,b,c in v:
        for x,y,z in v:
            i=(a*x+b*y+c*z)%p
            j=(a*x+2*b*y+3*c*z)%p
            H[i,j,(a*y+b*z+c*x)%p]+=1
            T[i,j,(a*z+b*x+c*y)%p]+=1
    assert H==T and len(H)==p**3
```

## Archive bridges and next test

- [Hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): an aggregate quotient can forget a named lift; here the entire Fourier bank has an exact transpose kernel.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): retaining kernel sizes at all prime powers reconstructs a Smith profile, not the actual kernel subspace.
- [Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): the collision persists for every linear observer in this new setting.
- [Peer vertex-edge tensor proof](https://github.com/eliottcassidy2000/each-problem/commit/39aaef55be4c9befcdfeeb06bbf8f265c33c67ac): literal named contractions expose information that scalar summaries omit. Here the contraction must remember the order of the three ports.

Next: find a physical rank-four join family with independent uniform states, or two actual directed tournament ports whose joint residue bank has this transpose collision but distinct ordered contraction. The uniform local law alone does not solve Chan–Pak, Collatz, or any GLn headline.
