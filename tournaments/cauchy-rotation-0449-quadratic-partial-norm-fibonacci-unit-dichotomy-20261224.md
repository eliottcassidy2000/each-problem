# S67d transfer 449: the actual quadratic partial norms and a mod-eight unit split

Source [S67d](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). Its proposed quadratic subfield Q(sqrt 5) for primes congruent +/-1 mod 5 is false. The real p-th cyclotomic field has cyclic Galois group of order m=(p-1)/2; for p=1 mod4 its unique quadratic subfield is Q(sqrt p), by the quadratic Gauss sum. For p=3 mod4 it has no quadratic subfield. Only p=5 gives Q(sqrt5); splitting of p in an unrelated quadratic field is not field containment.

## The correct spectral partial norm
For interval S={1,...,m} in Z_p, zeta primitive and y_j=zeta^(mj)+zeta^(-mj), the squared nontrivial adjacency magnitude is
 Q_j=(2-y_j)/(4-y_j²)=1/(2+y_j),
 because 2m=p-1. Hence 1+Q_j=(3+y_j)/(2+y_j).
The full product of Q_j for j=1,...,m is one: the denominator product is prod_{a=1}^{p-1}(1+zeta^a)=Phi_p(-1)=1. This also shows each Q_j is an algebraic integer and unit (the factors 1+zeta^a have norm one). The full product of 1+Q_j is F_p by the Morgan-Voyce identity.

For p=1 mod4 divide the y-exponents a=mj into square and nonsquare classes modulo sign. Put R=QR, N=nonresidues, P_R=prod_{a in R}(1-zeta^a), P_N similarly. Because -1 is square, both products are positive real and P_R P_N=p. On the square y-exponent half, the partial product U of Q equals
 U = [prod_{a in R}(1+zeta^a)]^-1 = P_R/P_(2R).
Thus:
- p=1 mod8: 2 is a square, so 2R=R and U=1 exactly. Both quadratic halves equal 1.
- p=5 mod8: 2 exchanges the halves and U=P_R/P_N, a nontrivial positive quadratic unit of norm 1. Its converse half is U^-1. Nontriviality is automatic: equality P_R=P_N would force both to sqrt p, but then this element would be fixed by the nontrivial conjugation sending sqrt p to -sqrt p, impossible.

These are the only two cases for primes p=1 mod4. The original index j half differs from the y-index half by multiplication by m, potentially swapping the two values in the p=5 mod8 case. The exact table below uses the original j-square half. No fundamental-unit exponent or class-number formula is needed here.

For partial product V of (1+Q_j) on that half, write V=(a+b sqrt p)/2 with integers a,b of the same parity. The quadratic norm is F_p, and the exact Pell-type identity is
 a²-p b²=4F_p.
This is a factorization of a Fibonacci norm in Q(sqrt p), not a new ordinary integer factorization and not a Hamilton count. It is valid for p=1 mod4; a factor may be rational in some cases without affecting the norm identity.

## Exact calculation without floats
Let D[d] count ordered differences of interval steps. For each square representative j in 1..m multiply the group-ring polynomials sum D[d] X^(jd) (add 1 for V) in Z[X]/(X^p-1). The result is invariant under nonzero square exponents, so its coefficients are c0,cR,cN on the three exponent classes. Evaluating at zeta via Gauss periods gives a=2c0-cR-cN, b=cR-cN. All arithmetic is integer. Quadratic norm is (a²-p b²)/4.

```json
[
  {
    "p": 5,
    "unit": {
      "A": "3",
      "B": "1",
      "norm": "1"
    },
    "plus": {
      "A": "5",
      "B": "1",
      "norm": "5"
    }
  },
  {
    "p": 13,
    "unit": {
      "A": "11",
      "B": "3",
      "norm": "1"
    },
    "plus": {
      "A": "75",
      "B": "19",
      "norm": "233"
    }
  },
  {
    "p": 17,
    "unit": {
      "A": "2",
      "B": "0",
      "norm": "1"
    },
    "plus": {
      "A": "94",
      "B": "12",
      "norm": "1597"
    }
  },
  {
    "p": 29,
    "unit": {
      "A": "27",
      "B": "5",
      "norm": "1"
    },
    "plus": {
      "A": "6121",
      "B": "1105",
      "norm": "514229"
    }
  },
  {
    "p": 37,
    "unit": {
      "A": "146",
      "B": "24",
      "norm": "1"
    },
    "plus": {
      "A": "173370",
      "B": "28456",
      "norm": "24157817"
    }
  },
  {
    "p": 41,
    "unit": {
      "A": "2",
      "B": "0",
      "norm": "1"
    },
    "plus": {
      "A": "37390",
      "B": "4236",
      "norm": "165580141"
    }
  },
  {
    "p": 53,
    "unit": {
      "A": "51",
      "B": "7",
      "norm": "1"
    },
    "plus": {
      "A": "2490265",
      "B": "336131",
      "norm": "53316291173"
    }
  },
  {
    "p": 61,
    "unit": {
      "A": "1523",
      "B": "195",
      "norm": "1"
    },
    "plus": {
      "A": "384238575",
      "B": "49195039",
      "norm": "2504730781961"
    }
  },
  {
    "p": 73,
    "unit": {
      "A": "2",
      "B": "0",
      "norm": "1"
    },
    "plus": {
      "A": "118634690",
      "B": "12190344",
      "norm": "806515533049393"
    }
  },
  {
    "p": 89,
    "unit": {
      "A": "2",
      "B": "0",
      "norm": "1"
    },
    "plus": {
      "A": "5511647534",
      "B": "511204140",
      "norm": "1779979416004714189"
    }
  },
  {
    "p": 97,
    "unit": {
      "A": "2",
      "B": "0",
      "norm": "1"
    },
    "plus": {
      "A": "46087214866",
      "B": "4295222472",
      "norm": "83621143489848422977"
    }
  }
]
```

At 13,29,37 the unit partials are (11+3sqrt13)/2, (27+5sqrt29)/2, (146+24sqrt37)/2; at 17,41,73,89,97 they equal 1. This is a genuine arithmetic distinction even when the full unit product is identically 1 for all interval boards. The plus-product at 13 is (75+19sqrt13)/2 with norm 233. These are exact arithmetic observations, not a cutoff.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [ramified Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2), [primitive-mode Vandermonde](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc). Peer [odd multiplication wedge target bank](https://github.com/eliottcassidy2000/each-problem/commit/96cbd0ec83c4502bca2608863ee220cedf44cbcf) likewise retains the coordinate lost by aggregate products. Here the quadratic split detects the signed doubling behavior before forming the full norm. It neither establishes an all-prime norm extremum nor any Hamilton or Fermat conjecture.
