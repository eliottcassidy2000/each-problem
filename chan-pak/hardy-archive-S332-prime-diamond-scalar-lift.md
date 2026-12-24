# S332: primitive primes of the diamond recurrence, scalar surjectivity and pair scarcity

Archive index 5390. Source: [commuting diamond](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md) constructs the common ready state D^m(3,1)^T with D=[[39,-8],[11,-2]]. Its exact physical H counts begin 3,109,4003, and 2^m strong histories share that state. The source proves scalar 7-adic surjectivity. Here is the all-prime criterion and the full distinction between one scalar and the named pair.

## All-order sufficient criterion

Let p be an odd prime not dividing 10. Suppose 37²−40=1329 is a quadratic nonresidue mod p, and the matrix has order p²−1 mod p. Write b=(D^(p+1))_12/p mod p, which is integral because D^(p+1) ≡det D·I ≡10I mod p. Assume b is nonzero. Then:

* The physical scalar H_m attains every residue mod p^k, for every k>=1.
* The full ready pair has exact period (p²−1)p^(k−1) mod p^k. Among primitive pairs this is exactly a fraction p^(−(k−1)), since there are (p²−1)p^(2k−2) primitive pairs.
* There is one residue class m0 mod p+1 at which p|H_m. For every a>=1, p^a|H_m is exactly one residue class modulo (p+1)p^(a−1).
* In one full period mod p^k, every scalar residue divisible by p appears exactly p−1 times; every other residue appears at least p−1 times. At k=2, for each nonzero residue h mod p, one distinguished lift has 2p−1 appearances and the other p−1 lifts each have p−1 appearances.

These are sufficient conditions on physical recurrence parameters, not a proof there are infinitely many primitive primes for this algebraic unit. Exact scalar coverage does not imply arbitrary absolute count coverage.

Proof. Irreducibility identifies the two-dimensional module over F_p with F_(p²), and D acts by multiplication by a primitive element. Hence the initial nonzero state visits every nonzero pair once in the period s=p²−1. Its projective orbit has length p+1, giving the unique zero line phase.

Writing D^(p+1)=10I+pZ, the first-row off-diagonal of L=(D^s−I)/p mod p is (p−1)10^(p−2) Z_12, nonzero by hypothesis. Binomial lifting gives D^(s p^r) ≡ I+p^(r+1)L mod p^(r+2), with exactly that first nonzero depth, proving the full period assertion. For a fixed base state (h,e), the derivative of the scalar coordinate by a time jump s at the next p-adic place is L_11 h+L_12 e. If h=0 every nonzero e works; if h≠0 there are p−1 working e and one exceptional e. Lifting the time index digit by digit on each nonzero-derivative branch is a bijection onto the scalar lifts of h: each base state has exactly p^(k−1) time positions in the full period, and each target lift takes exactly one. This proves the occupancy and surjectivity statements; the sole singular branch at a nonzero h has all p next-time digits equal in the scalar mod p², giving the refined k=2 multiplicities.

For zero phases use Y=D^(p+1)/10 as a rational p-integral matrix. Y≡I mod p and (Y−I)_12/p is a unit. Put x0=D^m0(3,1)^T with x0 mod p=(0,e0), e0!=0. Then f(l)=(Y^l x0)_1/p is an integral p-adic function, and f(l+c p^r)−f(l) ≡ c p^r Z_12 e0/10 mod p^(r+1). Binomial lifting proves bijection modulo every p^a. Since the dropped factor 10^l is a unit, this yields the claimed unique exponent phase for every valuation threshold. The pair orbit, however, has only p^(k−1) lifts of each base pair, not p^(2k−2). This is a literal rank-one limitation of the time coordinate.

## Finite prime census

Among odd primes <=2000 excluding 5 there are 148 with nonsquare discriminant. Exactly 42 pass the primitive-order test, and all 42 have nonzero b in this range:
[{"p":7,"c":6},{"p":17,"c":6},{"p":47,"c":20},{"p":113,"c":35},{"p":131,"c":33},{"p":193,"c":121},{"p":223,"c":213},{"p":233,"c":194},{"p":263,"c":165},{"p":313,"c":174},{"p":337,"c":181},{"p":379,"c":293},{"p":389,"c":179},{"p":419,"c":160},{"p":487,"c":407},{"p":491,"c":178},{"p":509,"c":316},{"p":541,"c":368},{"p":571,"c":421},{"p":619,"c":47},{"p":709,"c":479},{"p":743,"c":513},{"p":857,"c":108},{"p":863,"c":143},{"p":887,"c":493},{"p":941,"c":62},{"p":953,"c":487},{"p":1019,"c":447},{"p":1021,"c":739},{"p":1291,"c":416},{"p":1447,"c":1438},{"p":1543,"c":237},{"p":1621,"c":1505},{"p":1663,"c":756},{"p":1709,"c":652},{"p":1777,"c":1530},{"p":1783,"c":833},{"p":1811,"c":294},{"p":1823,"c":1592},{"p":1847,"c":599},{"p":1873,"c":862},{"p":1913,"c":1639}]
The list is a finite exact census, not a density estimate. Check irreducibility by Euler's criterion (exclude p|1329), matrix order by factoring p²−1 and excluding powers divided by each prime factor, then test the upper-right entry after exponentiation modulo p². Independently enumerate the complete periods at the first four primes:
[
  {
    "p": 7,
    "m0": 3,
    "rows": [
      {
        "k": 1,
        "mod": 7,
        "L": 48,
        "min": 6,
        "max": 7,
        "zeroHits": 6
      },
      {
        "k": 2,
        "mod": 49,
        "L": 336,
        "min": 6,
        "max": 13,
        "zeroHits": 6
      },
      {
        "k": 3,
        "mod": 343,
        "L": 2352,
        "min": 6,
        "max": 20,
        "zeroHits": 6
      }
    ]
  },
  {
    "p": 17,
    "m0": 6,
    "rows": [
      {
        "k": 1,
        "mod": 17,
        "L": 288,
        "min": 16,
        "max": 17,
        "zeroHits": 16
      },
      {
        "k": 2,
        "mod": 289,
        "L": 4896,
        "min": 16,
        "max": 33,
        "zeroHits": 16
      }
    ]
  },
  {
    "p": 47,
    "m0": 41,
    "rows": [
      {
        "k": 1,
        "mod": 47,
        "L": 2208,
        "min": 46,
        "max": 47,
        "zeroHits": 46
      },
      {
        "k": 2,
        "mod": 2209,
        "L": 103776,
        "min": 46,
        "max": 93,
        "zeroHits": 46
      }
    ]
  },
  {
    "p": 113,
    "m0": 68,
    "rows": [
      {
        "k": 1,
        "mod": 113,
        "L": 12768,
        "min": 112,
        "max": 113,
        "zeroHits": 112
      },
      {
        "k": 2,
        "mod": 12769,
        "L": 1442784,
        "min": 112,
        "max": 225,
        "zeroHits": 112
      }
    ]
  }
]
For p=7 this reproduces the source zero phase 3 mod 8; at p=17,47,113 the first phases are 6,41,68, respectively. The general proof is independent of these finite controls.

Three archive roots: [fixed-size Galois phases](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/FIXED_SIZE_GALOIS.md), [eight-bit odometer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/EIGHT_BIT_ODOMETER.md), [reciprocal Pell cycle rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/RECIPROCAL_CYCLE_RIGIDITY.md). The peer's [exact sign-period register](https://github.com/eliottcassidy2000/each-problem/commit/0389a28a1235c10900a7e096065551ed39c9e844) likewise retains the finite phase; our single temporal coordinate exhausts scalar residues even as full vectors grow too numerous to visit. These remain sparse physical counts, not full Chan–Pak coverage.
