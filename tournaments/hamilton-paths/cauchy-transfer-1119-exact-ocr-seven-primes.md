# OCR at seven vertices: distinguish score-fiber primes from variance primes

Transfer 1119, opus S154, [archive](https://github.com/eliottcassidy2000/math/commit/e1f37e05f29fcb7ef3789e1cec79077dbc1d5852). The archive asks for the exact order-seven OCR and its new denominator primes. Its claim that the finite list of exceptional Lie algebra Coxeter values controls them is not proved. Rather than speculating from X_0(p), compute the actual named score fibers.

Define OCR=Var(E[H|s])/Var(H) for uniform labeled tournaments, where s is sorted score sequence. At order seven we obtain

    OCR(7)=2157601171380589308259/2251942069593500275200,
    1−OCR(7)=94340898212910966941/2251942069593500275200,
    denominator=2^9·3·5²·11·17·19·41·43·53·89·109·131·139.

The 456 representative types partition exactly 2^21 labeled boards, in 59 score fibers. Mean H=315/4; variance 206325/128=3²·5²·7·131/128. The denominator primes beyond order six are 17,41,43,53,89,109,131,139 (19 already appears at order five). Prime 7 disappears from the reduced OCR denominator despite occurring in both prior orders. There is no monotonic entry law.

## Exact rational origin of primes
Write N=2^M, N_s=|s|, S_s=sum H over the fiber, Q_s=sum H², S=sum S_s,Q=sum Q_s. Then

    V=(NQ−S²)/N²,
    W=Var(H)−Var(E[H|s])= (sum_s (Q_s−S_s²/N_s))/N,
    1−OCR=W/V.

All denominators of raw moments are powers of two because the uniform sample size is a power of two. Every odd denominator prime of OCR comes from a fiber cardinality N_s, the numerator of V, or both, with cancellation controlled by this exact ratio. This is a mechanism, not merely a coincidence of small primes.

At any odd prime p not dividing the variance numerator, let e=max_s v_p(N_s). If e=0 then OCR is p-integral. If e>0, the coefficient of the most negative potential p-adic valuation of W is, modulo p,

    −N^−1 sum_(s:v_p(N_s)=e) S_s² (N_s/p^e)^−1.

It is nonzero exactly when W (and hence 1−OCR) has valuation −e. Otherwise the leading poles cancel and one proceeds to lower valuations. In particular a unique fiber or one distinct converse pair at maximal p-valuation with p∤S_s forces a denominator p^e (a converse pair gives twice the same contribution, nonzero at odd p). Scores, not genus labels, select the actual primes. For p>n, the orbit mass of a class is n!/|Aut| and its stabilizer size divides n!; hence a fiber-pole at p>n is genuinely a congruence between sums of reciprocal automorphism sizes, not a factor of any individual orbit size.

At order seven p=131 is a variance prime absent from the large score-fiber prime list. The new 17,41,43,53,89,109,139 are actual score-fiber mass primes. Multiple contributions at 43 still do not cancel, as the exact rational computation shows. Similarly at order five 19 comes from variance and 7 from the PoS fiber; at six 13 comes from variance and 7/11 from fibers. The archive's separate “Paley tournament at 5” is not actually a Paley tournament: modulo 5 the quadratic-residue connection set is symmetric and defines a graph, not an antisymmetric tournament. Its H=15 regular five-site example is valid with a different connection set.

## Reproducer (exact orbit enumeration)
Generate the unassigned labeled tournament representative in lexicographic bitmask order. Enumerate its orbit under all n! vertex permutations, marking every newly assigned bitmask and counting its orbit size. Count H by DFS over all directed spanning paths of the representative. For each sorted score key accumulate N_s += orbit size, S_s += orbit size·H, Q_s += orbit size·H². Evaluate the displayed formulas by integer numerator/denominator arithmetic with gcd normalization. The following raw fiber witnesses and exact rational totals are retained:
[
  {
    "n": 5,
    "classes": 12,
    "scoreClasses": 9,
    "mean": "15/2",
    "variance": "285/16",
    "varNumerator": {
      "3": 1,
      "5": 1,
      "19": 1
    },
    "within": "15/28",
    "OCR": "129/133",
    "denom": {
      "7": 1,
      "19": 1
    },
    "complement": "4/133",
    "largeFiberPrimes": [
      {
        "score": "1,2,2,2,3",
        "count": "280",
        "sum": "3480",
        "factors": {
          "2": 3,
          "5": 1,
          "7": 1
        },
        "mean": "87/7",
        "within": "15/28"
      }
    ]
  },
  {
    "n": 6,
    "classes": 56,
    "scoreClasses": 22,
    "mean": "45/2",
    "variance": "585/4",
    "varNumerator": {
      "3": 2,
      "5": 1,
      "13": 1
    },
    "within": "59019/9856",
    "OCR": "460807/480480",
    "denom": {
      "2": 5,
      "3": 1,
      "5": 1,
      "7": 1,
      "11": 1,
      "13": 1
    },
    "complement": "19673/480480",
    "largeFiberPrimes": [
      {
        "score": "1,2,2,2,3,5",
        "count": "1680",
        "sum": "20880",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1
        },
        "mean": "87/7",
        "within": "45/448"
      },
      {
        "score": "1,2,2,2,4,4",
        "count": "1680",
        "sum": "36720",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1
        },
        "mean": "153/7",
        "within": "45/112"
      },
      {
        "score": "0,2,3,3,3,4",
        "count": "1680",
        "sum": "20880",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1
        },
        "mean": "87/7",
        "within": "45/448"
      },
      {
        "score": "1,1,3,3,3,4",
        "count": "1680",
        "sum": "36720",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1
        },
        "mean": "153/7",
        "within": "45/112"
      },
      {
        "score": "2,2,2,3,3,3",
        "count": "2640",
        "sum": "113040",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "11": 1
        },
        "mean": "471/11",
        "within": "405/2816"
      }
    ]
  },
  {
    "n": 7,
    "classes": 456,
    "scoreClasses": 59,
    "mean": "315/4",
    "variance": "206325/128",
    "varNumerator": {
      "3": 2,
      "5": 2,
      "7": 1,
      "131": 1
    },
    "within": "1981158862471130305761/29338278362134151168",
    "OCR": "2157601171380589308259/2251942069593500275200",
    "denom": {
      "2": 9,
      "3": 1,
      "5": 2,
      "11": 1,
      "17": 1,
      "19": 1,
      "41": 1,
      "43": 1,
      "53": 1,
      "89": 1,
      "109": 1,
      "131": 1,
      "139": 1
    },
    "complement": "94340898212910966941/2251942069593500275200",
    "largeFiberPrimes": [
      {
        "score": "1,2,2,3,4,4,5",
        "count": "206640",
        "sum": "13471920",
        "factors": {
          "2": 4,
          "3": 2,
          "5": 1,
          "7": 1,
          "41": 1
        },
        "mean": "2673/41",
        "within": "8870085/671744"
      },
      {
        "score": "1,2,3,3,3,4,5",
        "count": "223440",
        "sum": "17685360",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 2,
          "19": 1
        },
        "mean": "10527/133",
        "within": "326385/19456"
      },
      {
        "score": "2,2,2,2,4,4,5",
        "count": "28560",
        "sum": "2303280",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "17": 1
        },
        "mean": "1371/17",
        "within": "323505/278528"
      },
      {
        "score": "2,2,2,3,3,4,5",
        "count": "183120",
        "sum": "17614800",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "109": 1
        },
        "mean": "10485/109",
        "within": "926415/111616"
      },
      {
        "score": "2,2,2,3,3,3,6",
        "count": "18480",
        "sum": "791280",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "11": 1
        },
        "mean": "471/11",
        "within": "2835/180224"
      },
      {
        "score": "2,2,3,3,3,3,5",
        "count": "72240",
        "sum": "8119440",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "43": 1
        },
        "mean": "4833/43",
        "within": "360675/176128"
      },
      {
        "score": "1,3,3,3,3,3,5",
        "count": "17808",
        "sum": "1668240",
        "factors": {
          "2": 4,
          "3": 1,
          "7": 1,
          "53": 1
        },
        "mean": "4965/53",
        "within": "974925/868352"
      },
      {
        "score": "2,2,2,3,4,4,4",
        "count": "99680",
        "sum": "11622240",
        "factors": {
          "2": 5,
          "5": 1,
          "7": 1,
          "89": 1
        },
        "mean": "10377/89",
        "within": "1984815/729088"
      },
      {
        "score": "1,2,3,3,4,4,4",
        "count": "183120",
        "sum": "17614800",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "109": 1
        },
        "mean": "10485/109",
        "within": "926415/111616"
      },
      {
        "score": "1,2,2,4,4,4,4",
        "count": "28560",
        "sum": "2303280",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "17": 1
        },
        "mean": "1371/17",
        "within": "323505/278528"
      },
      {
        "score": "2,2,3,3,3,4,4",
        "count": "233520",
        "sum": "31454640",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "139": 1
        },
        "mean": "18723/139",
        "within": "8274105/2277376"
      },
      {
        "score": "0,3,3,3,4,4,4",
        "count": "18480",
        "sum": "791280",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "11": 1
        },
        "mean": "471/11",
        "within": "2835/180224"
      },
      {
        "score": "1,3,3,3,3,4,4",
        "count": "72240",
        "sum": "8119440",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "43": 1
        },
        "mean": "4833/43",
        "within": "360675/176128"
      },
      {
        "score": "2,3,3,3,3,3,4",
        "count": "72240",
        "sum": "11103120",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "7": 1,
          "43": 1
        },
        "mean": "6609/43",
        "within": "40005/88064"
      },
      {
        "score": "3,3,3,3,3,3,3",
        "count": "2640",
        "sum": "458640",
        "factors": {
          "2": 4,
          "3": 1,
          "5": 1,
          "11": 1
        },
        "mean": "1911/11",
        "within": "5985/180224"
      }
    ]
  }
]

No extrapolation of a restricted known-prime list, a modular curve, or an exceptional Lie algebra is required. This does not decide whether OCR denominator primes form an infinite set or enumerate all such primes.

Historical bridges: [archive OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [modular minimum vs physical core](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The [peer's integral critical-group seam](https://github.com/eliottcassidy2000/each-problem/commit/93c039458979f8dddbc2b842e50dcb1ecea3ebe1) supplies a useful contrast: it splits actual primary groups, while the rational OCR ratio can cancel a prime entirely. Likewise the [neutral transporter orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a) identifies stabilizers rather than assuming all isomorphism types carry equal mass.
