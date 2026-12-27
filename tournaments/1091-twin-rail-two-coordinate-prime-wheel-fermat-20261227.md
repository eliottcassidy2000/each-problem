# A two-coordinate wheel non-cover for the recurrent 1091/1093 rail

Use [the literal contact flip and balanced padding formula](https://github.com/eliottcassidy2000/each-problem/commit/58f8b0bb9c14e1175ebee51dd47f191cd5527fd0), F(X)=1536X^2−492X+49 and F(X)−2, X=2^k. At k=4 the two actual primes are 385393 and 385391. This is the analogue of the peer's marked two-coordinate obstruction for the 599/601 rail, not a prime production claim.

The multiplicative orders at those primes are respectively 64232=2^3·7·31·37 and 192695=5·17·2267 (trial division and order division tests). Choose r=2267,s=37. Let M be the lcm of the orders of 2 at all odd primes <=10^7; freeze every primary coordinate of k mod M at k=4 except the r- and s-primary coordinates, which remain unrestricted. For every prime p with order coprime to rs, the outputs are exactly the original twin residues, not zero. The only possible divisors of the original twin values themselves do have one of the chosen coordinates.

At any other prime p, let R be the entire r,s-primary part of ord_p(2). In this slice the X coordinate ranges uniformly over 16·μ_R in F_p^×: the frozen complementary part leaves exactly a cyclic coset of R elements, and CRT makes each appear equally often. Therefore if t_p distinct roots of the union of the two quadratics pass X^R=16^R, the excluded fraction is precisely t_p/R for that prime. Counting primes with p−1 divisible by r or s suffices; this overcounts potential orders but not actual root tests. The first mixed candidate starts at 1+2rs. Primes 2 and 3 cannot divide either odd rail (direct modular check).

Exact sieve through 10,000,000, trial factor p−1, divide each prime factor from order while modular powers equal 1, and solve the two quadratic congruences with Tonelli–Shanks. All modular products stay below 10^14, so exact integer arithmetic in binary64 is sufficient here. Screening 18,766 prime candidates (seven with p−1 divisible by both r,s), only the following eight have roots in the coset; rows are [p,ord_p(2),R,root list]:
[
  [
    1777,
    74,
    37,
    [
      459
    ]
  ],
  [
    1999,
    333,
    37,
    [
      818
    ]
  ],
  [
    13691,
    13690,
    1369,
    [
      13673
    ]
  ],
  [
    244837,
    244836,
    2267,
    [
      39394
    ]
  ],
  [
    385391,
    192695,
    2267,
    [
      16
    ]
  ],
  [
    385393,
    64232,
    37,
    [
      16
    ]
  ],
  [
    1174307,
    1174306,
    83879,
    [
      264040
    ]
  ],
  [
    1519591,
    253265,
    50653,
    [
      785056
    ]
  ]
]

All others contribute zero. The union bound on the marked slice is exactly
3/37 + 1/37^2 + 2/2267 + 1/(37·2267) + 1/37^3 < 0.083.
In particular MORE THAN 91.7% of this periodic slice survives even the entire bank of primes up to ten million, including both prime-equality endpoints of k=4. Every surviving residue has arbitrarily large exponents avoiding that entire finite bank. No assertion that these exponents give primes, that the bank all the way to infinity cannot cover, or that Chan–Pak is proved.

Replay: for odd p up to 10^7 with p prime and (p−1) divisible by 37 or 2267, compute order as above, then R = maximal divisor of order supported on {37,2267}. For R>1 and c in {49,47}, compute all roots of 1536X²−492X+c by discriminant square root, with inverse of 3072. Keep nonzero roots with modular power equal to 16^R; deduplicate. Count each as 1/R. This is an independent two-axis residue obstruction on a second recurrent rail, not the earlier 599/601 large-wheel scan.