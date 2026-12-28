# Petersen Frobenius: two traces recover the full S5 conjugacy class

Continuation of the [rational Petersen pair cover](https://github.com/eliottcassidy2000/each-problem/commit/ea7fadcc9fc4128287e576778500b5f00394f3e2). Let K be an irreducible quintic specialization with S5 Galois closure, L its degree-ten field of unordered root pairs. On the ten two-subsets let A be Petersen disjointness adjacency and P_g the permutation matrix of g∈S5. They commute.

The usual inclusion matrix M_{pair,i}=1[i∈pair] has rank five, because MᵀM=3I+J (diagonal4, off-diagonal1). For sum-zero vectors x on five labels, A Mx=−2Mx: at {i,j} each of the other three labels occurs twice in its three disjoint pairs, so the sum is −2(x_i+x_j). On constants A has eigenvalue 3. On the five-dimensional orthogonal complement of im M, A acts as +1, since A=J+I−MMᵀ (diagonal1+1−2=0, adjacent disjoint 1+0−0=1, intersecting 1−1=0). Thus the decomposition is literally the three adjacency eigenspaces, not just a character identity.

Write f1(g)=number of fixed individual root labels, f2(g)=number of fixed pair labels. The traces on the -2 and +1 Petersen sectors are f1−1 and f2−f1. A direct enumeration of the seven cycle types gives

[
  {
    "part": [
      1,
      1,
      1,
      1,
      1
    ],
    "cyc": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "f1": 5,
    "f2": 10,
    "trAP": 0,
    "tr4": 4,
    "tr5": 5
  },
  {
    "part": [
      2,
      1,
      1,
      1
    ],
    "cyc": [
      1,
      1,
      1,
      1,
      2,
      2,
      2
    ],
    "f1": 3,
    "f2": 4,
    "trAP": 0,
    "tr4": 2,
    "tr5": 1
  },
  {
    "part": [
      2,
      2,
      1
    ],
    "cyc": [
      1,
      1,
      2,
      2,
      2,
      2
    ],
    "f1": 1,
    "f2": 2,
    "trAP": 4,
    "tr4": 0,
    "tr5": 1
  },
  {
    "part": [
      3,
      1,
      1
    ],
    "cyc": [
      1,
      3,
      3,
      3
    ],
    "f1": 2,
    "f2": 1,
    "trAP": 0,
    "tr4": 1,
    "tr5": -1
  },
  {
    "part": [
      3,
      2
    ],
    "cyc": [
      1,
      3,
      6
    ],
    "f1": 0,
    "f2": 1,
    "trAP": 6,
    "tr4": -1,
    "tr5": 1
  },
  {
    "part": [
      4,
      1
    ],
    "cyc": [
      2,
      4,
      4
    ],
    "f1": 1,
    "f2": 0,
    "trAP": 2,
    "tr4": 0,
    "tr5": -1
  },
  {
    "part": [
      5
    ],
    "cyc": [
      5,
      5
    ],
    "f1": 0,
    "f2": 0,
    "trAP": 5,
    "tr4": -1,
    "tr5": 0
  }
]

Both pair-cycle type and the two traces distinguish ALL seven S5 classes. Alternatively (tr P_g,tr(AP_g))=(f2,5+f2−3f1) does so using only pair-vertex data. This is a particularly small exact marked Frobenius register, with adjacency distinguishing graph modes invisible to the raw fixed-pair count. The discriminant square class of the displayed quintic is 5, so at unramified primes the sign of g is the quadratic character (5/p); this remains a separate parity check.

## Two literal Euler sectors

For an unramified rational prime ℓ put u=ℓ^−s, g=Frob_ℓ. The pair permutation determinant is ∏_(cycles of pair action)(1−u^length), and the label determinant is ∏_(cycles on five roots)(1−u^length). The -2 sector determinant is label determinant/(1−u); the +1 sector determinant is pair determinant/label determinant. By the table the +1 sector has the following polynomials in the seven respective rows:

* (1−u)^5
* (1−u)(1−u²)^2
* (1−u)(1−u²)^2
* (1−u)(1+u+u²)^2
* (1−u)(1+u²+u⁴)
* (1+u)(1−u⁴)
* 1−u⁵.

These are exact local factors, and one sees why the +1 determinant alone does not distinguish transpositions from double transpositions. The separate -2 sector does.

Multiplying inverse local determinants at unramified primes gives
```
ζ_K^ur(s) = ζ_Q^ur(s) L_-2^ur(s),
ζ_L^ur(s) = ζ_Q^ur(s) L_-2^ur(s) L_+1^ur(s),
L_+1^ur(s) = ζ_L^ur(s)/ζ_K^ur(s).
```
Here the superscript means omit the same finite set of ramified primes from every product. These identities follow from residue-degree cycle types and the actual invariant direct sum. They can also be completed with the usual inertia-fixed local factors. In the half-plane Re s>1 all products converge absolutely. Analytic continuation of the quotient is meromorphic by the Dedekind-zeta continuation; this does not prove that the quotient is entire, and this finite graph register does not prove RH or GRH. Conditional on GRH for both number fields, the quotient has no nontrivial off-line zeros or poles in the critical strip. This is a precise arithmetic-to-graph Euler-factor dictionary rather than a spectral assertion about arbitrary tournament matrices.

The [golden trace quintic](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md) shares discriminant field Q(√5) with the companion but lacks the order-three permutation. The 3+1+1, 3+2 rows here are visible by the two traces and cannot arise in its order-20 affine group. [Berggren frame comparison](https://github.com/eliottcassidy2000/each-problem/commit/6fabf29819785a01a92aab0963cd97d3e30ee52f) similarly keeps actual transformations beyond frame counts. No literature-priority or universal prime exclusion claimed.
