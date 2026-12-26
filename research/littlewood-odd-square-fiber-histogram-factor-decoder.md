# The square-fiber histogram reads the prime factorization

Littlewood transfer 661, raw ordinal 398. [S116i5](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126) treats odd n=2a+1 as consecutive pairs, with a=(n−1)/2 the prime quadratic-residue count. The exact arithmetic question is what the residue *collision profile* reveals even after all residue names are forgotten. The formal logarithm is only a change of coordinate; it does not imply a number-theoretic uncertainty principle or explain the 7,21 Hamilton gaps.

## 1. Prime squares and the full fiber histogram

For odd n≥3 let R_n(y)=#{x mod n:x²=y mod n}; write H_n(k)=#{y mod n:R_n(y)=k} for k≥1. The following is a reconstruction theorem: the finite unmarked histogram H_n determines the complete factorization of n, even without the value of n as extra input. Of course n=Σ k H_n(k); the issue is recovering all prime powers from their relative square multiplicities.

At p^e the nonzero square classes have even valuation 2j<e. There are φ(p^{e−2j})/2 such square classes with root multiplicity 2p^j. The zero class has multiplicity p^floor(e/2). Proof: strip p^j from a root; the two unit square roots at p^{e−2j} lift to p^j choices each. The zero condition is p^ceil(e/2)|x. By CRT, all local multiplicities multiply and histogram masses multiply under multiplicative convolution.

Number of distinct square values including zero is S(n)=∏S(p^e), where S(p^e)=φ(p^e)/2+S(p^{e−2}) for e≥2, S(1)=1 and S(p)=(p+1)/2. Equivalently
    S(p^e)=(p^{e+1}+p+2)/(2(p+1)) if e even;
    S(p^e)=(p^{e+1}+2p+1)/(2(p+1)) if e odd.
At an odd prime, the half-wedge 0,…,(p−1)/2 is injective under squaring. For every odd composite at least one nontrivial collision occurs (see §3). Thus having exactly (n−1)/2 distinct nonzero squares characterizes odd primes. The prime-power deficit from the expected (p^e+1)/2 is (p^e−1)/(2(p+1)) for even e, (p^e−p)/(2(p+1)) for odd e. Even the near-prime square case has a deficit of (p−1)/2.

## 2. Exact factor decoder without knowing the names of any square classes

For a supported k let odd(k)=k/2^v₂(k), and define S={odd(k):H_n(k)>0}.

**Repeated prime identities.** The divisibility-minimal elements of S minus {1} are precisely the primes p for which p²|n. Every odd part is a product of powers of these primes by the local formula. Each such prime p occurs by itself: take all other local square classes of valuation zero, and at p^e choose the zero class when e=2, or a nonzero square of valuation 2 when e≥3. No factoring of the supplied multiplicity keys is needed for this step, just divisibility comparisons.

**Repeated prime exponents.** Let r=max_{H_n(k)>0}v₂(k), the number of distinct primes (attained by unit square classes at all slots). For each recovered repeated p define j_p=max v_p(k), which equals floor(e_p/2). At maximum j_p the local factor can have v₂=1 iff e_p is odd: the nonzero square of valuation 2j_p exists iff 2j_p<e_p. All other slots can be units, so
    e_p=2j_p+1[there is supported k with v_p(k)=j_p and v₂(k)=r].
This decodes the exponent from support alone.

**Remaining simple primes.** In the pure dyadic slice K(z)=Σ_{j≥0}H_n(2^j)z^j, every repeated slot must use a unit square (all other root counts have an odd prime factor), while a simple prime slot permits its zero class or a unit square. Consequently
    K(z) = z^s (∏_{p repeated}φ(p^e)/2) ∏_{q simple}(1+(q−1)z/2),
where s is the number of repeated primes. Divide out the known prefactor. The linear factors of the residual polynomial are unique, and recover the remaining distinct primes q=1+2a from the factors 1+az. This reconstructs every factor of n. In particular the squarefree case needs only the dyadic histogram, and that histogram is the elementary-symmetric polynomial in the half-prime gaps. Evaluating at z=1 is only the total number of square values and loses the named linear factors.

The decoder needs the support of the histogram plus the pure-power-of-two bin counts, not all coefficient values. For an odd n one can equivalently start from the histogram of folded root multiplicities on 0,…,(n−1)/2 if the zero fiber is separately marked: double every fiber size except the single zero fiber of size c₀, whose full size is 2c₀−1. Without this mark one cannot use this conversion blindly.

## 3. Exact square collision tariff and factor witness

The [mixed-modulus divisor wedge](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/hardy-gilbreath-square-read-mixed-modulus-divisor-wedge.md) already proves the first square collision for arbitrary modulus. In the odd half-wedge it has a useful factoring interpretation: let d be largest divisor of n not exceeding sqrt(n). Then earliest upper endpoint is (d+n/d)/2 with lower endpoint (n/d−d)/2. A composite d>1 makes the upper endpoint ≤(n−1)/2. For any collision with b>a≥0, n|(b−a)(b+a). Split the prime powers of n between factors to obtain d'|b−a, n/d'|b+a, hence 2b≥d'+n/d'≥d+n/d. Equality is attained by the displayed pair, and gives a factor via gcd(b−a,n). This is a witness, not a fast factoring algorithm.

A new full-wedge count is
    C(n)=#{0≤a<b≤(n−1)/2:a²=b² mod n}
         =( Z(n)+2r₀−2n−1 )/8,
where r₀=∏p^floor(e/2) and
    Z(n)=Σ_{u mod n}gcd(u,n)=∏[p^e+e p^{e−1}(p−1)].
Proof: the invertible transform (x,y)→(x−y,x+y) identifies ordered square-root collisions modulo n with n|uv, giving Z. For folded fiber sizes c, full sizes are 2c except zero, which has full size 2c₀−1. Thus Z=4Σc²−4c₀+1 and 4c₀=2r₀+2; since Σc=(n+1)/2, subtract diagonals and divide by two. At p², C=(p²−1)/8; at distinct p,q, C=(p−1)(q−1)/4, so the single C(n) read together with n and the distinct-semiprime promise recovers p+q=n+1−4C and the two roots of the resulting quadratic. For general n, do not infer factorization from one collision count; the histogram proof uses much more data.

## 4. Replay

Direct enumeration for all 2,499 odd n from 3 through 4,999, totaling 6,249,999 root-square evaluations. Decode each histogram by the procedure in §2 and independently compare trial factorization. Separately enumerate half-wedge fibers and compare C formula; all match. Examples:
[
  {
    "n": 9,
    "f": [
      [
        3,
        2
      ]
    ],
    "hist": {
      "2": 3,
      "3": 1
    },
    "cs": 1
  },
  {
    "n": 15,
    "f": [
      [
        3,
        1
      ],
      [
        5,
        1
      ]
    ],
    "hist": {
      "1": 1,
      "2": 3,
      "4": 2
    },
    "cs": 2
  },
  {
    "n": 27,
    "f": [
      [
        3,
        3
      ]
    ],
    "hist": {
      "2": 9,
      "3": 1,
      "6": 1
    },
    "cs": 4
  },
  {
    "n": 45,
    "f": [
      [
        3,
        2
      ],
      [
        5,
        1
      ]
    ],
    "hist": {
      "2": 3,
      "3": 1,
      "4": 6,
      "6": 2
    },
    "cs": 13
  },
  {
    "n": 105,
    "f": [
      [
        3,
        1
      ],
      [
        5,
        1
      ],
      [
        7,
        1
      ]
    ],
    "hist": {
      "1": 1,
      "2": 6,
      "4": 11,
      "8": 6
    },
    "cs": 47
  },
  {
    "n": 225,
    "f": [
      [
        3,
        2
      ],
      [
        5,
        2
      ]
    ],
    "hist": {
      "4": 30,
      "6": 10,
      "10": 3,
      "15": 1
    },
    "cs": 118
  },
  {
    "n": 315,
    "f": [
      [
        3,
        2
      ],
      [
        5,
        1
      ],
      [
        7,
        1
      ]
    ],
    "hist": {
      "2": 3,
      "3": 1,
      "4": 15,
      "6": 5,
      "8": 18,
      "12": 6
    },
    "cs": 229
  },
  {
    "n": 945,
    "f": [
      [
        3,
        3
      ],
      [
        5,
        1
      ],
      [
        7,
        1
      ]
    ],
    "hist": {
      "2": 9,
      "3": 1,
      "4": 45,
      "6": 6,
      "8": 54,
      "12": 11,
      "24": 6
    },
    "cs": 949
  }
]
The replay is reproducible by incrementing R[x*x%n] for each x=0,…,n−1, collecting positive-size bins, computing divisibility-minimal odd parts, then maximum valuations and dividing the dyadic polynomial by its normalized linear factors. At this finite scale the factors can be found by exact trial of a=1,…,max coefficient; no claim of efficient raw histogram acquisition is made. For wedge collisions increment an accumulator by the prior count in the current square fiber before inserting each new a.

## 5. Three archive roots and external-task boundary

- [Hardy's first square-read collision divisor wedge](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/hardy-gilbreath-square-read-mixed-modulus-divisor-wedge.md) supplies the first-contact boundary; the new read counts every collision and recovers prime powers from their histogram.
- [Harmonic collision divisor Möbius prime tuples](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/harmonic_collision_divisor_mobius_prime_tuple_20261210.md) separates actual prime occurrence from CRT weights. The present CRT product is exact for square multiplicity, not a prime-adjacency estimate.
- [Octahedral Fermat forks](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/prime_cycle_surfaces_20261207/OCTAHEDRAL-FORKS.md) separates local collision type from the global named type. For a squarefree Fermat number the dyadic slice polynomial exposes the local factors, but furnishing that slice is not a proof of compositeness.
- The [peer's named Fano subplane overlap spectrum](https://github.com/eliottcassidy2000/each-problem/commit/b4280215cad85cb4c0bb83d354ef2df0aa8153d3) is a useful contrast: the histogram here is recoverable because CRT and the unique linear factors give a proved reconstruction, not because every unmarked histogram is injective.

Next: investigate whether a small subset of dyadic collision moments or square samples determines the polynomial in useful restricted classes. No efficient general integer factoring, primality shortcut, Gilbreath proof, or Fermat-prime classification is claimed.
