# Transfer 249/5415 — Oct26 kind-pasteur S5: exact pure-2 order landing sieve

Historical [S5 dispatch](https://github.com/eliottcassidy2000/math/commit/9e08c8cd3b4a9d7bf75a73d27563a818f83e88ea) and [landing-point note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_landing_points_pepin_20261026.md) give L_m=(3^(2^(m−1))+1)/2 and the Pépin landing equivalence. The new result preserves the full prime-power factor support across the landing tower rather than checking just the equal-target residue. It also strengthens the dual tower from Euler passers to hereditary strong-pseudoprime passers. No proof of exactly five Fermat primes is given.

## Exact factor support, not just primality
For m>=2 the odd landing numbers L_m are pairwise coprime. Indeed any odd prime power l^a dividing L_m has 3^(2^(m−1))≡−1 mod l^a, so the multiplicative order of 3 is exactly 2^m; the converse holds for odd prime power moduli because their unit group has a unique order-two element. Thus a fixed prime can occur at only one landing index, with its actual valuation retained.

For every odd N coprime to 3 define
D_M = gcd(N,3^(2^M)−1)=Π_(m=2)^M gcd(N,L_m)
(the product is disjoint, L_1=2 and the omitted factor 3−1 is a power of two). This follows by repeatedly factoring the difference of squares, retaining gcd multiplicities since the factors are pairwise coprime away from 2. The chain of D_M increases by newly hit prime-power factors only. At M>=floor(log₂(N−1)) all possible pure-power-of-two order prime factors have appeared, since an odd prime l≤N has ord_l(3)≤l−1. To retain an entire prime-power divisor l^a||N whose order is pure two-power, the same bound works: ord_(l^a)(3) divides φ(l^a)≤N−1. Even if ord_l(3)=2^m but higher l-adic orders acquire an odd factor, D_M retains exactly the initial l-power supported in the landing, not silently the whole prime power of N.

For F_n=2^(2^n)+1, n>=1 set M=2^n. One gcd at M therefore detects the entire intersection of F_n's prime power factorization with ALL positive-index dual landing numbers. The equal-index Pépin read is sharper: gcd(F_n,L_M) is either 1 or F_n. A prime l dividing that gcd must have order 2^M=F_n−1, so l≥F_n, forcing F_n=l. Conversely for a prime F_n with n>=1 Pépin gives the full gcd. This is an exact dichotomy; a partial hit at the crucial landing is impossible. At earlier m a genuine composite may in principle have a proper landing factor; no exclusion of all such factors is claimed.

## Hereditary strong base-three pseudoprime law
For any N>1 dividing L_m, all prime factors l have ord_l3=2^m and hence l≡1 mod2^m. Thus N−1=2^s d, d odd, s>=m. Because the same −1 relation holds modulo N itself, 3^(2^(m−1)d)≡−1 modN. Every divisor N passes the strong base-3 probable-prime test (the displayed exponent is one of its allowed squaring stages). In particular every *composite* divisor is a strong base-3 pseudoprime. This does not say these divisors pass a test in every base. It proves the full hereditary obstruction for this entire landing family, beyond the archived scalar Euler observation.

There is also an exact two-lane congruence. For l|L_m, m>=2, l≡1 mod4 and
(3/l)=−1 iff v₂(l−1)=m, while (3/l)=+1 iff v₂(l−1)>m.
Quadratic reciprocity gives (3/l)=+1 iff l≡1 mod3 (as l≡1 mod4). Hence for l=1+2^m j:
- even j implies j≡0 mod6;
- odd j implies j≡1 mod6 for m even, and j≡5 mod6 for m odd.
Equivalently the only allowed classes mod6*2^m are 1 and 1+2^m (m even), or 1 and 1+5*2^m (m odd). For each divisor N the parity of the total exponent of primes in the odd-j lane is the Jacobi sign (3/N), and also is precisely the parity of (N−1)/2^m by multiplying the factors mod2^(m+1). If odd, v₂(N−1)=m and the Euler exponent is a −1 hit; if even, the Euler exponent gives +1. Thus every divisor also passes Euler–Jacobi in base3. For the full L_m, LTE gives v₂(L_m−1)=m, so at least one odd-j-lane prime occurs with odd total multiplicity. These are necessary congruence lanes, not a factorization theorem.

## Efficient exhaustive finite screen
Let F_n=2^M+1, mask=2^M−1. For x in [0,F_n−1], square via y=x² and replace it modulo F_n by
x'=(y & mask)−(y >> M); if negative add F_n.
This is just 2^M≡−1; for x≤2^M the resulting value lies in [−(2^M),2^M−1], so at most one addition suffices. Start x=3 mod F_n and perform M squarings; final gcd(F_n,x−1) equals D_M. The literal folding run through n=15 yields:
```json
[
  {
    "n": 1,
    "bits": 3,
    "g": "5"
  },
  {
    "n": 2,
    "bits": 5,
    "g": "17"
  },
  {
    "n": 3,
    "bits": 9,
    "g": "257"
  },
  {
    "n": 4,
    "bits": 17,
    "g": "65537"
  },
  {
    "n": 5,
    "bits": 33,
    "g": "1"
  },
  {
    "n": 6,
    "bits": 65,
    "g": "1"
  },
  {
    "n": 7,
    "bits": 129,
    "g": "1"
  },
  {
    "n": 8,
    "bits": 257,
    "g": "1"
  },
  {
    "n": 9,
    "bits": 513,
    "g": "1"
  },
  {
    "n": 10,
    "bits": 1025,
    "g": "1"
  },
  {
    "n": 11,
    "bits": 2049,
    "g": "1"
  },
  {
    "n": 12,
    "bits": 4097,
    "g": "1"
  },
  {
    "n": 13,
    "bits": 8193,
    "g": "1"
  },
  {
    "n": 14,
    "bits": 16385,
    "g": "1"
  },
  {
    "n": 15,
    "bits": 32769,
    "g": "1"
  }
]
```
Independent ordinary modular squaring and individual gcd at every landing through n=12, total8190 stages, gave exactly:
```json
{
  "out": [
    {
      "n": 1,
      "found": [
        {
          "m": 2,
          "g": "5"
        }
      ]
    },
    {
      "n": 2,
      "found": [
        {
          "m": 4,
          "g": "17"
        }
      ]
    },
    {
      "n": 3,
      "found": [
        {
          "m": 8,
          "g": "257"
        }
      ]
    },
    {
      "n": 4,
      "found": [
        {
          "m": 16,
          "g": "65537"
        }
      ]
    },
    {
      "n": 5,
      "found": []
    },
    {
      "n": 6,
      "found": []
    },
    {
      "n": 7,
      "found": []
    },
    {
      "n": 8,
      "found": []
    },
    {
      "n": 9,
      "found": []
    },
    {
      "n": 10,
      "found": []
    },
    {
      "n": 11,
      "found": []
    },
    {
      "n": 12,
      "found": []
    }
  ],
  "total": 8190
}
```
Consequently F_5,...,F_15 are coprime to EVERY L_m, m>=2, including arbitrarily large m (the order bound makes this finite screen exhaustive for those particular Fermat indices). This is stronger than their own Pépin failure. It does not prove that F_n for all n>=5 has the property or settle infinitely many Fermat primality cases. F_0=3 is deliberately excluded: its base-3 multiplicative order is undefined and Pépin convention for F_0 differs.

## Connections
- [THM-4793's affine-cycle and Fermat line](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4793-the-fermat-line-under-collatz-valuation-two-descent-exact-merge-of-consecutive-lines-and-pepin-as-an-affine-cycle-type.md) is the inherited landing mechanism; this sieve keeps every prime-power hit rather than just the final exponent.
- [S54 reciprocal finite-field trace polarity](https://github.com/eliottcassidy2000/each-problem/commit/77c3e93e2687afe8e7496fe21a92091809cf5451): the arithmetic split type determines a local conjugation phase, here exactly the odd quotient lane.
- [S59 relative Frobenius and base twist](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/incoming-power-bridge/BRIDGE.md): an actual squaring clock retains the modulus and exponent, not just the matching scalar identity.
- [Peer all odd residues mod42](https://github.com/eliottcassidy2000/each-problem/commit/da808d9f10bccdacf9ba162bacdf3efa356309dc): full CRT occupancy alone cannot certify an exact target; our gcd is a physical divisor-support record, and the two abstract residue lanes still do not guarantee a prime factor.

No uniform Fermat composite proof, prime-gap estimate, or Collatz convergence follows.
