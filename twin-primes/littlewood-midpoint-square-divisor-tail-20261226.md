# Prime-pair midpoint square-part law: a reciprocal singular-series tail

Archive pass 833/5413, chronological index 569, [Opus S90cx](https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465). This source joins several geometric analogies. The twin-prime middle is especially amenable to a literal residue model. We prove a conditional distribution and an unconditional uniform upper bound; no prime-pair infinitude is inferred.

## Audit of the source
For a twin pair p,p+2, p+1 divisible by 4 indeed gives μ=0. But p≡1 mod4 does NOT ensure squarefree midpoint; an odd square can divide it (e.g. p=17,19, middle=18). Also μ(2k)=-μ(k) for odd k, not the reverse. The source's own 604 p≡1 mod4 cases include 246 zeros. Its (-1,0,-1) local dip is not equivalent to a twin prime pair: 4695=3·5·313, 4696 is divisible by 4, 4697=7·11·61. Indeed, *conditionally* on Dickson for two linear forms there are infinitely many entirely composite endpoints with this dip: put m=76+4620j, so m−1=15(5+308j) and m+1=77(1+60j); the two displayed forms are primitive and admissible. Mod 2 both are odd; mod 3 at most one root; at any prime≥5 each primitive form excludes at most one residue and neither is identically zero. If both forms are prime >11, the signs are (-1,0,-1). This clarifies why an unmarked Mertens walk is not a prime-adjacency certificate.

The source's Collatz rapidity increments omit log(1+1/(3n))/2 at an odd step. Independent finite parity inputs do not prove ordinary integer convergence. The dyadic solenoid is a compact abelian group (coordinatewise product), and Haar measure is translation-invariant, not the unique invariant measure for doubling: the identity Dirac measure is also invariant. Uniform projection to each circle does not give a prime count with density 1/(k ln2). The ordinary Euler product is valid in Re(s)>1 and cannot be used as cancellation at an internal zero; functional symmetry does not force each zero fixed. Six nonresonant sample ordinates do not rule out later resonances. RH/GRH does not currently give twin-prime asymptotics. These are scope corrections, not geometric no-go theorems.

## General even gaps
Fix h≥1 and let m=p+h where p,p+2h are prime. Write D(m)=max{d:d²|m}, the root of the largest square divisor. Hypothesis: Hardy–Littlewood/Dickson asymptotics for the pair in every fixed residue progression, with its usual singular series. Not just RH. Ignore finitely many pairs with an endpoint dividing 2h.

At each prime q, the allowed residues of m exclude ±h modulo q. If q|h, then v_q(m)=0. Otherwise let ν_q=1 for q=2, and ν_q=2 for odd q. For a≥1,
`Pr(v_q(m)≥a)=1/[(q−ν_q)q^(a−1)]`.
Finite sets of these valuation variables are independent in the limiting law: the prime-pair conjecture on fixed progressions weights each allowed residue modulo a prime power equally (same local factors), and CRT combines distinct primes. This is a statement about limiting pair-conditioned probabilities, not independent prime events.

For q∤h put b_q=q−ν_q and
`c_q=1−1/(q b_q), A_q=(q²−1)/(q b_q−1)`.
For q|h put c_q=1 and exclude q from all square-part support. Then
`Pr(floor(v_q/2)=0)=c_q`,
`Pr(floor(v_q/2)=j)=c_q A_q q^(−2j), j≥1`.
For q=2∤h this is c=1/2,A=3; q=3∤h gives c=2/3,A=4. The probabilities sum to one. Since ∑_q(1−c_q)<∞, the product law for D∞ is almost surely finitely supported. Put C_h=∏_{q∤h} c_q and g_h(d)=∏_{q|d} A_q for gcd(d,h)=1, zero otherwise. Exact limiting law:
`Pr(D=d)=C_h g_h(d)/d²`.
In particular for h=1 the nonzero μ share is
`C_1=(1/3) ∏_{q≥5}(1−1/[q(q−2)]) ≈0.2918087`.
For h=2,4 the mass doubles and the odd part distribution is unchanged, as the 2-adic factor is removed. For h=3 the mass is 3/2 times C_1 (3 is forbidden). No sign balance of μ is inferred; splitting the two signs needs a parity-sensitive prime/μ correlation beyond finite progression counts.

## Justifying the infinite product on actual pairs (unconditional tail bound)
For fixed h and Y≥1, with p≤X, uniformly,
`#{p,p+2h prime : D(p+h)>Y} ≪_h X/(Y log² X)+X^(3/4)`.
Use d=D(m)>Y. For d≤X^(1/4), sieve the two forms d²u−h,d²u+h for u≤(X+h)/d², a range at least √X. The standard dimension-two upper-bound sieve (e.g. the linear-form setting of [Green–Tao, Restriction theory of the Selberg sieve](https://www.numdam.org/item/JTNB_2006__18_1_147_0/)) gives an upper bound
`≪_h X/[d² log² X] ∏_{q|d,q≥3}(1−2/q)^(−1)`
outside finitely many exceptional p. For clarity, the uniformity here uses the literal two-form residue count: if q∤d then at most two roots (one when q|2h); if q|d and q∤h then none. If q|d,h the pair cannot have large prime endpoints. All squarefree modulus remainder counts are O(2^ω(r)), independent of d. Apply the fixed-dimension upper-bound sieve at z=(X/d²)^ε with small absolute ε, so the remainder sum is a power saving, and Mertens estimates bound the sifting product by the displayed local correction times 1/log² X. Alternatively use Selberg's standard two-linear-form bound. Endpoints ≤z can be discarded globally by p≤√X+O_h(1).

Write u(d)=product_{q|d,q≥3} q/(q−2) = ∑_{r|d} ν(r), where ν is supported on squarefree r and ν(q)=2/(q−2) for q≥3 (ν(2)=0). Then ∑ν(r)/r converges. It follows that ∑_{d≤Z}u(d)≪Z and ∑_{d>Y}u(d)/d²≪1/Y by dyadic summation. For d>X^(1/4) up to sqrt(X+h), omit primality and count all multiples of d²: ∑(X/d²+O(1))=O_h(X^(3/4)). This proves the uniform bound (including the small endpoints). Assuming pair asymptotics gives tightness after dividing by ≍_h X/log²X. It also justifies passing from each finite local law to the full D distribution and the squarefree share.

## Exact tail constant
Define C2(h)=product over odd primes q not dividing h of (1−1/(q−1)²). For h=1 this is the ordinary twin-prime constant C2≈0.6601618, without the conventional leading 2.

The limiting distribution satisfies
`Pr(D>Y) ~ 1/[C2(h)Y] × ∏_{q|h}(1−1/q)`.
To prove it, g_h=1*η is multiplicative, with η(q)=A_q−1 for q∤h and η(q)=−1 for q|h, supported on squarefree integers. Since A_q−1=O(1/q) outside the fixed small prime bank, ∑ |η(r)|/r<∞. Dominated convergence in ∑_{r≤Z}η(r)floor(Z/r) gives mean L_h=∏(1+η(q)/q). Partial summation gives ∑_{d>Y}g_h(d)/d²~L_h/Y. On q∤h odd the product c_q·(1+(A_q−1)/q)=(q−1)²/[q(q−2)], the reciprocal local twin-prime factor; at q=2∤h the product is 1. Each prime q|h contributes only 1−1/q. Thus C_h L_h is exactly the displayed coefficient. In particular:
* h=1: 1/C2 ≈1.51478.
* h=2,4: 1/(2 C2), half the twin tail coefficient.
* h=3: (2/3) × (3/4)/C2 = 1/(2 C2), the **same** asymptotic coefficient as h=2,4, although the squarefree masses differ and the forbidden factor is 3 not 2.

This equality is a concrete shared scale for gap 4,6,8, not a numerical coincidence or an equivalence of distributions. The law also gives all positive moments of D of order <1 finite and of order ≥1 divergent; tail first X→∞ then Y→∞. The formula contains no rate of prime-pair asymptotics in growing moduli.

## Exact checks and finite census
Sieved through p≤10^7, testing p+2h even just above the endpoint, factor each midpoint by a smallest-prime-factor table. Local formula replay 724,952 residue cells at q=2,3,5,7,11,13 and all q^e≤50000. Finite product through 10^7: C2=0.6601618197153586, odd q≥5 middle factor=0.875426215806872; these decimals are approximations, not certified error bars (the tails are summable).

Rows store total, μ counts (-1,0,+1), squarefree middles, tail counts D>10,20,50:
```
{
 "1": [
  {
   "x": 100000,
   "tot": 1224,
   "mu": [
    184,
    866,
    174
   ],
   "sfMod4": [
    184,
    246,
    174
   ],
   "tail": [
    155,
    71,
    21
   ],
   "d1": 358,
   "oddpart1": 726
  },
  {
   "x": 1000000,
   "tot": 8169,
   "mu": [
    1218,
    5817,
    1134
   ],
   "sfMod4": [
    1218,
    1694,
    1134
   ],
   "tail": [
    1084,
    563,
    206
   ],
   "d1": 2352,
   "oddpart1": 4751
  },
  {
   "x": 10000000,
   "tot": 58980,
   "mu": [
    8761,
    41742,
    8477
   ],
   "sfMod4": [
    8761,
    12244,
    8477
   ],
   "tail": [
    7901,
    4133,
    1667
   ],
   "d1": 17238,
   "oddpart1": 34463
  }
 ],
 "2": [
  {
   "x": 100000,
   "tot": 1216,
   "mu": [
    350,
    501,
    365
   ],
   "sfMod4": [
    169,
    231,
    189
   ],
   "tail": [
    80,
    38,
    12
   ],
   "d1": 715,
   "oddpart1": 715
  },
  {
   "x": 1000000,
   "tot": 8144,
   "mu": [
    2332,
    3444,
    2368
   ],
   "sfMod4": [
    1159,
    1695,
    1149
   ],
   "tail": [
    582,
    318,
    116
   ],
   "d1": 4700,
   "oddpart1": 4700
  },
  {
   "x": 10000000,
   "tot": 58622,
   "mu": [
    17106,
    24507,
    17009
   ],
   "sfMod4": [
    8618,
    12169,
    8422
   ],
   "tail": [
    4194,
    2312,
    909
   ],
   "d1": 34115,
   "oddpart1": 34115
  }
 ],
 "3": [
  {
   "x": 100000,
   "tot": 2447,
   "mu": [
    536,
    1371,
    540
   ],
   "sfMod4": [
    0,
    1230,
    0
   ],
   "tail": [
    145,
    71,
    26
   ],
   "d1": 1076,
   "oddpart1": 2156
  },
  {
   "x": 1000000,
   "tot": 16386,
   "mu": [
    3553,
    9243,
    3590
   ],
   "sfMod4": [
    0,
    8237,
    0
   ],
   "tail": [
    1056,
    560,
    237
   ],
   "d1": 7143,
   "oddpart1": 14367
  },
  {
   "x": 10000000,
   "tot": 117207,
   "mu": [
    25598,
    65938,
    25671
   ],
   "sfMod4": [
    0,
    58631,
    0
   ],
   "tail": [
    7790,
    4144,
    1765
   ],
   "d1": 51269,
   "oddpart1": 102603
  }
 ],
 "4": [
  {
   "x": 100000,
   "tot": 1260,
   "mu": [
    341,
    544,
    375
   ],
   "sfMod4": [
    156,
    267,
    200
   ],
   "tail": [
    94,
    54,
    20
   ],
   "d1": 716,
   "oddpart1": 716
  },
  {
   "x": 1000000,
   "tot": 8242,
   "mu": [
    2390,
    3422,
    2430
   ],
   "sfMod4": [
    1199,
    1704,
    1230
   ],
   "tail": [
    557,
    314,
    128
   ],
   "d1": 4820,
   "oddpart1": 4820
  },
  {
   "x": 10000000,
   "tot": 58595,
   "mu": [
    17086,
    24369,
    17140
   ],
   "sfMod4": [
    8559,
    12133,
    8649
   ],
   "tail": [
    4152,
    2250,
    855
   ],
   "d1": 34226,
   "oddpart1": 34226
  }
 ]
}
```

Replay pseudocode:
```python
from sympy import factorint, primerange, isprime
for h in (1,2,3,4):
    for limit in (10**5,10**6,10**7):
        count=0; mu=[0,0,0]; tail=[0]*3
        for p in primerange(3,limit+1):
            if not isprime(p+2*h): continue
            f=factorint(p+h); d=1
            for q,e in f.items(): d*=q**(e//2)
            s=0 if d>1 else (-1)**len(f)
            count+=1; mu[s+1]+=1
            for i,y in enumerate((10,20,50)): tail[i]+=d>y
        print(h,limit,count,mu,tail)
```

## Historical lenses and next test
* [Armstrong carry middle-prime band](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/armstrong-carry-middle-prime-band-twin-deficit.md): separate prime-pair correlation from a large-divisor tail.
* [Square-root sign law and prime-ending tournaments](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/square_root_divisor_sign_prime_wheel_tournaments_20261209.md): squarefree visibility differs from sign.
* [Guarded ternary Ferrers decimal metagraph](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md): a ternary zero port and its higher valuation are separate bits.
* [Peer split-prime cuboid analysis](https://github.com/eliottcassidy2000/each-problem/commit/a33f4991b2d05ec6459a63261f2d4966bfb68e7c): count actual local vanishing and validate the limit, not the product alone. Here the tail sieve supplies the necessary tightness.

The next named test is joint D at multiple midpoint offsets in admissible prime constellations, where local correlations no longer tensor across offsets. A separate question is μ sign parity conditional on the same prime pair. No twin-prime, RH, Collatz or Gilbreath proof claimed.
