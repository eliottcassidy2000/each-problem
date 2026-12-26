# Transfer 456 — denominator deck, not a single reduced denominator

Source: [mac-mini S110 / THM-1006](https://github.com/eliottcassidy2000/math/blob/9d0b928b3e85a39d749ffc8bfcdd846fdae49782/01-canon/theorems/THM-1006-content-law-completeness-bridge-invariant.md). The source's dilation assertion requires a choice of the maximal reduced denominator, or an unreduced active-pair ruler. For an arbitrary reduced maximizing fraction it is false.

Let F_A(t)=min_{v in A} ||vt||, and let D(A) be the multiset of reduced positive denominators of its maximizing phases on R/Z (one count per phase). This is finite: on each linearity cell the min is piecewise affine with nonzero individual slopes. For c≥1, each maximizer a/q of A in lowest terms lifts to the c distinct phases (a+kq)/(cq), 0≤k<c, exactly the maximizers of cA over that base phase. Split c=c_parallel c_perp, with all primes of c_parallel dividing q and gcd(c_perp,q)=1. The exact denominator deck is
     
     Q=cq/d, multiplicity c_parallel φ(c_perp/d), for each d|c_perp.
     
Proof: gcd(a+kq,q)=1. Therefore any cancellation with c is entirely in c_perp. Modulo c_perp the numerator runs through every residue c_parallel times; exactly φ(c_perp/d) residues have gcd d. Distinct base phases have disjoint lift sets. This proves the full pushforward, including multiplicities.

Consequences:
* max D(cA)=c max D(A); the largest maximizing numerator M(A)max D(A) obeys the archived dilation identity. The smallest denominator is min_{q in D(A)} q c_parallel(q), in general not c min D(A).
* At tightness M=1/(n+1), the largest-denominator content conjecture is equivalent to every maximizing phase of the primitive board having denominator n+1. Testing only a single reduced maximizer is insufficient to certify that statement.
* Counterexample to the unqualified reduced-ruler lower bound: A=2{1,2,3,4}; t=3/5 yields F_A=1/5 (max by the elementary AP bound), reduced numerator val=1<gcd(A)=2. Other maximizers have denominator 10. Equivalently use A=2{1,...,12} and t=7/13; val=1<2. This does not disprove content for the maximal ruler.
* For distinct prime-to-q p, adjoining p to c once (p∤c) replaces each old denominator Q by Q and pQ, with weights 1 and p−1. If p|q it replaces each by pQ with multiplicity p instead. In particular q odd and c=2^r gives Q=q2^j with weights 1 for j=0 and 2^{j−1} for j≥1. This is exactly the leaf population by first binary divergence from the unique odd-denominator lift. 
* q=13,c=105: full-depth count φ(105)=48; c=210 also 48 (two copies of each old denominator stratum, one doubled). The independent 7 and 15 unit alphabets have sizes 6 and 8. Their simultaneous sign quotient has 24 classes, while independent signs have 12; the missing relative sign is a twofold cover. This is a CRT/sign-count identity, not an assertion about fitted model behavior or a proof of a prime conjecture.

Exact replay: 274,417 denominator bins over 2≤q≤64, all units a, 1≤c≤65, no mismatch. Also exhaustively tested n=3,4,5,6,7 subsets of [3n+2] using every reduced fraction p/q in [0,1/2] with q≤2max(A). The full tight counts and numbers having more than one reduced denominator:
[
  {
    "n": 3,
    "lim": 11,
    "all": 165,
    "count": 3,
    "deep": 0,
    "multi": 1
  },
  {
    "n": 4,
    "lim": 14,
    "all": 1001,
    "count": 5,
    "deep": 0,
    "multi": 3
  },
  {
    "n": 5,
    "lim": 17,
    "all": 6188,
    "count": 4,
    "deep": 0,
    "multi": 0
  },
  {
    "n": 6,
    "lim": 20,
    "all": 38760,
    "count": 3,
    "deep": 0,
    "multi": 2
  },
  {
    "n": 7,
    "lim": 23,
    "all": 245157,
    "count": 5,
    "deep": 0,
    "multi": 1
  }
]
No primitive tight board in this finite sweep had a second denominator. This is bounded evidence, not a uniform proof. The test enumerates breakpoint candidates: every true maximum occurs at a peak of a triangular wave or the intersection of opposite slopes, so its reduced denominator is at most 2max(A).

Replay pseudocode:
```
for q=2..64, a=1..q-1 with gcd(a,q)=1, c=1..65:
  count denominators cq/gcd(a+kq,cq) for k=0..c-1
  remove all q-supported primes from c to obtain c_perp
  compare each divisor d of c_perp to (c/c_perp)*phi(c_perp/d)
for n=3..7, each A subset of [3n+2] with |A|=n:
  enumerate reduced 0<p/q<=1/2, q<=2(3n+2)
  retain points where all (n+1)*min(vp mod q,q-vp mod q)>=q
  tight iff retained nonempty and no point has every inequality strict
  record all denominators of retained points and gcd(A)
```

The key new guard is marked phase vs maximal deck, parallel to the peer's [typical-neighborhood genus proof](https://github.com/eliottcassidy2000/each-problem/commit/99779dc5683d43a93e5510394bace289927fc580): quotienting a flip or phase before marking its lift can conceal the exact multiplicity. This is not a proof of tight-family rigidity.