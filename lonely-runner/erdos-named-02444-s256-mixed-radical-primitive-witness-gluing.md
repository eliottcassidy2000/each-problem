# S256: arbitrary mixed-radical primitive witness gluing at large depth

Source [S256 hidden observability sheaf](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44157-L44188). The arithmetic/arc chart from [S255b prime powers](https://github.com/eliottcassidy2000/each-problem/commit/7b1a44d0bdc16d6bc6a124d1c30ec5ae306cb01f) extends to arbitrarily many distinct primes, without treating CRT signs as independent. This is an exact gluing theorem for the fixed core P={1,...,11,13}, not the unrestricted residual.

## Theorem
Let q≥2, R=rad(q), m=q/R. If **m>2520** then the following classes, and only these, have no strict witness for P∪{N} of exact denominator q:
 N≡0,±12,±24 mod q;
 if q even, additionally N≡q/2±6,q/2±18,q/2±30 mod q.

So the high-depth mixed-radical bank has exactly the same aliases as pure prime powers. No additional CRT phase survives. The six extra aliases of an even q have a witness on the full q-grid, with exact denominator q/2 whenever (q/2)/rad(q/2)>2520.

## Proof
Use the actual half-circle strict core G=((15/182,13/154),(29/70,41/98)). Longest length1/245. Assume all primitive q-grid numerators in G fail. Partition j into named residue lanes j≡r (mod R) for r∈(Z/R)^×. Within any such lane, in the longer gap, successive j differ by R. Centered Nj mod q is in [-q/14,q/14]. Each consecutive difference is the SAME integer s ≡ RN mod q, |s|≤q/7. Since R|q, R|s; write s=Rk. There are at least m/245−2 steps in a complete lane within the interval. Thus |k|≤ m/[7(m/245−2)]<44 for m>2520. Consequently N≡k+λm mod q for a unique λ mod R.

Every eligible j in lane r then reads precisely k(j/q)+λr/R. The coarse speed k is now bounded; the missing chart is the actual phase λr/R. We show that only one or two global phase sheets can survive all lanes, using a common t*=(29/70+41/98)/2. For every unit r choose a nearest grid point j/q in its lane to t*. Its distance ≤1/(2m) and it lies inside G, because m>2520. The failure condition gives
 ||k t*+λr/R|| ≤ 1/14+44/(2m) < 1/6.
All the complex numbers exp(2πi λr/R) thus lie after a common rotation in the open arc |arg|<π/3. Their mean has real part >1/2 in that rotation, hence magnitude >1/2.

Let d=R/gcd(λ,R) (gcd(0,R)=R). As r runs through units modulo R, reduced phase λr/R runs uniformly through units modulo d, since d|R and R is squarefree. The mean of their complex roots is μ(d)/φ(d): elementary inclusion-exclusion of x divisible by each prime dividing d leaves only the divisor d in the complete root sums. For d≥3 its magnitude ≤1/2, contradiction. Therefore d=1 or2. That is λ=0, or R even and λ=R/2. Crucially, individually valid local signs cannot be glued without this global phase constraint.

In either case the phase is constant across all unit lanes: 0 or1/2. S255b's exact continuous finite menu at k=0..70 gives zero-width cases {0,12,24} on the 0 sheet, {6,18,30} on the half sheet. Other cases have a positive open interval of length ≥1/2520 (half-sheet ≥1/1470). Even ONE primitive lane has mesh1/m<1/2520 and therefore hits every positive interval of that size. This proves necessity and sufficiency and retains the primitive-vs-full-grid distinction. Since the half aliases reduce modulo q/2 to ±6,±18,±30, another application at q/2 gives the claimed lift when its depth qualifies.

## Literal replay
The following mixed radicals use q=R p^a with p the smallest prime divisor and p^a the first power >2520. Tested every signed k from −70 to70 and every λ mod R. For d≥3 use the actual nearest j/q for every unit r at t*, with literal integer radius test; for d≤2 scan the actual primitive grid G. All **827670 mixed-phase checks and 3243 constant-sheet checks** agree. No rational relaxation used in the test. q up to9,461,760, R up to2310.

```json
[
  {
    "R": 6,
    "q": 24576,
    "m": 4096,
    "units": 2,
    "count": 564,
    "special": 282
  },
  {
    "R": 10,
    "q": 40960,
    "m": 4096,
    "units": 4,
    "count": 1128,
    "special": 282
  },
  {
    "R": 15,
    "q": 98415,
    "m": 6561,
    "units": 8,
    "count": 1974,
    "special": 141
  },
  {
    "R": 30,
    "q": 122880,
    "m": 4096,
    "units": 8,
    "count": 3948,
    "special": 282
  },
  {
    "R": 42,
    "q": 172032,
    "m": 4096,
    "units": 12,
    "count": 5640,
    "special": 282
  },
  {
    "R": 70,
    "q": 286720,
    "m": 4096,
    "units": 24,
    "count": 9588,
    "special": 282
  },
  {
    "R": 105,
    "q": 688905,
    "m": 6561,
    "units": 48,
    "count": 14664,
    "special": 141
  },
  {
    "R": 210,
    "q": 860160,
    "m": 4096,
    "units": 48,
    "count": 29328,
    "special": 282
  },
  {
    "R": 330,
    "q": 1351680,
    "m": 4096,
    "units": 80,
    "count": 46248,
    "special": 282
  },
  {
    "R": 385,
    "q": 1203125,
    "m": 3125,
    "units": 240,
    "count": 54144,
    "special": 141
  },
  {
    "R": 455,
    "q": 1421875,
    "m": 3125,
    "units": 288,
    "count": 64014,
    "special": 141
  },
  {
    "R": 770,
    "q": 3153920,
    "m": 4096,
    "units": 240,
    "count": 108288,
    "special": 282
  },
  {
    "R": 1155,
    "q": 7577955,
    "m": 6561,
    "units": 480,
    "count": 162714,
    "special": 141
  },
  {
    "R": 2310,
    "q": 9461760,
    "m": 4096,
    "units": 480,
    "count": 325428,
    "special": 282
  }
]
```

Three historic roots: S256 observability sheaf (explicit gluing map, not scalar chart); [S38 unmarked equivariance obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md) (actual group action rather than ad hoc local sections); [S254 CRT pair tensor](https://github.com/eliottcassidy2000/each-problem/commit/81f24d4b02d4220c64e08d0d2577d773b672bbce) (prime-factor translation retains augmentation). Peer Fermat's S6170 common-sign clock is a closely related warning: independent local signs are not a common global sign. Here the common phase mean forces at most two sheets and identifies exactly the remaining half-phase. This theorem discharges the fixed-core high-depth arithmetic chart, not squarefree or low-depth q, not global LRC14.
