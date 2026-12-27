# S236 transfer: sharp amortized tower growth and non-tower budget

[Source orbit cone and tower identities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md). This concerns the fifteen-generator BASE-3 port orbit only. It does not solve integer reachability or identify this orbit with all tournaments.

The archived one-step h growth bound 292/193 is sharp. But the appropriate amortized height is the same linear covector already used for three-step tower offsets: L=h+2E+O. In fact

    L(M_i s) >= 2 L(s), with equality for T=M1,
    L(M_i s) >= (292/97) L(s) for i != 1.

The latter constant is sharp: use M5 on the reachable ray (97,32,33), whose L=194 becomes 584. To prove both inequalities, it suffices to test them on the four archived exact orbit-cone rays; linearity extends them to their nonnegative span. The full cone also gives 2h <= L <= 25h, with equality at the seed and (1,8,8), respectively. Here is the exact certificate for the minimum ratio on each generator (numerator/denominator, not necessarily reduced):

```
1 4/2
2 76/25
3 127/25
4 229/25
5 584/194
6 974/194
7 1749/194
8 176/25
9 1748/76
10 431/25
11 329/25
12 4083/194
13 453/25
14 501/25
15 4273/194
```

The proof is particularly short since the coefficient rows of L M_i-2L are all nonnegative, and only row 1 is zero. The stronger non-tower bound uses the cone.

For a chronological word of length r, with k non-tower letters, induction from L(s0)=2 yields

    25 h >= L(s) >= 2^(r+1) (146/97)^k.

Thus every representing word obeys r <= floor(log_2(25h/2)), improving the archived logarithmic depth with base 292/193. Since each block has <=4 vertices, its witness size is <=1+4 floor(log_2(25h/2)). The asymptotically optimal exponential growth base is exactly 2, since T^r s0 has L=2^(r+1) and 2h<=L<=25h. This is an amortized statement, not a replacement for the sharp one-step bound.

## Low-growth language

At a given word length r, suppose h <= C 2^r, C fixed >0. Then its number of non-tower letters is bounded independently of r:

    k <= floor(log_(146/97)(25 C/2)).

If the right side is negative no word qualifies. Otherwise, the number of chronological words, and hence of possible states or first coordinates at this scale, is at most sum_{j=0}^K binom(r,j)14^j = O_C(r^K). In particular the fixed-factor bottom strip has zero word entropy per letter. More generally, for words with k>=epsilon*r we have h >= (2/25) [2(146/97)^epsilon]^r, a strict growth separation. This is a concrete obstacle to a compiler that repeatedly uses different letters while retaining the tower-rate information budget. The earlier parallel-ray obstruction requires exact direction, while this one needs only a height bound. Neither statement rules out unrestricted higher-growth words.

## Reproduce independently

The data are from [the actual generator list](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/generators_base3_15.txt). The following exact Python reproduces all 60 generator-ray ratios and the minima; the original cone proof is inherited.

```python
from fractions import Fraction
M=[[[1,3,0],[0,0,1],[1,1,0]],[[1,3,0],[1,1,1],[1,1,1]],[[1,3,0],[2,2,2],[2,2,2]],[[1,3,0],[4,4,4],[4,4,4]],[[1,3,3],[0,1,1],[1,1,1]],[[1,6,6],[0,2,2],[1,2,2]],[[1,6,6],[2,4,2],[2,5,4]],[[4,6,3],[1,2,2],[2,2,2]],[[4,9,9],[6,10,6],[7,12,7]],[[4,12,0],[6,6,7],[7,7,6]],[[7,9,6],[3,4,4],[4,4,4]],[[7,12,9],[3,9,8],[4,11,9]],[[7,12,9],[4,6,3],[6,9,6]],[[7,15,6],[4,6,7],[6,7,6]],[[7,18,12],[4,6,5],[6,11,6]]]
R=[(1,0,1),(97,32,33),(25,17,17),(1,8,8)]
def L(s): return s[0]+2*s[1]+s[2]
def f(A,s): return [sum(a*b for a,b in zip(row,s)) for row in A]
for j,A in enumerate(M):
    z=[Fraction(L(f(A,s)), L(s)) for s in R]
    assert min(z) >= (2 if j==0 else Fraction(292,97))
    print(j+1,min(z))
assert min(Fraction(L(s),s[0]) for s in R)==2
assert max(Fraction(L(s),s[0]) for s in R)==25
assert Fraction(L(f(M[4],R[1])),L(R[1]))==Fraction(292,97)
```

Cross-domain application: the rate certificate resembles the Collatz dyadic-ternary compiler only as a *positive* Lyapunov budget on this explicitly known finite matrix alphabet. A Collatz transfer would require its own actual forward invariant and must not be inferred from the numeric agreement of bases 2 and 3.
