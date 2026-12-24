# Native cofactor tail: the exact positive bias is pi/4

Source [one parent, three child slots, signed cofactor measures](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_parent_signed_cofactor_shtuka_20261209/README.md). Additional roots [middle Ferrers digit/reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reciprocity_ferrers_signed_aliquot_metagraph_20261209.md), [3s+1 guarded signed clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/guarded_ternary_collatz_reciprocity_998001_20261209/README.md), [exact wedge class](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_reconstruction_20261209/EXACT-WEDGE-CLASS.md). We sharpen the integer-tail estimate, not the global geometric comparison.

For squarefree u and v>=1, the cofactor B=uv² has stable weight 1/(u²v³) and sign χ(u)=χ_4(oddpart u). Let T(Y) be the sum of weights over B>Y and S(Y) the signed sum. Strict rather than weak cutoff changes at most one pair, weight <=Y^(-3/2), so either convention gives the same result. Then
```
T(Y) = [ (log Y)/(2ζ(2)) + C ]/Y + O(Y^(-5/4)),
C = (3γ+1)/(2ζ(2)) - ζ'(2)/ζ(2)^2,
S(Y) = 3/(2πY) + O(Y^(-5/4)).
```
Consequently the negative tail fraction is
```
1/2 - (π/4)/(log Y+3γ+1-2ζ'(2)/ζ(2))
    + O(Y^(-1/4)/log Y).
```
The sign approaches one half **eventually strictly from below**, in contrast to the native odd/even function-field tail alternation. In particular the first correction is not an arbitrary numerical fit: it is exactly π/4. This does not identify the arithmetic roles of π with any earlier occurrence of 4 or equip the conjectured absolute shtuka with a positive transfer.

## Proof: a physical hyperbola partition

Write f(u)=μ²(u), g(u)=μ²(u)χ(u). The inherited counting laws are F(T)=T/ζ(2)+O(sqrt T) for f and G(T)=O(sqrt T) for g. For g this follows by expanding μ² on odd integers and bounding the inner character sum, then adjoining the even squarefree doubles. Partial summation gives
```
Σ_(u>U) f(u)/u² = 1/(ζ(2)U)+O(U^-3/2),
Σ_(u>U) g(u)/u² = O(U^-3/2),
Σ_(u<=U) f(u)/u = (log U)/ζ(2)+C_f+O(U^-1/2),
Σ_(u<=U) g(u)/u = C_g+O(U^-1/2).
```
The constant of the first harmonic sum is the Laurent constant of ζ(s)/ζ(2s) at s=1, hence C_f=γ/ζ(2)-2ζ'(2)/ζ(2)^2 (partial summation identifies the constant). The convergent signed harmonic sum C_g is evaluated by its Euler product first for s>1 and then by convergence at 1:
```
Σ g(u)/u^s = (1+2^-s) L(s,χ_4)/[(1-2^-2s)ζ(2s)].
C_g = (3/2)(π/4)/[(3/4)ζ(2)] = 3/π.
```
These are the ordinary squarefree and Dirichlet beta identities, not a use of RH.

Choose U=sqrt Y, V=Y^(1/4), so UV²=Y. Split the strict-tail region into the disjoint three boxes

1. u<=U, v>sqrt(Y/u);
2. v<=V, u>Y/v²;
3. u>U,v>V.

The first yields (1/(2Y)) times the corresponding harmonic sum through U, since Σ_(v>w) v^-3=1/(2w²)+O(w^-3). Its absolute error for either sign is O(Y^-3/2 Σ_(u<=U)u^-1/2)=O(Y^-5/4).

The second yields (1/(ζ(2)Y))Σ_(v<=V)1/v + O(V/Y^1.5) in the unsigned case and O(V/Y^1.5) in the signed case; insert the partial-summation tails above. The third is a product of two tails: unsigned 1/(2ζ(2)Y)+O(Y^-5/4), signed O(Y^-5/4). For the unsigned case the two harmonic logarithms combine exactly to (log Y)/(2ζ(2)); their constants plus the third box give C. For the signed case only the first box contributes at order 1/Y and gives C_g/(2Y). Substitution of U,V establishes both estimates. Taking the ratio gives the claimed negative fraction since S is the positive-minus-negative mass.

## Numerical sanity check, not the proof

A direct numeric truncation of the u sum at 2,000,000 used exact squarefree filtering, the v-tail ζ(3)-Σ_(v<=sqrt(Y/u))v^-3, and the unsigned asymptotic remainder beyond the cutoff. Signed omitted tail is not set equal to zero in the theorem (the O(U^-3/2) estimate controls it). This gave:
| Y | Y T(Y) - log(Y)/(2ζ(2)) | Y S(Y) |
|---:|---:|---:|
| 1,000 | 1.17356 | 0.47803 |
| 10,000 | 1.18060 | 0.46981 |
| 100,000 | 1.17501 | 0.47582 |
| 1,000,000 | 1.17506 | 0.47668 |
| limiting constants | 1.176815855... | 0.477464829... |

The function-field tail in the source has two distinct parity limits 1/(q+1), q/(q+1), q>=3. Even grouping each full pair only gives the first, not the integer limit. The signed bias calculation locates a concrete residual coefficient after the common local reciprocity sign and determinant line have been matched: a positive comparison preserving native filtration would have to transfer a vanishing logarithmic bias to a nonvanishing parity-sensitive one. Signed/smoothed or regraded comparisons remain possible directions, but are not supplied by this theorem.
