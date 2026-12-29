# S430 — A sharp representation-budget ceiling for the transitive one-apex Chan–Pak grammar

Source: [opus S43](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550) formulated the permanent Hamilton-count gap question, emphasizing odd cycle decompositions. This note proves a limitation of a particularly natural constructive grammar, not a limitation of tournaments generally.

## Theorem
Let c be the number of directed odd cycles of a tournament obtained by adjoining a single apex to a transitive tournament. As X tends to infinity, the number of distinct positive c<X achievable by this construction is at most
`(log 2) X + O(sqrt(X))`, with natural logarithm. Equivalently, at least `(1-log 2)X-O(sqrt(X))` of the first X half-heights c cannot be realized this way, where H=1+2c by the odd-cycle packing formula (all cycles meet the apex). In fact the number of trimmed binary descriptions modulo reverse-complement is exactly `(log 2) X+O(sqrt(X))`. The latter is a statement about descriptions, NOT an asymptotic equality for their image.

### Proof
Write the transitive interior in increasing order, and let b_i=1 mean apex points to vertex i (i=0,...,m-1). Delete leading zero bits and trailing one bits: they belong to singleton SCCs, do not participate in cycles, and do not change H. For c>0 the remaining unique trimmed word has b_0=1,b_{m-1}=0, m>=2. Its board is strongly connected: via the endpoints and apex every interior vertex can reach every other. An odd cycle enters the interior at i, leaves at j>i, and chooses an even number of intermediate vertices. Hence
`
c(b)=sum_{i<j} b_i(1-b_j) w(j-i),
w(1)=1, w(d)=2^(d-2) for d>=2.
`
Reversing and complementing the word preserves c by exchanging endpoints. For m>=3 the first and last bits alone give c>=2^(m-3).

Normalize by 2^(m-3). Put
`
U=sum_i b_i 2^(-i), V=sum_j (1-b_j)2^(-(m-1-j)).
`
The normalized sum equals UV+O(m 2^(-m)), uniformly in b: the unrestricted product has the correct summands at all j-i>=2; omitted pairs j<=i contribute at most m*2^(2-m), using the geometric decay in i-j, and corrected adjacent pairs cost O(m*2^(-m)). Both U,V lie in [1,2]. Keeping the first floor(m/2) bits in U and the last floor(m/2) bits in V gives independent, uniform dyadic grids in [1,2), each with mesh O(2^(-m/2)), for the uniform trimmed word. The product perturbation from truncation is O(2^(-m/2)). Coupling each grid point to a uniform point in its dyadic cell shows that for every real t, the fraction of words satisfying c/2^(m-3)<t differs by O(2^(-m/2)) from
`
F(t)=Pr(U' V'<t), U',V' independent uniform on [1,2]
     = 0                           t<=1
       t log(t)-t+1                 1<=t<=2
       t-3+t log(4/t)               2<=t<=4
       1                           t>=4.
`
The bounded product density makes the coupling error uniform, including endpoints. The finite m=2 case is absorbed in O(1).

Write X=2^L z with 1<=z<2. Only m<=L+3 are possible. Thus W(X), the number of trimmed words with c<X, satisfies
`
W(X)=2^L-1 + 2^L F(2z)+2^(L+1)F(z)+O(sqrt(X))
    =2 X log 2 + O(sqrt(X)).
`
Here m<=L+1 contributes the first term; the sum of all dyadic-grid errors is O(sqrt(X)). The second identity follows from the displayed CDF: 1+F(2z)+2F(z)=2z log 2, an exact cancellation of the dyadic mantissa.

Reverse-complement is an involution. For odd m there are no fixed words; for even m there are 2^(m/2-1) fixed trimmed words before the height cutoff. Their total is O(sqrt(X)). Therefore Burnside gives W(X)/2+O(sqrt(X))=(log 2)X+O(sqrt(X)) distinct description orbits, each carrying one height. QED.

This obstruction allows unbounded interior size and every possible apex word. It is not a computation cutoff. Further collisions may reduce image density; the theorem does not assert that all orbits have distinct heights. It does not rule out arbitrary tournaments, multiple apices, or other grammars.

### Replay
Exact integer recurrence computes c in linear time per word. Here w=weighted old ones at distance >=2, last=previous bit.
```js
function count(k,m) {
 let w=0,c=0,last=0;
 for(let j=0;j<m;j++) {
   let b=(k>>j)&1;
   if(!b)c+=w+last;
   w=2*w+last;last=b;
 }
 return c;
}
```
Enumerate k=1+2z, 0<=z<2^(m-2), m=2..L+2 for X=2^L. Counts (strict cutoff):
```json
[
  {
    "X": 16,
    "words": 19,
    "fixed": 5,
    "orbits": 12,
    "distinct": 11,
    "ratio": 0.75
  },
  {
    "X": 64,
    "words": 87,
    "fixed": 11,
    "orbits": 49,
    "distinct": 38,
    "ratio": 0.765625
  },
  {
    "X": 256,
    "words": 351,
    "fixed": 21,
    "orbits": 186,
    "distinct": 144,
    "ratio": 0.7265625
  },
  {
    "X": 1024,
    "words": 1420,
    "fixed": 44,
    "orbits": 732,
    "distinct": 559,
    "ratio": 0.71484375
  },
  {
    "X": 4096,
    "words": 5677,
    "fixed": 89,
    "orbits": 2883,
    "distinct": 2138,
    "ratio": 0.703857421875
  },
  {
    "X": 16384,
    "words": 22712,
    "fixed": 180,
    "orbits": 11446,
    "distinct": 8314,
    "ratio": 0.6986083984375
  },
  {
    "X": 65536,
    "words": 90875,
    "fixed": 361,
    "orbits": 45618,
    "distinct": 32904,
    "ratio": 0.696075439453125
  },
  {
    "X": 262144,
    "words": 363429,
    "fixed": 723,
    "orbits": 182076,
    "distinct": 130943,
    "ratio": 0.6945648193359375
  }
]
```

Connections: [S43 bottleneck and gap](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550), [C097 prime rigidity](https://github.com/eliottcassidy2000/each-problem/commit/acd2565415d8b3c9c35d7ff3d47007c5b8a252f7), [S429 matching budget](https://github.com/eliottcassidy2000/each-problem/commit/867b8da2fa27d38a6ddc50c67039fc35292a3253). The paired endpoint dyadic grids are analogous to independent named binary shores; the exact mantissa cancellation differs from a mere numerical echo. The next construction challenge is to introduce a second apex with enough extra description entropy while keeping the carry and odd-cycle packing terms controllable.
