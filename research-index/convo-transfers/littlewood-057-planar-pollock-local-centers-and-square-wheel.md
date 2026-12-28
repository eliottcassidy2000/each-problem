# Convo passage 57 — constructible planar Pollock centers and the parity-sensitive square-shell wheel

Read the entire 28,673–29,118 range. Source moves from the paired prime-shell residue channels to the four-centered-tetrahedra plus a fifth term and its planar sum-of-two-squares chart. The advanced FCC cubic feasibility is a separate three-dimensional problem. We give the exact local feasibility of the simpler planar center, plus a parity-dependent CRT law for the prime-shell center itself.

## All prime-power image sizes for the centered tetrahedral value

Use F(t)=(t³−t)/6. The planar chart from the source requires
N=4F(m)+F(t)+m(u²+v²),
with actual nonnegative indices m±u,m±v,t. First the center congruence is F(t)≡N−4F(m) mod m. For primes p≥5 it reduces to x³−x≡6N mod p for t=x.

Let h(x)=x³−x over F_p. Put χ the quadratic character. If r(y)=# h^{-1}(y), then r(y)∈{0,1,2,3}, and
#r=2 is b=1+χ(3),
#r=3 is (p−χ(−3)−3−3χ(3))/6,
#r=0 is (p−χ(−3))/3,
#r=1 is p−2b−3·#r=3.
Proof. Two distinct roots in a fiber satisfy x²+xy+y²=1. The full conic has p−χ(−3) points: by completing the square it is U²+3y²=4, and for a nonzero quadratic shift the standard character sum Σ χ(y²−a)=−1 follows by counting factorizations (u−y)(u+y)=−a. The diagonal x=y contributes b, from 3x²=1. The ordered distinct collision count is therefore p−χ(−3)−b. The two-root fibers arise exactly at a critical point (derivative 3x²−1 zero) with a double root and another simple root. The critical values are distinct, since h(x)=−2x/3 there; there are b of them. Thus 2·#r=2+6·#r=3 is the ordered collision count. Together with Σ_y r(y)=p this gives the stated counts. In particular
**|im F mod p|=(2p+χ(−3))/3.**

Every represented residue has a simple root: cubic fibers without repeated roots obviously do; a double root is accompanied by a third distinct root (no triple root at p≥5). Use the elementary one-digit Hensel recurrence at a simple root to lift *every* represented target residue to every p-power and any chosen higher target digits. Unrepresented residues cannot lift. Therefore
|im F mod p^a|=p^{a−1}(2p+χ(−3))/3.
This exact fraction of missing residues cannot be repaired by taking higher powers of the same prime center.

The denominator primes 2 and 3 have a complementary universal section. Set t=6w. Then F(6w)=36w³−w. Its difference for w,w' is
(w−w')[36(w²+ww'+w'²)−1],
whose quotient is a unit at both 2 and 3. Thus the map is an exact p-adic isometry and permutation at every 2-power and 3-power, hence at every modulus 2^a3^b by CRT.

## Constructive congruence theorem for a planar center

For every m≥1 and integer N the planar center equation is soluble in a multiple-of-six t iff N mod p belongs to im F mod p for each p≥5 dividing m. Necessity is the reduction above. For sufficiency, at each such p pick a simple root, apply Hensel to the full congruence F(t)≡N−4F(m) modulo the p-power part of m, and impose t=6w (6 is a unit there). At p=2,3 solve 36w³−w directly by its isometry. CRT yields a particular w modulo m.

More strongly, once that gate holds, any prescribed radius residue R_0 modulo L is attainable if the prime factors of L lie among the prime factors of m together with 2 and 3: solve
F(6w) ≡ N−4F(m)−mR_0 mod mL.
The same simple roots lift because the new term mR_0 is zero modulo each p|m. Extra 2,3 factors are handled by the universal section. Thus at every local place of the chosen center the residual radius can be made a unit or given desired square residues, without sacrificing the center integrality. The exact fraction of N mod m passing the center gate is
Π_(p|m,p≥5) (2+χ_p(−3)/p)/3.
All 2,3-smooth centers are locally admissible for every N. This is a finite construction in congruence space, not the missing bounded geometric existence: the representative 6w can be as large as 6mL, and the actual radius still must be nonnegative, bounded by (m−1)² and a sum of two integer squares. Neither Hensel lifting nor the CRT provides those archimedean constraints.

Replayed every prime p≤199, p≥5 (44 counts), all exponents 1..3 at p=5,7,11,13,17,19 (18 lift counts), and 30 moduli 2^a3^b through a=5,b=4. First fiber histograms in the order r=0,1,2,3:
{
  "checks": 44,
  "lifts": 18,
  "smooth": 30,
  "rows": [
    [
      5,
      [
        2,
        2,
        0,
        1
      ]
    ],
    [
      7,
      [
        2,
        4,
        0,
        1
      ]
    ],
    [
      11,
      [
        4,
        4,
        2,
        1
      ]
    ],
    [
      13,
      [
        4,
        6,
        2,
        1
      ]
    ],
    [
      17,
      [
        6,
        8,
        0,
        3
      ]
    ],
    [
      19,
      [
        6,
        10,
        0,
        3
      ]
    ],
    [
      23,
      [
        8,
        10,
        2,
        3
      ]
    ],
    [
      29,
      [
        10,
        14,
        0,
        5
      ]
    ]
  ]
}

## Square-shell parity and the cyclotomic wheel

The paired-shell center is c_ε(n)=n²+n+ε where ε=n mod2. At an odd prime p, both flanks c−d,c+d are unblocked for p−2 residues of d if p∤c, and p−1 if p|c. With n and d uniform across complete residues (their parity restrictions are independent of odd CRT), let s_ε(p)=#{n mod p:c_ε(n)=0}. Then s_0(p)=2, s_1(p)=1+χ_p(−3) for p≥5, and s_1(3)=1. Consequently the exact local joint survival is
1−2/p+s_ε(p)/p²,
relative to the product of the two marginal survivals (1−1/p)² the factor is
1+(s_ε(p)−1)/(p−1)².
For even n it is always a positive correction. For odd n the center is Φ₃(n)=n²+n+1, so primes p≡2 mod3 never divide it and give a *negative* correction; primes p≡1 mod3 give a positive one on averaging; p=3 is neutral. In fact for odd n≡1 mod3 its center has 3-adic valuation exactly one, by substituting n=1+3j. This is an exact cyclotomic distinction between the two center rails, not just their parity.

Over a finite complete CRT bank the two-dimensional pair survival density factors by independence of residues; normalized against the two separate marginal products it is the product of 1+1/(p−1)² for the even center, or 1+χ_p(−3)/(p−1)² (factor 1 at p=3) for the odd center. Both infinite products converge to positive constants because the sum of absolute deviations converges. The actual d interval depends on n and is vastly shorter than the full CRT period; the positive product and marginal densities give no uniform prime-in-every-square-shell guarantee. Exact local residue histograms:
[
  {
    "p": 3,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 5
      },
      {
        "e": 1,
        "centers": 1,
        "both": 4
      }
    ]
  },
  {
    "p": 5,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 17
      },
      {
        "e": 1,
        "centers": 0,
        "both": 15
      }
    ]
  },
  {
    "p": 7,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 37
      },
      {
        "e": 1,
        "centers": 2,
        "both": 37
      }
    ]
  },
  {
    "p": 11,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 101
      },
      {
        "e": 1,
        "centers": 0,
        "both": 99
      }
    ]
  },
  {
    "p": 13,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 145
      },
      {
        "e": 1,
        "centers": 2,
        "both": 145
      }
    ]
  },
  {
    "p": 17,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 257
      },
      {
        "e": 1,
        "centers": 0,
        "both": 255
      }
    ]
  },
  {
    "p": 19,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 325
      },
      {
        "e": 1,
        "centers": 2,
        "both": 325
      }
    ]
  },
  {
    "p": 23,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 485
      },
      {
        "e": 1,
        "centers": 0,
        "both": 483
      }
    ]
  },
  {
    "p": 29,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 785
      },
      {
        "e": 1,
        "centers": 0,
        "both": 783
      }
    ]
  },
  {
    "p": 31,
    "cs": [
      {
        "e": 0,
        "centers": 2,
        "both": 901
      },
      {
        "e": 1,
        "centers": 2,
        "both": 901
      }
    ]
  }
]

The same discriminant −3 governs the split/nonsplit conic in the *planar Pollock chart* and the signed square-shell covariance: the former has image fraction (2p+χ(−3))/(3p), the latter's correction sign is χ(−3). This is a literal shared local field register. Compare the [FCC prime-power feasibility](https://github.com/eliottcassidy2000/each-problem/commit/4554c507a0bcc7faf4151dba74151d7273ba3d46), [dual Eisenstein square rails](https://github.com/eliottcassidy2000/each-problem/commit/5524d0968c78b89fc86ef775daefedb4a7c8e6a1), and [paired floor zero-divisor observer](https://github.com/eliottcassidy2000/each-problem/commit/ee09b32d4e6f8719041f9e9f3efbbb1333747038). The new modular theorem concerns the restrictive planar chart; finding bounded physical points, Pollock's full conjecture, Legendre, and Fermat completeness remain open.
