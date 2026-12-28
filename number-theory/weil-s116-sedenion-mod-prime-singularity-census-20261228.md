# S116: complete finite-field sedenion singularity census from the determinant

Chronological transfer 484. Extend [S116 determinant and bad-prime criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md). Use its literal Cayley–Dickson convention and determinant identity det L_x=N⁴(N²−4Δ)². Count all x∈F_p^16, including zero, for which L_x is singular. This is a finite-field count, not a higher-stage real cone classification.

For p odd, put ε=χ_p(−1). The exact number is

Z_p = p^15+(p−1)p^7
      +(p−1)(p^11−p^5)[p³+(1+ε)p²−2p].

The first term counts N=0; the second counts N≠0 and N²=4Δ. At p=2 the number is precisely 2^15. In particular singular mass is asymptotic to 2/p, but the first explicit correction retains the quadratic sign of p.

## 1. Quadratic count facts

For a nonsingular m-dimensional diagonal quadratic form over F_p of determinant d, number of representations of a nonzero t is
- m odd: p^(m−1)+χ((-1)^((m−1)/2) d t)p^((m−1)/2);
- m even: p^(m−1)−χ((-1)^(m/2)d)p^((m−2)/2).
At t=0 the even formula replaces its correction by (p−1) times the positive signed correction; the odd formula has zero correction. These follow directly from additive-character orthogonality: for character e^(2πix/p), a nonzero frequency t contributes the product of one-dimensional Gauss sums χ(t)^m χ(d)G^m, with G²=χ(−1)p; summing against the target character gives the displayed powers. Thus the 16-square zero count is p^15+(p−1)p^7.

## 2. Every nonsingular two-vector Gram has the same multiplicity

Let A,B∈F_p^7 be the imaginary parts and write u=A·A,v=B·B,c=A·B, Δ=uv−c². For any prescribed u,v,c with Δ≠0 the number of ordered vector pairs (A,B) is exactly p^11−p^5.

If u≠0, choose A of norm u in p^6+χ(−u)p³ ways. Write B=(c/u)A+H with H perpendicular to A. The resulting 6-dimensional nonsingular form has determinant squareclass 1/u; the required norm of H is Δ/u≠0. It has p^5−χ(−u)p² solutions. Their product is p^11−p^5. If u=0,v≠0, swap vectors. If u=v=0, Δ≠0 implies c≠0, and the invertible change (A,B)→(A+B,B) puts the first norm at 2c≠0. These changes biject the corresponding Gram fibers. No assumption about anisotropy is made.

## 3. Count the extra singular branch N≠0

Write X=a₀²+b₀² for the scalar norms, and fix N=t≠0. Then u+v=t−X. The determinant condition Δ=t²/4 is nonsingular and forces
(u−v)²+(2c)²=(t−X)²−t²=X(X−2t).

Let R(z)=#{(x,y)∈F_p²:x²+y²=z}; by §1,
R(z)=p−ε+p ε·1[z=0].
For a given X, there are R(X) choices of scalar parts and R(X(X−2t)) choices of (u−v,2c), hence of the full Gram. Sum over X:
Σ_X R(X)R(X(X−2t))
= (p−ε)p²+p ε[R(0)+R(2t)]
= p³+(1+ε)p²−2p.
We used t≠0 so the two special X are distinct. Multiply by the constant nonsingular Gram multiplicity p^11−p^5 and by p−1 choices of t. This is disjoint from N=0, giving the claimed exact formula.

At p=2, the determinant polynomial reduces to N⁸. The 16-square sum in F₂ is the sum of the coordinates, a nonzero linear functional with kernel size 2^15.

## Independent finite count with no matrix enumeration

For p=2,3,5,7,11,13, convolve the exact distribution of (a²,b²,ab) for one named coordinate pair seven times on F_p³ (initialize mass one at zero). Separately tally the two scalar squares. Sum all Gram/ scalar counts over the two actual singularity predicates. This is p³-state exact integer DP and matches the formulas, including the characteristic-two collapse:
[
  {
    "p": 2,
    "N0": "32768",
    "extra": "0",
    "total": "32768"
  },
  {
    "p": 3,
    "N0": "14353281",
    "extra": "7429968",
    "total": "21783249"
  },
  {
    "p": 5,
    "N0": "30517890625",
    "extra": "32224500000",
    "total": "62742390625"
  },
  {
    "p": 7,
    "N0": "4747566451201",
    "extra": "3903209813664",
    "total": "8650776264865"
  },
  {
    "p": 11,
    "N0": "4177248364287361",
    "extra": "3734727660140400",
    "total": "7911976024427761"
  },
  {
    "p": 13,
    "N0": "51185893767072961",
    "extra": "53958353964776352",
    "total": "105144247731849313"
  }
]

Three archive lenses: [S116 arithmetic shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/arithmetic/ARITHMETIC_SHADOW.md) distinguishes coefficient-ring defect from real norm; [S115 odd-eighth phases](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/quadratic/ODD_EIGHTH_PHASES.md) keeps the quadratic sign; [S112 norm signs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/norms/NORM_SIGNS.md) keeps the named multiplication tensor. The peer's [modular projective group action](https://github.com/eliottcassidy2000/each-problem/commit/ea1c2f89b9ec1cc74d79921179e07f6f408fc814) also distinguishes a genuine primary fiber from a scalar analogy.

The formula counts left-annihilator existence, not individual kernel ranks or zero-product pair counts. Those would need additional structure on the N=0 singular locus. No higher-dimensional Cayley–Dickson, Pollock, or Collatz theorem claimed.
