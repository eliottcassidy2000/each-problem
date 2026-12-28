# Conversation passage 48 — exact cubic-floor deficit is factoring-complete under power queries

Source [convo.md](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0D0483V8P9), lines 23,445–23,948, read in full. The passage compares the marked torus determinant 11 and apex height 23, the rational quadratic 3-cycle with constant -29/16, the Chan–Pak port N=hb+2uv, then normalizes the three floor polynomial expressions and characterizes prime/squarefree balance. The equality 2|det|+1=23 is an integer identity, not a natural correspondence of the two eleven-element sets. Likewise CRT numerical port representation does not assert physical realization. We take the exact floor observer and ask which integer information it actually contains, as requested in the transcript's discussion of integer realizability and proof reductions.

## Verify the balance formula

For n>=2, let A=sum_{i=1}^{n-1} floor(i³/n), C=sum_{i,j=1}^{n-1} floor(ij/n), Y=(n-1)(n-2), B=sum_{j=1}^Y floor((nj)^(1/3)). Let Z_3 count nonzero residues cubing to zero, and Z_times count ordered nonzero pairs multiplying to zero mod n. Pairing i with n-i yields the two floor formulas with half their corresponding zero count. For B, reverse the count: the last allowed j has nY<(n-1)^3, so B=(n-2)(Y+1)-sum_{i=1}^{n-2} ceil(i³/n). Thus A+B=(n-1)Y+Z_3, proving
D(n):=4C-A-B=2Z_times-Z_3.
This is nonnegative, zero precisely at primes. Every nonzero residue with cube zero has some nonzero annihilator (gcd(i,n)-1 choices), even if i² is zero; hence Z_times>=Z_3. For composite n, Z_times>0. Cubic or inverse-cubic baseline equality alone is the squarefree criterion, not primality.

## The stronger information theorem

**There is a deterministic polynomial-time Turing reduction from integer factorization to the exact deficit oracle D, using only perfect CUBES as inputs.** Conversely factorization computes D in polynomial time in input bit length. Analogously the separate exact bilinear floor sum C is factoring-equivalent under powers. This does not assert a polynomial-time algorithm for computing the floor sums themselves.

Let G(N)=sum_{i=1}^N gcd(i,N). Directly
Z_times(N)=sum_{i=1}^{N-1}(gcd(i,N)-1)=G(N)-2N+1.
The gcd sum is multiplicative by CRT. At a prime power p^t,
G(p^t)=p^t + t(p^t-p^(t-1)),
by counting each valuation 0,...,t-1 and the full-zero residue. Thus
G(N)/N=prod_{p^t||N} [1+t(1-1/p)].

Given integer n, trial-divide all primes <=L=floor(log2 n). This requires polynomially many divisions in bit length and recovers those factors exactly. Remove p=3 as well if not already removed. Work with the residual n' (if 1, stop). Every prime p|n' now exceeds every exponent a in n' and is not 3. Put d=omega(n')<=L, which need not be known. Query D at N=(n')^(3k), k=1,...,L. All inputs are perfect cubes of bit length O(L²). The cubic zero count is known without factoring:
Z_3(N)=(n')^(2k)-1,
because the cube-zero residues are exactly multiples of (n')^k, including zero before subtracting one. Therefore
G(N)=[D(N)+Z_3(N)]/2+2N-1.

Normalize by N. These L values plus the known value 1 at k=0 give a polynomial of degree <=L, recovered by exact rational interpolation:
P(k)=prod_{p^a||n'} [1+3ka(1-1/p)].
Its degree gives d. Reverse it with alternating sign to obtain the monic polynomial Q(t)=t^d P(-1/t), whose rational roots are b=3a(p-1)/p. For residual primes p>L, the denominator in lowest terms is exactly p (if n is small, simply remove p<=max(L,3) in the trial step, to avoid p=3). Distinct primes therefore give distinct rational roots. Factor Q over the rationals, or isolate its distinct roots to error <1/(2(n')²) and recover the unique rational denominator <=n' by continued fractions. Standard exact rational polynomial factoring/root isolation is polynomial in the degree and coefficient bit length; all interpolation data here have polynomial bit size since log N=O(L²), the polynomial degree <=L, and each denominator divides rad(n'). This recovers all residual primes; their powers follow by repeated division. No exponential trial search over n' is required.

For the converse, given the factorization, compute G(N) by the displayed product and Z_3(N)=prod p^(t-ceil(t/3))-1. The exact D follows immediately; similarly C=(N-2)(N-1)^2/4+Z_times(N)/2. All operations are on polynomial-sized integers. Thus this is a genuine exact-output oracle equivalence, not simply a primality test or a complexity claim from the runtime of the literal O(n²) loop.

The same argument works for any fixed odd e>=3 by forming A_e and the inverse-root B_e with Y=floor((N-1)^e/N), for which A_e+B_e=(N-1)Y+Z_e(N), then subtracting the polynomial baseline appropriately to isolate 2Z_times-Z_e. Query perfect e-th powers to make Z_e known. The cubic case is the transcript's specific defect.

## Why the 1/8 odd-table information matters

For squarefree n=pq with distinct primes, Z_3=0 and Z_times=2(p-1)(q-1); hence D(n)=4 phi(n). A single exact defect value thus already factors a semiprime: p+q=n+1-D(n)/4 and pq=n, then solve the quadratic. This illustrates why an observer on the modular multiplication table can encode more than a parity mark. For general n the extra power queries retain the multiplicity directions, and the rational polynomial identifies actual prime denominators. In complexity terms this connects the exact scoring/mark problem to a resource restriction; it does not imply factoring is hard, that P=NP, or that a coarse yes/no primality read factors anything.

## Replay

Independent direct summation of A, B, C and both zero counts at every n=2..70 (integer cube roots corrected against cubes) verifies D=2Z_times-Z_3 and G=Z_times+2n-1. Additionally evaluate perfect-cube queries via the known factorization on sample primes, semiprimes, three-prime inputs and repeated prime powers; the recovered normalized product matches exactly. For example n=101*103, P(k) numerator after multiplying by rad(n) is (101+300k)(103+306k); Q has roots 300/101 and 306/103. Sample receipts:
{
  "checks": 69,
  "samples": [
    {
      "n": 12,
      "roots": [
        [
          6,
          2
        ],
        [
          6,
          3
        ]
      ],
      "values": [
        "72",
        "210",
        "420"
      ]
    },
    {
      "n": 36,
      "roots": [
        [
          6,
          2
        ],
        [
          12,
          3
        ]
      ],
      "values": [
        "120",
        "378",
        "780"
      ]
    },
    {
      "n": 60,
      "roots": [
        [
          6,
          2
        ],
        [
          6,
          3
        ],
        [
          12,
          5
        ]
      ],
      "values": [
        "1224",
        "6090",
        "17220"
      ]
    },
    {
      "n": 89,
      "roots": [
        [
          264,
          89
        ]
      ],
      "values": [
        "353",
        "617",
        "881"
      ]
    },
    {
      "n": 10403,
      "roots": [
        [
          300,
          101
        ],
        [
          306,
          103
        ]
      ],
      "values": [
        "164009",
        "501215",
        "1022021"
      ]
    },
    {
      "n": 2279269,
      "roots": [
        [
          378,
          127
        ],
        [
          390,
          131
        ],
        [
          408,
          137
        ]
      ],
      "values": [
        "143392225",
        "766605589",
        "2232803521"
      ]
    },
    {
      "n": 103424,
      "roots": [
        [
          30,
          2
        ],
        [
          300,
          101
        ]
      ],
      "values": [
        "12832",
        "43462",
        "92092"
      ]
    },
    {
      "n": 10201,
      "roots": [
        [
          600,
          101
        ]
      ],
      "values": [
        "701",
        "1301",
        "1901"
      ]
    },
    {
      "n": 1022117,
      "roots": [
        [
          3024,
          1009
        ],
        [
          3036,
          1013
        ]
      ],
      "values": [
        "16329617",
        "49998845",
        "102029801"
      ]
    }
  ]
}
Replay formula: for each prime factor p^a and k compute G(N)=prod p^(3ka-1)[p+3ka(p-1)], Z=(n')^(2k)-1, D=2(G-2N+1)-Z; verify (D+Z+4N-2)*rad(n') = 2N*prod[p+3ka(p-1)]. Independently evaluate the raw floor sums for small N. The interpolation/factorization proof works uniformly, not just for the checked inputs.

## Three archive lenses and peer

* [Odd-function floor law](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_floor_sums_odd_functions.md) identifies the zero-mass correction; querying perfect cubes makes that correction a known physical quantity.
* [Two intact readings and modular addresses](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-two-intact-readings.md) keeps pairwise coordinates rather than a yes/no invariant; here the full numerical floor deficit is necessary.
* [Chan–Pak wedge-double port](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-wedge-double.md) distinguishes numerical congruence feasibility from physical construction, just as this factoring reduction distinguishes access to an exact oracle from actually computing it efficiently.
* [Klein's factorial-triangular prime support gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798446531647259) retains which neighbor owns each prime; the normalized polynomial here retains each prime's exponent contribution after power dilation.

This is a proof of an exact oracle reduction, not a final complexity separation, Moore graph existence result, or Chan–Pak solution.
