# The cubic and quartic square-sum moments are CM and level-eight traces

For the [hidden square-sum register](https://github.com/eliottcassidy2000/each-problem/commit/856a69aaa102c3d94af290ec628a11b5d24bc53f), write μ_j=Σ_(χ≠1) a_χ^j. Let p be odd, φ be its quadratic character, and e_2=φ(2), e_- =φ(−1). Set u=0 for p≡5,7 mod 8; otherwise choose the positive u in p=u²+2v². Let A(p) be the pth coefficient of η(2z)^4η(4z)^4, the weight-four level-eight newform. Then with
```
S1=(p−1)e_2+2
S2=−(p−1)e_-−2
S3=(p−1)e_2(4u²−p)+2
S4=−(p−1)(A(p)+p)−2
```
the exact moments are
```
μ1=S1/(2p)
μ2=[S2+p(p−3)]/(4p²)
μ3=[S3+3p S1]/(8p³)
μ4=[S4+4p S2+3p²(p−3)]/(16p⁴).
```
Thus μ3 needs one CM trace squared (equivalently the norm-form coordinate u²) and μ4 needs one weight-four coefficient, not an individual elliptic trace in the displayed reduction. These are exact finite-field identities, not a running-time claim or a statement about integer cycles.

## Derivation

Extend each nontrivial character of H=(F_p*)² to a pair λ,λφ on F_p*. Its within-square diagonal eigenvalue, by the indicator (1+φ)/2 on F_p*, is
```
a_χ = λ(−1)[J(λ,φ)+φ(−1)J(λφ,φ)]/(2p).
```
Here J(A,B)=Σ_x A(x)B(1−x), with every character zero at 0. The nontrivial Gauss/Jacobi identities give J(λ,φ)J(λφ,φ)=φ(−1)p and |J(λ,φ)|²=p, so the bracket is J+conj(J). Define S_j as Σ_(λ≠1,φ) λ((-1)^j)J(λ,φ)^j. Expand (J+conj J)^j, use J conj J=p, and count each χ twice. This gives the four moment expressions, with the central even term carrying p−3 full-field characters.

The Greene binomial (φλ choose λ) is J(bar λ,φ)/p, by the substitution x→x/(x−1) and symmetry in the Jacobi sum. Thus S_j+2(−1)^j equals (p−1)p^(j−1) times Greene's all-φ _jF_(j−1) at (−1)^j. The two excluded characters each contribute (−1)^j. For j=1,2 orthogonality on products x_1...x_j=(−1)^j evaluates the untrimmed sums to (p−1)e_2 and −(p−1)e_-, respectively. For j=3 use [Ono, Corollary 8(iv)](https://uva.theopenscholar.com/files/ken-ono/files/027.pdf), which gives p² _3F_2(−1)=e_2(4u²−p), with u=0 on inert primes. For j=4 use [Ahlgren–Ono, Theorem 6](https://doi.org/10.1515/crll.2000.004), p³ _4F_3(1)=−A(p)−p.

Exact check: 244 moment identities at all 61 odd primes through 293, from literal multiplicative convolution on H and truncated integer products for η(2z)^4η(4z)^4. No floating Jacobi sums used.

Archive cross-checks: [Chan–Pak cyclic joins as √−2 norm forms](https://github.com/eliottcassidy2000/math/commit/f846ff7f808672fc01542e4dfdc82a4f86ebdbfe) use the same norm but do not constrain the same primes as the CM trace; [Pollock Eisenstein Jacobi counts](https://github.com/eliottcassidy2000/math/commit/382621cd6a1a00b607ad388db3b1f2de677a3c61) share the removal of exceptional character components; [Atkin–Lehner newform registers](https://github.com/eliottcassidy2000/math/commit/211ab1a1c1d1cbc2ab1515142c6c22de5836fdeb) distinguish data of an individual form from a trace over a larger ambient space.
