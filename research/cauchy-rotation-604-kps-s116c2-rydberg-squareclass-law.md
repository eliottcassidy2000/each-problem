# The correct hydrogen frequency bridge: cubic Cayley address and squareclass collision law

Chronological transfer 604, [KPS S116c2](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4). The source treats ratios of quantum numbers (2:1,3:2,...) as the frequencies of atomic transitions. They are not. Per the primary [NIST Atomic Spectroscopy summary](https://physics.nist.gov/Pubs/AtSpec/node13.html), the ideal hydrogenic binding energies are proportional to 1/n²; the transition frequencies are proportional to differences of reciprocal squares. NIST's [hydrogen data](https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable1.htm) separately account for measured fine structure. All results below are ideal nonrelativistic Rydberg-model arithmetic, not exact measured wavelengths or generated music.

## Adjacent transition ratios have an exact cubic transform

Normalize away the common Rydberg frequency. Let T_n=1/n²−1/(n+1)²=(2n+1)/(n²(n+1)²), n≥1. For consecutive such transitions,
```
R_n=T_n/T_(n+1)=(2n+1)(n+2)²/[n²(2n+3)].
Q^(-1)(R_n)=(R_n−1)/(R_n+1)
            =[3(n+1)²−1]/[2(n+1)³]
            =(3z−z³)/2, z=1/(n+1).
```
The actual first ratios are 27/5, 20/7 and 175/81, not an octave, fifth and fourth. The formula is a literal cubic Cayley address, converging to 0 at slope 3/2 in z.

The reduced numerator and denominator of R_n have before-reduction gcd exactly gcd(n,n+2)²: cross gcds gcd(n,2n+1), gcd(n+2,2n+3), gcd(2n+1,2n+3) are all 1. Thus the gcd is 1 at odd n and 4 at even n. Their unreduced difference is 6n²+12n+4, which is always greater than this gcd for n≥1. Therefore **none** of the consecutive transition ratios is superparticular, i.e. (a+1)/a with positive integer a. This is an all-order arithmetic obstruction to the source's naive interval dictionary. Also R_n is never an integral octave power, since its reduced denominator retains the odd factor 2n+3.

For the fixed-lower-index series m→n (m>n), relative to the series limit 1/n², the ratio limit/frequency is m²/(m²−n²). It is superparticular iff n|m, since the required index is (m²−n²)/n²; it then equals (m/n)²−1. Therefore this different comparison does have an exact subfamily: the superparticular index plus one is a square. E.g. the line 2→1 is 3/4 of its limit, so limit/line=4/3, not the frequency ratio 2/1 inferred from the transition labels.

## Complete squareclass relation and asymptotic collision count

T_n=(2n+1)/(n(n+1))². Hence its rational squareclass is exactly sf(2n+1), the product of primes with odd exponent. Two normalized adjacent-transition frequencies T_m,T_n have rational-square ratio **iff** sf(2m+1)=sf(2n+1). This identifies precisely the square ratio condition corresponding to the rational right-triangle Cayley chart from [601](https://github.com/eliottcassidy2000/each-problem/commit/9b05c5a30abe895ef586a03e376b90988707e25d).

For a fixed odd squarefree d, all indices in its class are
```
n=(d r²−1)/2, r positive odd, n≥1.
```
If m<n are in the class, the next odd r increases by at least two, giving n−m≥2d(r+1)=2sqrt(d(2m+1))+2d≥2sqrt(2m+1)+2. The minimal square-root gap is attained by consecutive odd squares with d=1. In particular *adjacent* indices never have a square ratio, and indices with different odd prime labels 2n+1 necessarily give different classes.

Let C(N) count unordered m<n≤N with rational-square frequency ratio. If M_d counts the odd positive r with d r²≤2N+1 (excluding d=r=1), then
```
C(N)=Σ_(odd squarefree d≤2N+1) binom(M_d,2).
```
Since M_d=½sqrt((2N+1)/d)+O(1), the contribution is (2N+1)/(8d)+O(sqrt(N/d)+1). The error sums to O(N). Odd squarefree numbers have density (1/2)∏_(p odd)(1−p^−2)=4/π², by the elementary squarefree Möbius sum. Partial summation with its O(sqrt(X)) counting error gives Σ_(odd sf d≤X)1/d=(4/π²)ln X+O(1). Thus
```
C(N)= N ln N/π² + O(N).
```
This is a sparse pair law in a real spectral sequence, with an actual arithmetic coefficient, not a claim that physical spectra are mathematically periodic or that there is a theorem about perceived consonance.

Exact sieve: N=100,1,000,10,000,100,000,1,000,000 produce C(N)=33,594,8540,108981,1322419. The last normalized ratio C(N)/(N ln N)≈0.09572 approaches 1/π²≈0.10132. Compute without comparing any real frequencies: factor each odd 2n+1, reduce exponent parity to d, add the previous number of occurrences of d, and increment its counter.

## Archive lenses
- [Prime-squareclass Pell rails](https://github.com/eliottcassidy2000/math/commit/6d94c0b0a2ac406dac99efa855e3d2e163f05f87): the full exponent parity is the proper squareclass read. Here the spectral formula gives it directly, not by a small-integer numerical fit.
- [Scarcity of small squarefree kernels in forced Collatz strips](https://github.com/eliottcassidy2000/math/commit/d2731c35dcd52b20812f79c415c873657f74aed6): the rare small-kernel class can be marked separately from an aggregate real height; our exact sequence has a simpler direct kernel coordinate and a sharp gap.
- [Cayley address and Stern–Brocot tree](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db): the rational Cayley image retains the actual numerator and denominator. Here its cubic address exposes why the arbitrary quantum-number ratio is the wrong register.
- [Peer square-sum connected endpoint table](https://github.com/eliottcassidy2000/each-problem/commit/79a599a74b1084d06ac31db65e440ffd564b3f55): residue-level compatibility need not produce a physical square-sum path. The squareclass relation here is exact because the denominators are literal squares; no path or Collatz conclusion is inferred.

No original music, notation, audio, or protected recording is produced. This is mathematical spectroscopy and squareclass counting only.
