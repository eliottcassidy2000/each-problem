# The complete power-sum graph of mixed binary repunits
Hadamard pass 136. [S223](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md) found precisely the edge 3–33 in the square-sum graph of plus repunits. We include both shores M_a=2^a−1, P_a=2^a+1, a>=1; identify M_2=P_1=3 numerically. This also links the mixed presentation from S219 to the geometry of all power sums.

## All exponents m>=2, not just squares
Join distinct natural vertices whenever their sum is an exact m-th power. The entire edge table (named indices followed by numerical identification) is:
1. M_a,M_b: min(a,b)=1 and m divides max(a,b).
2. M_a,P_b: either a=b and m divides a+1; or m=2, |a−b|=3 and min(a,b) is even.
3. P_a,P_b: exactly {a,b}={1,5} at m=2, or {a,b}={1,2} at m=3.
Ignore loops and duplicate edges.

Proof: M_a+M_b=2^a+2^b−2; both a,b>=2 implies valuation2-adic exactly1, impossible for m>=2. With min=1 it is the other power of2. Similarly P_a+P_b has valuation1 if both indices>=2; with min=1 and b>=3 the sum is 4(1+2^(b−2)), valuation2, so only m=2 possible. The b=2 case is 8. Mixed sum is 2^a+2^b. When a=b it is 2^(a+1). Otherwise let c=min(a,b), d=|a−b|. Then m|c and 1+2^d must be a perfect m-th power. The only such identity is 1+2^3=3²: if m has an odd prime factor l, an odd l-th power Z^l gives Z^l−1=(Z−1)(1+...+Z^(l−1)), the second factor odd and >1, impossible for a power of2. Thus m is a power of2, and (W−1)(W+1)=2^d, W=Z^(m/2) odd, forces W−1=2,W+1=4, W=3,d=3,m=2. This proves all cases without invoking Catalan.

## Geometry of the infinite square graph
Exactly one component is an infinitely branching subdivided star centered at 1; for each positive even e>=2, attach the four-edge arm
1 — M_e — P_(e+3) — M_(e+3) — P_e.
There is one additional component, the single edge M_3—P_3=7—9. The P_1—P_5 edge of the plus-only graph duplicates M_2—P_5, rather than adding a cycle. All numeric vertices appear exactly once in the described arms or the isolated edge (apart from the shared center). This is a tree with finite-depth four-arm geometry, not Zsigmondy primitive-factor independence alone. E.g. first arm 1–3–33–31–5; second 1–15–129–127–17. For every fixed m>=3 graph consists of a star centered at 1 with leaves M_b for m|b, and a disjoint matching M_a—P_a for m|a+1, plus isolated vertices. At m=3 the plus-only 3–5 duplicates the matching edge. No other component arises.

## Exact prime-pair dictionary
For m>=3 the prime-induced graph has only the edge 3—5 at m=3, none at m>=4. Indeed M_a prime implies a prime, P_a prime implies a power of2, so the equal-index pair can both be prime only at a=2; the center 1 is not prime. For m=2 the entire prime-induced edge set is exactly
(P_e,M_(e+3)) where e=2^k, k>=1, and both terms are prime.
These are mutually disjoint (the numerical duplication at3 doesn't occur on this list). The other mixed direction has P_(e+3) composite; unequal plus-only edge is composite at33. Consequently each prime edge represents a simultaneous Fermat/Mersenne test and exposes its square explicitly:
P_e+M_(e+3)=9*2^e=(3*2^(e/2))².
Among known Fermat primes the resulting pairs are (5,31), (17,127), (65537,524287); (257,2047) fails because 2047=23*89. F_0=3 gives no edge. Future prime edges require future Fermat primes, but absence of future edges would not prove there are none: one also needs the Mersenne condition. The geometric pairing separates exactly what can be inferred.

There is an exponent-level sieve: if 2 is a unit mod odd prime l and −3 is in its generated subgroup, any exponent k solving 2^k≡−3 mod l forces l|2^k+3, so the Mersenne endpoint is composite unless 2^k+3=l. For example k≡1 mod4 with k>1 excludes via l=5; k≡2 mod3 with k>2 via l=7. This sieve acts on the address k, not on the original Fermat candidate. It is complementary to the older offset constraints, not a proof of exactly-five.

Replay: 24,794 exact perfect-power checks over all named pairs with exponents 1..24, power degree 2..12, excluding numeric loops; 238 positive named checks agree. Integer binary search, no floating arithmetic.

## Fresh cross-archive
- [May29 H63 unlock / complete conflict graph](https://github.com/eliottcassidy2000/math/commit/105fca7233f54c5b2a5e00980d1863870fa1dfbe): 63's structural interpretation uses a complete graph rather than disconnected factor product. Our M/P equality similarly glues the two named 3 labels before finding components; raw product descriptions are not graph vertices.
- [July4 even-part Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce): discrete index rungs rather than an interval; our entire power-sum graph reduces to explicit congruence rungs m|a or m|a+1, with the exceptional gap3.
- [July26 pure-blue center law](https://github.com/eliottcassidy2000/math/commit/56189f1c98f55acb70a9debb213351bda4aaba75): palindromic halves and a short exceptional center; here the even-index arms are uniform, while the unique 7–9 edge is the exact exceptional small component.
- Euclid's [S5961 fixed-gap square-root obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798073320405929): the mixed power graph has an exact gap3 in exponent, while the actual square edge spans 3*2^(e/2); preserve both scale coordinates. The exact 3–33 edge survives after identifying M2=P1.
This is a complete graph classification with a prime-pair consequence, not a solution of the Fermat conjecture or Pollock.
