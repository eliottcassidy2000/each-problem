# Positive trigonometric certificate for a fixed safe core and every sufficiently fast outsider

Source: [mac-mini June 15 S4, THM-515/HYP-2540](https://github.com/eliottcassidy2000/math/commit/5644bb8ff9b35b17040eb960ad512972018a4d33) seeks a positive trigonometric test density R with ∫MR<1 and reports an exploratory Riesz-product value 1.41 for a single-drop LRC14 core. A concrete positive two-factor bank achieves a uniform strict margin for every sufficiently high added speed, without treating the runner phases as stochastically independent.

## A finite-band concentration lemma

Suppose an r-speed physical core V has a strict-safe interval (t0-d,t0+d) on the circle, where 0<d≤1/2 and the danger threshold is 1/14. Write M_V for the number of core dangers. Set N=ceil(1/d), q≥1, and
  F_N(x)=(1/N)(sin(πNx)/sin(πx))²,
  R0(t)=F_N(t-t0)^q / ∫F_N^q.
This is a nonnegative probability trigonometric polynomial of degree D=q(N-1). On |x|≤1/(2N), F_N(x)≥4N/π², using the elementary chord bound for sine; on d≤|x|≤1/2, F_N(x)≤1/(4N x²). Consequently
  ∫_(||x||≥d) F_N^q / ∫F_N^q
  ≤ [2Nd/(2q-1)] (π²/(16N²d²))^q
  ≤ 3(5/8)^q.
Here Nd≥1, Nd≤3/2, π²<10. Pick q so 3r(5/8)^q<1/4. Since M_V vanishes on the interval and is at most r elsewhere, ∫M_V R0<1/4. Moreover max R0≤N(π²/4)^q < N(5/2)^q. This furnishes a constructive band degree O(d^(-1) log(r+1)), unlike merely knowing a nonnegative singular series. It does depend on a literal already-safe core interval.

## Exact frequency separation of one outsider

For any integer speed v>D, multiply by R_v(t)=1-cos(2π v t), whose average is one and whose supremum is two. Let R=R0 R_v. Every bounded measurable function g(vt) has exact average against R0 equal to its own Haar average: split into the v equal cells, shift each back, and the nonconstant frequencies of R0 all cancel. Thus ∫R=1 and
  ∫ 1_(||vt||≤1/14)R = 1/7 - sin(π/7)/π < 1/7.
The other dangers satisfy ∫M_V R≤2∫M_V R0<1/2. The positive test certifies
  ∫(M_V+1_(||vt||≤1/14))R < 9/14.
In particular the full strict-safe set has R-mass >5/14, hence unweighted Haar measure >5/[28N(5/2)^q], uniformly in v>D. This is an exact two-band calculation independent of the actual large speed and requires no dissociation of the core frequencies. It returns an explicit positive certificate, not just positivity of the resulting measure.

## Application to the archived 13 single-drop cores

For V_j={1,...,13} minus j, the following literal strict-safe intervals produce q=11 in every row (3·12·(5/8)^11<1/4). Verify by exact rational clipping against the walls (14k+1)/(14s), (14k+13)/(14s). The interval with widest length on [0,1/2] is shown; no maximality is needed for the proof.

| j | open interval | N | D |
|---:|---|---:|---:|
|1|(1/28, 1/14)|56|605|
|2|(85/182, 27/56)|133|1452|
|3|(29/84, 5/14)|168|1837|
|4|(29/112, 41/154)|274|3003|
|5|(29/140, 3/14)|280|3069|
|6|(29/168, 27/154)|740|8129|
|7|(15/112, 27/182)|139|1518|
|8|(5/42, 13/98)|147|1606|
|9|(3/14, 41/182)|182|1991|
|10|(29/98, 55/182)|319|3498|
|11|(5/14, 41/112)|224|2453|
|12|(29/70, 41/98)|490|5379|
|13|(1/14, 13/168)|336|3685|

In particular v≥8130 works simultaneously for all thirteen fixed cores, not merely v divisible by 14. At j=6 (the archived extremizer core) the bandwidth is 8129: for v large the certificate uses one fixed low-frequency factor and one fast phase factor. The case v=56, or the minimizing v=98, already has a strict positive safe interval by the [exact all-height density computation](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6); the concentration lemma alone applied to all thirteen runners gives a positive certificate for that named interval. For example v=56 has the interval (29/168,27/154), N=740, q=8, and 3·13·(5/8)^8<1, so a degree-5912 positive test already certifies ∫M R<1. The q=8 choice uses the weaker threshold needed for this one-bank conclusion.

## Exact linear-algebra interpretation

For M on the circle, let T_L(M-1) be the (L+1)-square Hermitian Toeplitz matrix of Fourier coefficients indexed 0,...,L. A polynomial R=|Σ_{k=0}^L a_k e^(2πikt)|² satisfies ∫(M-1)R=a* T_L(M-1) a (up to the harmless coefficient convention). The two factors above are explicitly squared moduli: F_N is a squared normalized geometric sum, and 1-cos(2πvt)=|1-e^(2πivt)|²/2; normalization and powers preserve this form. Hence an actual negative quadratic certificate lies at L=D+v. Conversely if M≥1 a.e. every such matrix is positive semidefinite. No effective bound independent of a core safe interval (or on the general unrestricted runner set) follows.

This extends the archive's positive test-density program in a direction complementary to the [all-height physical single-drop compiler](https://github.com/eliottcassidy2000/each-problem/commit/08eb96e71a17b0e1e1282405ffd65ba356d61eb6), [shared affine phase estimate](https://github.com/eliottcassidy2000/each-problem/commit/0a26626af4ac1d9c0ceea65c23eec23f515af0b1), and [stopped basin current](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). This is a constructive restricted-family certificate, not LRC14's universal infimum or an assertion that a fixed Riesz product solves it.
