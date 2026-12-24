# S313 extension: a genuine full ternary address bank in Hamilton counts

The archived [independent physical switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/ADDITIVE_PORTS.md) gives a binary sparse 19-adic clock. Its obstacle at 3 was that h divisible by 3 forces q divisible by 3. Instead of demanding q a unit, use unequal valuations and three cut choices.

## The six-vertex local core

Outgoing bit masks in label order: (16,1,3,7,14,31). Hamilton count h=9 and total ordered two-slot count q=168. In the notation of S313 the following three apex out-neighbor masks have common s=0 and s*=25:
```
mask       e     e*     b
18         4     91     21
 5         6     97     21
 8         8     139    25
```
A direct subset path recursion gives these integers. With S[A,i] counting paths beginning at i and E[A,i] counting paths ending at i, both recur on A-i; H[A]=sum_i S[A,i], H[empty]=1. Sum q=sum_A H[A]H[A^c], s*=sum_A sum_{i in U}S[A,i]H[A^c], e* similarly, b=sum_A sum_{i in U}S[A,i]sum_{j not in U}E[A^c,j]. No isomorphism quotient or sampling is involved.

As an auxiliary finite result, enumerating every labeled tournament on 2..6 vertices and all its apex cuts, grouping by (s,s*) and counting distinct triples (e,e*,b), gives maximum d per h at size 6:
{"1":1,"3":1,"5":1,"9":3,"11":1,"13":2,"15":2,"17":1,"19":2,"23":1,"25":1,"27":1,"29":4,"31":2,"33":2,"37":2,"41":1,"43":2,"45":3}.
At size 5: {"1":1,"3":1,"5":1,"9":2,"11":1,"13":1,"15":2}.
Every tested core satisfies d<=sqrt(h), sharp at h=9,d=3 in the new six-vertex core. The inequality is an exact finite census, not an all-order theorem.

## Repeated physical bank

Take n>=2 copies in an ordinal chain with one shared apex. At site i choose any of the three cuts, independently. The S313 one-sided response formula applies: s and s* are constant, so H is a constant plus the sum of individual contributions. Since s=0, in the all-baseline bank and any other choice,
```
H = sum_i b_i 9^(n-1) + e_n 9^(n-1)
    + 25 sum_{j<i} e_i* 168^(i-j-1) 9^(n-i+j-1).
```
The final e term is the empty-right case; the empty-left and adjacent-gap cases vanish. This is literal actual tournament H.

Fix site 1 at mask 18. Let w_i(d) be the difference caused by changing site i from 18 to d=5 or 8. The change in e* is respectively 6 and 48, each has 3-adic valuation 1, and their difference 42 also has valuation 1. For i>=2 the unique lowest valuation summand in the difference is j=1, because v3(168)=1 and v3(9)=2. Its valuation is
```
1 + (i-2) + 2(n-i) = 2n-i-1.
```
The terminal e and the b difference have valuation >=2n-2. Thus each pairwise difference between the THREE options at site i has exactly valuation 2n-i-1. Their digits, after dividing by this power of 3, are all three residues mod 3, up to an invertible scalar.

Let H0 be the all-mask-18 value. Over all choices of sites 2..n, the map
```
(H-H0)/3^(n-1) mod 3^(n-1)
```
is a bijection onto all 3^(n-1) residues. Decode from site n backward, subtract the chosen contribution, then divide by 3. The latest differing site controls the exact valuation of the difference. This is a full ternary clock on physical Hamilton path counts, not a subset of a larger p-ary alphabet. Exact H still needs the final integer remainder zero.

Every H in this bank has v3(H)=n-2: the unique leading valuation term is 25 e_n* 168^(n-2) and all e* are units modulo 3. Hence this construction targets a specific valuation stratum; it does NOT solve Chan–Pak. The growth is Theta(168^n) uniformly, and only 3^(n-1) choices per length, so the family is sparse, at most O(X^(log_168 3)) outputs through X. The 3-adic guard and exact physical integer density are separate.

Exact BigInt replay of every digit word for n=2..9:
[
  {
    "n": 2,
    "base": "2689",
    "min": "2689",
    "max": "3961",
    "residues": 3
  },
  {
    "n": 3,
    "base": "428577",
    "min": "428577",
    "max": "652749",
    "residues": 9
  },
  {
    "n": 4,
    "base": "71706177",
    "min": "71706177",
    "max": "109507041",
    "residues": 27
  },
  {
    "n": 5,
    "base": "12043209249",
    "min": "12043209249",
    "max": "18395425269",
    "residues": 81
  },
  {
    "n": 6,
    "base": "2023221316545",
    "min": "2023221316545",
    "max": "3090412346121",
    "residues": 243
  },
  {
    "n": 7,
    "base": "339900777815841",
    "min": "339900777815841",
    "max": "519189072732189",
    "residues": 729
  },
  {
    "n": 8,
    "base": "57103326477334593",
    "min": "57103326477334593",
    "max": "87223762140542001",
    "residues": 2187
  },
  {
    "n": 9,
    "base": "9593358805341592353",
    "min": "9593358805341592353",
    "max": "14653592018513379909",
    "residues": 6561
  }
]

## Cross-connections

- [S114 variance prime echoes](https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17): here the meaningful prime is the difference of valuations of h and q, not the prime of a marginal moment.
- [S15 OCF/determinant twins](https://github.com/eliottcassidy2000/math/commit/6600060f4c1ce38841f24987149f605eb9fcabf1): the new equal incoming responses leave outgoing responses distinguishable; which coordinates are kept is decisive.
- [S297 covering branch split](https://github.com/eliottcassidy2000/math/commit/776fef48bf437311d35d6dd4a573f27907a2fbaa): a complete residue decoder does not establish a complete physical target interval, just as branch assembly requires a separate exact coverage statement.
- Euler [marked matching versus full tensor rank](https://github.com/eliottcassidy2000/each-problem/commit/a66d8829177f894cff39fc4b66e9ee04a8b7ea0b): the incoming ports alone cannot read a selected cut; the full joint register realizes three independent exact digit values.
