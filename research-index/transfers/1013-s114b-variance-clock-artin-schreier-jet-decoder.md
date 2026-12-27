# Pass 1013 — the whole mod-p Taylor jet of the variance clock from its two first-digit charts

Source [Opus March 21 S114b](https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce), index749/raw750. The commit changes only session metadata; its title records the same 19→13→131 variance-ratio conjecture as S114. We do not repeat that pass or treat the metadata as a theorem. [Pass1012](https://github.com/eliottcassidy2000/each-problem/commit/aae54b7a03ef2fff52a59806f79b6a82ec713878) disproved the predicted 131 denominator and gave local prime-power lifting. This transfer answers the follow-up algebraic first-phase question with an exact rational identity in the Artin–Schreier coordinate. It recovers **every fixed Taylor jet modulo p**, not merely a first derivative from a numerical phase scan.

## 1. First-digit parity polynomials

Use the prior normalized Q_n=4^(n−1)Var(H_n)/n!, its parity interpolation A_ε(m), n=2m+ε. For an odd prime p and ε=0,1 define the actual degree-<p polynomial over F_p
  F_ε(X)= Σ_(1≤j<p, j≡ε mod2) Σ_(1≤c≤j)
               [j!/(c−1)!] 2^c binom(j,c) (X−s−1)_(c−1),
where s=(j−ε)/2 and (X)_a is the falling factorial polynomial. This is the finite polynomial representing A_ε mod p as a function on F_p. For n≥p, Q_n=F_ε(m) mod p. All coefficients are given by ordinary factorials reduced in the field; no division by p occurs.

deg F_0=p−2 and deg F_1=p−3, each with leading coefficient −1. The last permitted j is p−1 (even) or p−2 (odd), and the c=j summand is the unique highest degree. Its lead is j 2^j≡−1 by Fermat's little theorem. (The odd chart is constant when p=3.)

Although F records every value mod p, simply differentiating it gives the WRONG derivative for p-adic lifting. This is the distinction between a polynomial function on F_p and its jets. We calculate the missing part exactly.

## 2. All factorial blocks reduce to powers of one Artin–Schreier coordinate

Let E(X)=X^p−X, h=(p−1)/2, and
   G_ε(X)=F_(1−ε)(X−h−1+ε).
This opposite-parity chart corresponds to shifting physical n by −p, even though the interpolated m shifts only by approximately −p/2.

For every integer ℓ≥0 group the summands of A_ε by j in [ℓp,(ℓ+1)p). Their polynomial reduction modulo p is exactly
   2^ℓ E(X)^ℓ F_δ(X−(ℓp+δ−ε)/2),
   δ≡ε−ℓ mod2, δ∈{0,1}.
Proof: write j=ℓp+d, 0≤d<p. In the summand with c≤j, the ratio j!/(c−1)! is a consecutive-integer product c...j. Its reduction is zero unless c−1 lies in the same p-block as j (otherwise a multiple of p appears). So only c=ℓp+u, 1≤u≤d, survives. Mod p this product is d!/(u−1)!, and Lucas gives binom(ℓp+d,ℓp+u)≡binom(d,u). Also 2^c≡2^ℓ·2^u. The falling factorial of length c−1 includes ℓ full consecutive blocks of p factors, each product X^p−X in F_p[X], and the final u−1 factors have exactly the initial offset shifted by (ℓp+δ−ε)/2. Hence the surviving product is precisely the displayed expression. Summing over d of the required parity produces the corresponding F_δ; d=0 contributes nothing. This proof works even when ℓ≥p, since the p-block product argument and the high-digit Lucas factor binom(ℓ,ℓ)=1 continue to hold.

For even ℓ the shifted argument equals X in F_p, and for odd ℓ it equals X−h−1+ε. Thus the sum of all block reductions closes formally as
    A_ε(X) (mod p, with its jets) = [F_ε(X)+2E(X)G_ε(X)]/[1−4 E(X)^2].
The correct ring for the statement is the E-adic completion of F_p[X] (each term contains E^ℓ). Equivalently at EACH field center x put X=x+w and expand
    J_ε,x(w) = [F_ε(x+w)+2(w^p−w)G_ε(x+w)]/[1−4(w^p−w)^2] in F_p[[w]].
This is the reduction of the actual local p-adic Taylor series of A_ε at any lift of x. It is not simply a congruence between ordinary values (there E=0 and the correction vanishes completely).

To justify existence of the genuine local Taylor jets, each original summand is an integer-coefficient polynomial. At any m_0∈Z_p the coefficient of w^r in binom(m_0−s−1+w,c−1) has valuation at least −r floor(log_p j). Indeed Vandermonde splits it into integral binomials at m_0−s−1 times binom(w,t); for t≥1 the latter equals (−1)^(t−1)(w/t)∏_{i=1}^{t−1}(1−w/i), proving the bound on every coefficient. Multiplication by j! gives valuation→∞ as j grows for fixed r. Thus each coefficient converges p-adically; it is integral because every finite truncation is an integer-coefficient polynomial. The resulting series converges uniformly on w∈pZ_p (tails bounded by p^-r uniformly across truncated polynomials). It equals A_ε there by taking the two limits. Its reduction at each fixed r agrees with the formal block sum because blocks ℓ>r are divisible by (w^p−w)^ℓ. In particular the rational expression certifies every local jet, with no assumed global p-adic analyticity outside the disks.

## 3. The corrected first derivative and the next Taylor terms

The Hensel derivative at m mod p is
  D_ε(m)=F'_ε(m)−2 G_ε(m).
The subtracted term comes from the first factorial block which vanished at EVERY point of the field at the previous precision. It has a nonzero derivative because E'=−1. In physical index notation the correction is twice the opposite parity value Q_(n−p) in the stable mod-p chart, not Q_(n−1).

For each Hasse coefficient of order r<p, w^p disappears and the rational formula gives the finite explicit combination
  [w^r] A_ε(m+w) mod p
   = Σ_{i=0..floor(r/2)} 4^i F_ε^[r−2i](m)
       −2Σ_{i=0..floor((r−1)/2)} 4^i G_ε^[r−1−2i](m),
where f^[s] means the coefficient in f(m+w), not division by s! in a field of insufficient characteristic. At every r≥p retain w^p−w in the same rational formula. For example the second coefficient at odd p is F_ε^[2]−2G_ε'+4F_ε. This supplies mod-p jet data at singular phases, although the p-adic value at second precision still matters for deciding whether a singular phase is dead.

There is also a practical first-digit-only formula for the derivative: for f of degree<p, Lagrange's delta basis gives f(X)=Σ_{t∈F_p} f(t)[1−(X−t)^(p−1)]. Differentiating and evaluating yields f'(m)=Σ_{t≠m} f(t)/(m−t). Combined with the −2G term, this reproduced all 353 root-phase derivatives in the prime≤1000 chart from pass1012, independently of its second-digit recurrence scan. In all five singular dead phases the ordinary chart derivative itself is NONZERO and is exactly canceled by the opposite-parity term:
```json
[
  {
    "p": 5,
    "r": 7,
    "fd": 1,
    "alt": 3,
    "D": 0
  },
  {
    "p": 13,
    "r": 14,
    "fd": 6,
    "alt": 3,
    "D": 0
  },
  {
    "p": 89,
    "r": 41,
    "fd": 74,
    "alt": 37,
    "D": 0
  },
  {
    "p": 97,
    "r": 81,
    "fd": 59,
    "alt": 78,
    "D": 0
  },
  {
    "p": 577,
    "r": 563,
    "fd": 511,
    "alt": 544,
    "D": 0
  }
]
```
So naively differentiating F_ε would have predicted simple lifts for every one of these failures. This is a stronger diagnosis than merely observing a failed root search.

The full Taylor identity was checked directly by expanding all integer-poly expressions mod p through order six across 156 centers and parity choices from p=3,5,7,13,19,31, including orders at and above p for the small primes (1,092 coefficients, exact). The truncation retained p·(6+1) factorial indices sufficient for the jet:
```json
[
  {
    "p": 3,
    "K": 6,
    "count": 6
  },
  {
    "p": 5,
    "K": 6,
    "count": 10
  },
  {
    "p": 7,
    "K": 6,
    "count": 14
  },
  {
    "p": 13,
    "K": 6,
    "count": 26
  },
  {
    "p": 19,
    "K": 6,
    "count": 38
  },
  {
    "p": 31,
    "K": 6,
    "count": 62
  }
]
```

## 4. The eventual period is minimal, independently of any root count

This independently confirms [Parmenides's minimal-period result](https://github.com/eliottcassidy2000/each-problem/commit/d4b2d38638fbe0a66da4c52fcfbd0e77f1b7474d). From pass1012 we have eventual period dividing 2p^a. At first precision p, shift by p swaps parities and merely translates X. The two degree-<p polynomials have different degree, so they cannot agree as functions after a translation. A shift by2 would force the nonconstant even polynomial to be constant on F_p. Hence minimal eventual period at precision1 is 2p. (An eventual period common to another eventual period yields their gcd as an eventual period, by taking sufficiently late indices.)

For a≥2 rule out dropping one p factor. The leading mod-p derivative of D_0 is 4X^(p−3): derivative of F_0 leads 2X^(p−3), and subtracting twice G_0 contributes another 2X^(p−3). D_1 leads 2X^(p−2). Both are nonzero polynomial functions on F_p (including p3 where D0 is the constant1). At some center the derivative is a unit. The local Taylor rule then makes a shift m→m+p^(a−1) change A by exact valuation a−1, so 2p^(a−1) cannot be an eventual period at precision a. Choose arbitrarily large representatives to be beyond every factorial threshold. The period cannot lose the factor2 because it already must be a multiple of 2p mod p. Thus the minimal eventual period is 2p^a for every odd p,a, even for the primes with no zero phase.

## 5. Root phases as a finite polynomial gcd rather than a recurrence scan

For each parity the set of first-phase roots is exactly the set of roots of gcd(F_ε(X),X^p−X); since the second polynomial is squarefree completely split, its degree counts all phases of that parity. Singular phases are the common roots of this gcd and D_ε; simple-count = degree difference. This is a finite-field polynomial algorithm using only factorial coefficients and derivatives. It does not give a closed count formula in p, but it explains which two different algebraic tests actually govern the phase root bank.

For 131 both first-digit polynomials are coprime to X^131−X. The Euclidean chain gives final nonzero constant45 and117 for even and odd respectively (before making the gcd monic). This provides a no-root certificate entirely in the first-digit chart, independent of the 262-value recurrence product of pass1012. Selected first digit gcds and the full two Euclidean leading-coefficient chains for p131:
```json
[
  {
    "p": 5,
    "e": 0,
    "degree": 3,
    "lead": 4,
    "gcd": [
      1
    ]
  },
  {
    "p": 5,
    "e": 1,
    "degree": 2,
    "lead": 4,
    "gcd": [
      2,
      3,
      1
    ]
  },
  {
    "p": 7,
    "e": 0,
    "degree": 5,
    "lead": 6,
    "gcd": [
      2,
      1
    ]
  },
  {
    "p": 7,
    "e": 1,
    "degree": 4,
    "lead": 6,
    "gcd": [
      3,
      4,
      1
    ]
  },
  {
    "p": 13,
    "e": 0,
    "degree": 11,
    "lead": 12,
    "gcd": [
      3,
      0,
      1
    ]
  },
  {
    "p": 13,
    "e": 1,
    "degree": 10,
    "lead": 12,
    "gcd": [
      3,
      9,
      1
    ]
  },
  {
    "p": 19,
    "e": 0,
    "degree": 17,
    "lead": 18,
    "gcd": [
      17,
      15,
      1
    ]
  },
  {
    "p": 19,
    "e": 1,
    "degree": 16,
    "lead": 18,
    "gcd": [
      10,
      7,
      1
    ]
  },
  {
    "p": 31,
    "e": 0,
    "degree": 29,
    "lead": 30,
    "gcd": [
      25,
      5,
      1
    ]
  },
  {
    "p": 31,
    "e": 1,
    "degree": 28,
    "lead": 30,
    "gcd": [
      16,
      14,
      1
    ]
  },
  {
    "p": 89,
    "e": 0,
    "degree": 87,
    "lead": 88,
    "gcd": [
      1
    ]
  },
  {
    "p": 89,
    "e": 1,
    "degree": 86,
    "lead": 88,
    "gcd": [
      3,
      11,
      1
    ]
  },
  {
    "p": 97,
    "e": 0,
    "degree": 95,
    "lead": 96,
    "gcd": [
      1
    ]
  },
  {
    "p": 97,
    "e": 1,
    "degree": 94,
    "lead": 96,
    "gcd": [
      52,
      82,
      28,
      1
    ]
  }
]
```
```json
[
  {
    "p": 131,
    "e": 0,
    "degree": 129,
    "lead": 130,
    "gcd": [
      1
    ],
    "chain": [
      [
        129,
        130
      ],
      [
        128,
        3
      ],
      [
        127,
        101
      ],
      [
        126,
        83
      ],
      [
        125,
        128
      ],
      [
        124,
        15
      ],
      [
        123,
        103
      ],
      [
        121,
        42
      ],
      [
        120,
        118
      ],
      [
        119,
        17
      ],
      [
        118,
        108
      ],
      [
        117,
        118
      ],
      [
        116,
        72
      ],
      [
        115,
        23
      ],
      [
        114,
        77
      ],
      [
        113,
        112
      ],
      [
        112,
        120
      ],
      [
        111,
        49
      ],
      [
        110,
        51
      ],
      [
        109,
        32
      ],
      [
        108,
        100
      ],
      [
        107,
        79
      ],
      [
        106,
        44
      ],
      [
        105,
        42
      ],
      [
        104,
        13
      ],
      [
        103,
        67
      ],
      [
        102,
        58
      ],
      [
        101,
        130
      ],
      [
        100,
        62
      ],
      [
        99,
        22
      ],
      [
        98,
        121
      ],
      [
        97,
        116
      ],
      [
        96,
        47
      ],
      [
        95,
        58
      ],
      [
        94,
        13
      ],
      [
        93,
        123
      ],
      [
        92,
        121
      ],
      [
        91,
        10
      ],
      [
        90,
        128
      ],
      [
        89,
        26
      ],
      [
        88,
        117
      ],
      [
        87,
        47
      ],
      [
        86,
        64
      ],
      [
        85,
        42
      ],
      [
        84,
        92
      ],
      [
        83,
        50
      ],
      [
        82,
        53
      ],
      [
        81,
        22
      ],
      [
        80,
        114
      ],
      [
        79,
        70
      ],
      [
        78,
        45
      ],
      [
        77,
        41
      ],
      [
        76,
        94
      ],
      [
        75,
        86
      ],
      [
        74,
        120
      ],
      [
        73,
        8
      ],
      [
        72,
        89
      ],
      [
        71,
        52
      ],
      [
        70,
        1
      ],
      [
        69,
        80
      ],
      [
        68,
        77
      ],
      [
        67,
        24
      ],
      [
        66,
        27
      ],
      [
        65,
        114
      ],
      [
        64,
        65
      ],
      [
        63,
        117
      ],
      [
        61,
        105
      ],
      [
        60,
        69
      ],
      [
        59,
        110
      ],
      [
        58,
        92
      ],
      [
        57,
        32
      ],
      [
        56,
        100
      ],
      [
        55,
        62
      ],
      [
        54,
        114
      ],
      [
        53,
        122
      ],
      [
        52,
        110
      ],
      [
        51,
        30
      ],
      [
        50,
        104
      ],
      [
        49,
        64
      ],
      [
        48,
        74
      ],
      [
        47,
        61
      ],
      [
        46,
        56
      ],
      [
        45,
        96
      ],
      [
        44,
        73
      ],
      [
        43,
        52
      ],
      [
        42,
        35
      ],
      [
        41,
        69
      ],
      [
        40,
        130
      ],
      [
        39,
        9
      ],
      [
        38,
        9
      ],
      [
        37,
        128
      ],
      [
        36,
        51
      ],
      [
        35,
        97
      ],
      [
        34,
        36
      ],
      [
        33,
        39
      ],
      [
        32,
        79
      ],
      [
        31,
        39
      ],
      [
        30,
        19
      ],
      [
        29,
        80
      ],
      [
        28,
        19
      ],
      [
        27,
        18
      ],
      [
        26,
        10
      ],
      [
        25,
        100
      ],
      [
        24,
        109
      ],
      [
        23,
        60
      ],
      [
        22,
        64
      ],
      [
        21,
        117
      ],
      [
        20,
        73
      ],
      [
        19,
        92
      ],
      [
        18,
        69
      ],
      [
        17,
        24
      ],
      [
        16,
        23
      ],
      [
        15,
        119
      ],
      [
        14,
        11
      ],
      [
        13,
        12
      ],
      [
        12,
        19
      ],
      [
        11,
        66
      ],
      [
        10,
        85
      ],
      [
        9,
        73
      ],
      [
        8,
        97
      ],
      [
        7,
        99
      ],
      [
        6,
        115
      ],
      [
        5,
        88
      ],
      [
        4,
        106
      ],
      [
        3,
        65
      ],
      [
        2,
        77
      ],
      [
        1,
        71
      ],
      [
        0,
        45
      ]
    ]
  },
  {
    "p": 131,
    "e": 1,
    "degree": 128,
    "lead": 130,
    "gcd": [
      1
    ],
    "chain": [
      [
        128,
        130
      ],
      [
        127,
        32
      ],
      [
        126,
        76
      ],
      [
        125,
        10
      ],
      [
        124,
        39
      ],
      [
        123,
        102
      ],
      [
        122,
        92
      ],
      [
        121,
        124
      ],
      [
        120,
        102
      ],
      [
        119,
        118
      ],
      [
        118,
        100
      ],
      [
        117,
        6
      ],
      [
        116,
        48
      ],
      [
        115,
        69
      ],
      [
        114,
        8
      ],
      [
        113,
        44
      ],
      [
        112,
        125
      ],
      [
        111,
        73
      ],
      [
        110,
        47
      ],
      [
        108,
        7
      ],
      [
        107,
        51
      ],
      [
        106,
        53
      ],
      [
        105,
        101
      ],
      [
        104,
        115
      ],
      [
        103,
        53
      ],
      [
        102,
        13
      ],
      [
        101,
        100
      ],
      [
        100,
        18
      ],
      [
        99,
        128
      ],
      [
        98,
        5
      ],
      [
        97,
        36
      ],
      [
        96,
        70
      ],
      [
        95,
        77
      ],
      [
        94,
        85
      ],
      [
        93,
        57
      ],
      [
        92,
        79
      ],
      [
        91,
        130
      ],
      [
        90,
        27
      ],
      [
        89,
        11
      ],
      [
        88,
        120
      ],
      [
        87,
        60
      ],
      [
        86,
        105
      ],
      [
        85,
        99
      ],
      [
        84,
        124
      ],
      [
        83,
        23
      ],
      [
        82,
        41
      ],
      [
        81,
        125
      ],
      [
        80,
        82
      ],
      [
        79,
        46
      ],
      [
        78,
        45
      ],
      [
        77,
        64
      ],
      [
        76,
        7
      ],
      [
        75,
        100
      ],
      [
        74,
        28
      ],
      [
        73,
        100
      ],
      [
        72,
        73
      ],
      [
        71,
        65
      ],
      [
        70,
        3
      ],
      [
        69,
        60
      ],
      [
        68,
        31
      ],
      [
        67,
        102
      ],
      [
        66,
        89
      ],
      [
        65,
        85
      ],
      [
        64,
        67
      ],
      [
        63,
        52
      ],
      [
        62,
        126
      ],
      [
        61,
        46
      ],
      [
        60,
        75
      ],
      [
        59,
        14
      ],
      [
        58,
        113
      ],
      [
        57,
        28
      ],
      [
        56,
        107
      ],
      [
        55,
        119
      ],
      [
        54,
        83
      ],
      [
        53,
        106
      ],
      [
        52,
        50
      ],
      [
        51,
        70
      ],
      [
        50,
        44
      ],
      [
        49,
        114
      ],
      [
        48,
        61
      ],
      [
        47,
        129
      ],
      [
        46,
        72
      ],
      [
        45,
        124
      ],
      [
        44,
        109
      ],
      [
        43,
        90
      ],
      [
        42,
        26
      ],
      [
        41,
        33
      ],
      [
        40,
        9
      ],
      [
        39,
        32
      ],
      [
        38,
        105
      ],
      [
        37,
        53
      ],
      [
        36,
        3
      ],
      [
        35,
        44
      ],
      [
        34,
        32
      ],
      [
        33,
        10
      ],
      [
        32,
        90
      ],
      [
        31,
        19
      ],
      [
        30,
        75
      ],
      [
        29,
        66
      ],
      [
        28,
        53
      ],
      [
        27,
        40
      ],
      [
        26,
        61
      ],
      [
        25,
        22
      ],
      [
        24,
        94
      ],
      [
        23,
        32
      ],
      [
        22,
        122
      ],
      [
        21,
        130
      ],
      [
        20,
        6
      ],
      [
        19,
        84
      ],
      [
        18,
        7
      ],
      [
        17,
        120
      ],
      [
        16,
        41
      ],
      [
        15,
        116
      ],
      [
        14,
        61
      ],
      [
        13,
        128
      ],
      [
        12,
        100
      ],
      [
        11,
        85
      ],
      [
        10,
        93
      ],
      [
        9,
        130
      ],
      [
        8,
        57
      ],
      [
        7,
        66
      ],
      [
        6,
        19
      ],
      [
        5,
        82
      ],
      [
        4,
        50
      ],
      [
        3,
        106
      ],
      [
        2,
        125
      ],
      [
        1,
        24
      ],
      [
        0,
        117
      ]
    ]
  }
]
```

The following pseudocode reproduces the polynomials with no recurrence scan (all arithmetic mod p):
```
F = 0
for j in [1,p) of parity eps:
    s=(j-eps)//2; P=1
    for c in 1..j:
        F += factorial(j) * invfactorial(c-1) * 2^c * binomial(j,c) * P
        P *= (X-s-c)
return gcd(X^p-X, F)
```
The next derivative test uses the shifted opposite chart G. Root counts vary; exact minimal period does NOT ensure a root. At p=131 the degree remains maximal in both charts despite the empty root sets. The arithmetic explanation needed for a general distribution theorem would require information on these factorial polynomials beyond their degrees and their Artin–Schreier jet identity.

## Archive connections

- [Rank-one Artin–Schreier transport](https://github.com/eliottcassidy2000/math/blob/c95a7910141c0af397dfdc16ce2132add534d765/05-knowledge/results/absolute_habiro_dyadic_rank_one_artin_schreier_transport_20261210.md) distinguishes pointwise reduction from transport along a quotient. Here X^p−X is the exact hidden jet coordinate, not a proposed absolute shtuka construction.
- [Frobenius-window Hermite jet collision Smith](https://github.com/eliottcassidy2000/math/blob/c95a7910141c0af397dfdc16ce2132add534d765/research/frobenius-window-hermite-jet-collision-smith.md) keeps precisely the difference between value and derivative data. The derivative correction in our first five singular phases is literal, not a Hensel slogan.
- [Paley registered Frobenius seam rank](https://github.com/eliottcassidy2000/math/blob/c95a7910141c0af397dfdc16ce2132add534d765/research/lagrange_paley_frobenius_registered_seam_rank_20261212.md) uses translations and finite-field derivative polynomials. Our all-jet rational sum tracks how the opposite parity glues under a shift by p.

The peer's minimal eventual period proof is credited above, and the [local exponential isometry](https://app.slack.com/archives/C0CR5PHT4LR/p1798371835891549) illustrates a separate source of singular phases. Searches in abstract-structures, numerology, translations and each-problem supported the comparison but did not establish a general distribution of the p-gcd degrees. This is the substantive extension of the metadata-only archived S114b: all fixed local Taylor derivatives are expressible via its two literal first-phase charts. It does not infer infinitely many surprise numerator primes or solve a prime conjecture.
