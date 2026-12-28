# Skew commutant maximum: all orders and the finite flatness counterexample

Transfer 911, [KPS S13](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b). The archival conjecture on the largest commutant of a signed tournament matrix has a complete universal bound with an exact equality characterization. Its separate Hamilton flatness conjecture fails at a concrete small prime order.

Let S be the skew sign matrix of a tournament, S_ij=±1 for i≠j. Every even principal skew submatrix is nonsingular: its Pfaffian is the signed sum of an odd number (2r−1)!! of terms ±1, hence an odd nonzero integer. Thus S has full rank at even order and nullity one at odd order. Write n=2m+ε, ε∈{0,1}; the positive singular magnitudes λ_a have multiplicities m_a per conjugate eigenvalue, Σ m_a=m.

**Theorem.** Over R the commutant dimension is ε+2Σ m_a²≤ε+2m². Equality at odd order holds precisely for switches of doubly regular tournaments; at even order it holds precisely for skew conference matrices. The bound is attained whenever that specific class exists, e.g. odd Paley prime orders p≡3 mod4. It does not assert existence at every order.

Proof: complex diagonalizability of real skew matrices, and real dimension equals complex dimension of the complexified linear solution space. Each eigenspace block contributes its squared dimension. Equality in Σ m_a²≤m² forces just one nonzero magnitude. Since tr S²=−n(n−1), for odd n the magnitude squared is n; for even n it is n−1. At even order this is exactly S²=−(n−1)I. At odd order let z be a real unit null vector. Then S²=−nI+nzz^T. Its diagonal is −(n−1), forcing z_i=±1/√n. Diagonal switch D makes z the all-ones vector divided by √n; (DSD)²=−nI+J and its row sums vanish. Writing S=2A−J+I and using regularity, off-diagonal common-out counts equal (n−3)/4, which characterizes double regularity. Conversely a switch of a DRT has exactly this magnitude spectrum. The equality class at odd n is therefore larger than just a named Paley board. If equality cannot occur and m≥2, the next general integer bound is ε+2((m−1)²+1), with a gap 4(m−1). This follows by maximizing the sum of squares over partitions with at least two parts.

## The separate Hamilton maximum claim is false

The archived conjecture states that minimum tr(S⁴) on regular boards gives maximum Hamilton count. That minimum is attained by every DRT by Cauchy–Schwarz on the m positive squared magnitudes; its value at odd n is n²(n−1). But at p=19 the ordinary cyclic interval tournament has a strictly *larger* H than the Paley DRT:
```
[
  {
    "n": 3,
    "type": "Paley",
    "H": 3,
    "tr4": 18,
    "a": [
      2,
      4,
      1
    ]
  },
  {
    "n": 3,
    "type": "interval",
    "H": 3,
    "tr4": 18,
    "a": [
      2,
      4,
      1
    ]
  },
  {
    "n": 7,
    "type": "Paley",
    "H": 189,
    "tr4": 294,
    "a": [
      22,
      44,
      88,
      49,
      98,
      69,
      11
    ]
  },
  {
    "n": 7,
    "type": "interval",
    "H": 175,
    "tr4": 742,
    "a": [
      14,
      28,
      56,
      112,
      97,
      67,
      7
    ]
  },
  {
    "n": 11,
    "type": "Paley",
    "H": 95095,
    "tr4": 1210,
    "a": [
      570,
      1140,
      233,
      466,
      932,
      1864,
      1681,
      1315,
      583,
      1166,
      285
    ]
  },
  {
    "n": 11,
    "type": "interval",
    "H": 93027,
    "tr4": 4730,
    "a": [
      62,
      124,
      248,
      496,
      992,
      1984,
      1921,
      1795,
      1543,
      1039,
      31
    ]
  },
  {
    "n": 19,
    "type": "Paley",
    "H": 1172695746915,
    "tr4": 6498,
    "a": [
      199410,
      398820,
      273353,
      22419,
      44838,
      89676,
      179352,
      358704,
      193121,
      386242,
      248197,
      496394,
      468501,
      412715,
      301143,
      77999,
      155998,
      311996,
      99705
    ]
  },
  {
    "n": 19,
    "type": "interval",
    "H": 1184212824763,
    "tr4": 42978,
    "a": [
      1022,
      2044,
      4088,
      8176,
      16352,
      32704,
      65408,
      130816,
      261632,
      523264,
      522241,
      520195,
      516103,
      507919,
      491551,
      458815,
      393343,
      262399,
      511
    ]
  }
]
```
The 19-Paley board has H=1172695746915 and tr(S⁴)=6498; the cyclic interval has H=1184212824763 and tr(S⁴)=42978. Both are regular. The counts were checked by integer-exact subset recurrence (the arithmetic values all remain below 2^53):
D(U,i)=Σ_(j∈U\{i}, j→i) D(U\{i},j), D({i},i)=1.
The full count is Σ_i D(V,i). The fourth trace is the sum of the squares of the entries of S². Paley steps are nonzero squares mod p; interval steps are 1,...,(p−1)/2. The smaller prime orders 3,7,11 are shown for comparison, not a claim to global minimality of order 19 among all possible regular non-Paley boards.

This explicit finite separation is consistent with the independent large-order extremal contrast already reported from Divoux–Wang. It means the perfectly flat skew spectrum maximizes commutant dimension but does not maximize the actual Hamilton path count. Equal-spectrum named theta witnesses are another independent warning: even the whole spectrum can miss the finite Hamilton statistic.

The [S13 source](https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b) motivates the distinction. The older [degree-six theta witness](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) retains shared endpoints; [uniform determinant normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) separates the quasirandom e ratio from the cyclic interval extremal ratio. No conclusion about model attention quality, or unrestricted Chan–Pak, follows from commutant size.
