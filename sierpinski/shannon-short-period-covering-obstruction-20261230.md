# Sierpiński minimum: exact short-period covering obstruction

2026-12-30. The full minimum remains open; [PrimeGrid's project](https://www.primegrid.com/forum_thread.php?id=13913&menu=top) lists five unresolved multipliers 21181, 22699, 24737, 55459, 67607. Selfridge's covering is the known upper bound. A period-sieve avoidance certificate is NOT a prime witness.

## Exact finite theorem
For each L in {36,72,108,144,180}, among all odd 1≤k≤78557 the only k admitting a complete prime-divisibility covering by primes whose order of 2 divides L is 78557. These banks are exhaustive for the specified L: p odd has ord_p(2)|L iff p divides 2^L−1. Thus this is a proof for the five restricted covering problems, not merely a sieve using small primes. The 78557 cover uses p=3,5,7,13,19,37,73 and classes n=0 mod2,1 mod4,1 mod3,11 mod12,15 mod18,27 mod36,3 mod9. Every n is covered, the numbers exceed these primes for n≥1.

The following prime/order lists were obtained by factoring cyclotomic values Φ_d(2) for d|L using exact trial division, and independently checked by factorint and multiplicative orders:
```json
[
  {
    "L": 36,
    "bank": [
      [
        3,
        2
      ],
      [
        5,
        4
      ],
      [
        7,
        3
      ],
      [
        13,
        12
      ],
      [
        19,
        18
      ],
      [
        37,
        36
      ],
      [
        73,
        9
      ],
      [
        109,
        36
      ]
    ],
    "full": [
      78557
    ]
  },
  {
    "L": 72,
    "bank": [
      [
        3,
        2
      ],
      [
        5,
        4
      ],
      [
        7,
        3
      ],
      [
        13,
        12
      ],
      [
        17,
        8
      ],
      [
        19,
        18
      ],
      [
        37,
        36
      ],
      [
        73,
        9
      ],
      [
        109,
        36
      ],
      [
        241,
        24
      ],
      [
        433,
        72
      ],
      [
        38737,
        72
      ]
    ],
    "full": [
      78557
    ]
  },
  {
    "L": 108,
    "bank": [
      [
        3,
        2
      ],
      [
        5,
        4
      ],
      [
        7,
        3
      ],
      [
        13,
        12
      ],
      [
        19,
        18
      ],
      [
        37,
        36
      ],
      [
        73,
        9
      ],
      [
        109,
        36
      ],
      [
        87211,
        54
      ],
      [
        246241,
        108
      ],
      [
        262657,
        27
      ],
      [
        279073,
        108
      ]
    ],
    "full": [
      78557
    ]
  },
  {
    "L": 144,
    "bank": [
      [
        3,
        2
      ],
      [
        5,
        4
      ],
      [
        7,
        3
      ],
      [
        13,
        12
      ],
      [
        17,
        8
      ],
      [
        19,
        18
      ],
      [
        37,
        36
      ],
      [
        73,
        9
      ],
      [
        97,
        48
      ],
      [
        109,
        36
      ],
      [
        241,
        24
      ],
      [
        257,
        16
      ],
      [
        433,
        72
      ],
      [
        577,
        144
      ],
      [
        673,
        48
      ],
      [
        38737,
        72
      ],
      [
        487824887233,
        144
      ]
    ],
    "full": [
      78557
    ]
  },
  {
    "L": 180,
    "bank": [
      [
        3,
        2
      ],
      [
        5,
        4
      ],
      [
        7,
        3
      ],
      [
        11,
        10
      ],
      [
        13,
        12
      ],
      [
        19,
        18
      ],
      [
        31,
        5
      ],
      [
        37,
        36
      ],
      [
        41,
        20
      ],
      [
        61,
        60
      ],
      [
        73,
        9
      ],
      [
        109,
        36
      ],
      [
        151,
        15
      ],
      [
        181,
        180
      ],
      [
        331,
        30
      ],
      [
        631,
        45
      ],
      [
        1321,
        60
      ],
      [
        23311,
        45
      ],
      [
        54001,
        180
      ],
      [
        18837001,
        90
      ],
      [
        29247661,
        180
      ]
    ],
    "full": [
      78557
    ]
  }
]
```
The union bank has 34 distinct primes, common period 2160. Exact reduced surviving masks, for the five remaining multipliers:
```json
[
  {
    "k": 78557,
    "count": 0,
    "min": 1,
    "reps": [],
    "first": []
  },
  {
    "k": 21181,
    "count": 72,
    "min": 120,
    "reps": [
      20,
      44,
      68,
      92
    ],
    "first": [
      20,
      44,
      68,
      92,
      140,
      164,
      188,
      212
    ]
  },
  {
    "k": 22699,
    "count": 24,
    "min": 360,
    "reps": [
      118,
      190,
      262,
      334
    ],
    "first": [
      118,
      190,
      262,
      334,
      478,
      550,
      622,
      694
    ]
  },
  {
    "k": 24737,
    "count": 54,
    "min": 120,
    "reps": [
      7,
      31,
      103
    ],
    "first": [
      7,
      31,
      103,
      127,
      151,
      223,
      247,
      271
    ]
  },
  {
    "k": 55459,
    "count": 84,
    "min": 180,
    "reps": [
      46,
      58,
      94,
      118,
      130,
      154,
      166
    ],
    "first": [
      46,
      58,
      94,
      118,
      130,
      154,
      166,
      226
    ]
  },
  {
    "k": 67607,
    "count": 24,
    "min": 360,
    "reps": [
      27,
      131,
      171,
      251
    ],
    "first": [
      27,
      131,
      171,
      251,
      387,
      491,
      531,
      611
    ]
  }
]
```
Here a reduced mask gives all its residue classes modulo min. In particular the seemingly closest multiplier 22699 has only 10 mod36 left, 46 mod72 left, but four classes mod360 survive the union. The 67607 union also leaves four classes mod360, with different physical phases. One cannot count a surviving cell as a prime.

## Literal finite replay (Python, standard library)
```python
from math import gcd,lcm,isqrt
Ls=[36,72,108,144,180]
def factors(x):
    f=[]
    p=3
    while p*p<=x:
        if x%p==0:
            f.append(p)
            while x%p==0: x//=p
        p+=2
    if x>1: f.append(x)
    return f
C={}
for d in sorted({d for L in Ls for d in range(1,L+1) if L%d==0}):
    z=(1<<d)-1
    for e in C:
        if d%e==0: z//=C[e]
    C[d]=z
def order(p):
    r=2%p; d=1
    while r!=1: r=2*r%p; d+=1
    return d
B={}
for L in Ls:
    P={p for d,z in C.items() if L%d==0 for p in factors(z)}
    assert all((2**L-1)%p==0 for p in P)
    bank={p:order(p) for p in P}
    B.update(bank)
    masks={}
    for p,d in bank.items():
        r=1
        for n in range(d):
            k=(-pow(r,-1,p))%p
            masks.setdefault(p,{})[k]=sum(1<<i for i in range(n,L,d))
            r=2*r%p
    full=[]
    for k in range(1,78558,2):
        m=0
        for p in bank: m|=masks[p].get(k%p,0)
        if m==(1<<L)-1: full.append(k)
    assert full==[78557]
L=lcm(*Ls)
for k,count in zip([21181,22699,24737,55459,67607],[72,24,54,84,24]):
    r=[n for n in range(L) if all((k*pow(2,n,p)+1)%p for p in B)]
    assert len(r)==count
```

## Next lift lemma
Let a surviving r be fixed mod L and enlarge to M multiple of L. Each new prime q with order d|M either removes no lifts, or removes exactly a single residue of j mod d/gcd(d,L) from n=r+Lj. Compatibility is determined by the equality of phases mod gcd(d,L). Thus the local lift is a signed named CRT bank, rather than a new full search. If the sum of reciprocal relative orders of compatible primes is <1, at least one lift survives. If the relative orders are pairwise coprime, the exact survival fraction is the product of (1−1/order), including zero for order 1. This is a finite local certificate only: nothing asserts that an uncovered exponent gives a prime.

## Cross-links
- [Named signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): keep the phase and not just its weighted frequency.
- [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): sum-of-density bounds are only sufficient; individual named compatible classes matter.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): lifting a residue register retains its lost phase.
- [Peer's archived seven-sector moment bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36): distinguish certified live mass from a global extremal conclusion.
- [Filaseta et al.](https://people.math.sc.edu/filaseta/papers/SierpinskiEtCoPapNew.pdf) for the historical cover and original minimum problem. No claim to solve the five prime searches.
