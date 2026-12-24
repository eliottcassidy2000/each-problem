# Two exact unit hits on one coupled-pentagon padding ray pay an exponential spacing tariff

For the specific coupled pentagon's signed gain Δ, [S6131 archive fixed-prime rays](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_fixed_prime_rays_20261124/README.md) reduces fixed singleton-padding offset to

    Δ(m) = 2P + L·2^m + M·6^m,

P=h_X h_Y fixed, L,M integers. Here m common singleton padding and P odd. We strengthen its finite inverse for twin-prime candidates: any two distinct hits of the SAME signed unit gain whose two endpoints both avoid 3 (necessary for twin primes on this chart) have a large forced 3-adic spacing and a 2-adic height cost. This is not a twin-prime existence assertion or coverage theorem.

The archive's [nontransitive seam parity lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_chanpak_nontransitive_seams_20261124/README.md) gives: both endpoint heights prime to 3 iff X odd order, Y even order, P prime to 3, in which case Δ≡P mod3. For a unit in this lane X has at least3 vertices and Y at least4.

## Exact double-hit identity

Suppose m and m+k (k>0) both give d=2σ, σ=±1, and both endpoint pairs are prime to 3. Necessarily k even (both need the same order parity) and c=d−2P is nonzero and prime to 3 since c≡−P mod3. Set L'=L2^m, M'=M6^m. Then

    L'+M'=c,
    2^k L'+6^k M'=c,
    L'/M'=−(6^k−1)/(2^k−1),
    c=−M'·2^k(3^k−1)/(2^k−1).         (1)

In particular M'≠0 (otherwise the two powers cannot agree nontrivially), and c<0 because P>1 here: resonance P=1 would force transitive unit fillers, whose equal widths give same parity, outside the prime lane. Thus M'>0, L'<0. These are exact rational identities, not a numerical near-resonance criterion.

The exponential polynomial has at most two hits for c≠0, over even the real m-line. Indeed after putting x=2^m>0 it is Lx+Mx^(log_2 6), whose derivative has at most one zero unless both coefficients vanish.

## 3-adic clock spacing

Since v3(c)=0 and 3^k−1 is prime to3, identity (1) yields

    v3(2^k−1)=v3(M')=m+v3(M).

For even k, the elementary lifting-the-exponent identity gives v3(2^k−1)=1+v3(k/2). Consequently

    v3(k/2)=m+v3(M)−1,

so k is an even multiple of 3^(m+v3(M)−1) and not of the next power. At the first physical prime-lane hit both slot Z3 values are divisible3; hence M' divisible3 and the exponent is nonnegative. This is a literal clock condition rather than just independently checking two congruences.

## 2-adic height price

Again (1) and the odd denominator imply

    v2(c)=v2(M')+k+v2(3^k−1)
         =v2(M)+m+k+2+v2(k).

Since c=2(σ−P), this means
    P ≡ σ mod 2^(v2(M)+m+k+1+v2(k)),
with exact valuation of the difference. In the prime lane Q_X is divisible4 and Q_Y divisible8 by the odd-cycle packing formula (source above); M'=4(R_X Q_Y−Q_X R_Y) is therefore divisible16. Thus every double hit forces

    P ≥ 2^(k+5+v2(k))−1 ≥255.

This alone excludes a double hit on any offset with P≤254; actual single hits could still occur. The clock bound additionally implies
    P+1 ≥ 2^(m+2·3^(m+v3(M)−1)+3+v2(k)),
using v2(M)≥2 (from the actual factor 4). In particular if the common first padding m is large, a second hit requires at least doubly exponential ordinary-height-product growth in m, rather than merely the archive's linear valuation deadline. This statement includes empty cores with the usual nonempty final filler condition: v3(M) may then be zero, but m+v3(M)≥1 at any first physical hit.

## Formal sharp checks, no physical assertion

At m=0,k=2, the bare integer choice M'=48,L'=−560 yields c=−512 at both m=0 and2, P=257,d=+2. It satisfies the displayed necessary valuation bounds but is not certified as an actual pair of tournament profiles. It demonstrates why the arithmetic double-hit identity by itself cannot prove uniqueness.

For k=2 the exact equations are L'=−35M'/3 and c=−32M'/3. For general even k, given L',M', the ratio in (1) determines k uniquely, since (6^k−1)/(2^k−1) strictly increases: as a function of x=2^k>1 it is the secant slope of the strictly convex x^(log_2 6) through (1,1). Thus no unbounded search over possible second offsets is needed.

Three archive roots: the fixed prime alphabet S-unit finiteness, the coupled-pentagon antisymmetric slot correction, and the exact Mersenne-divisor inverse. Compare [KPS common sandwich and finite receiver-ray law](https://github.com/eliottcassidy2000/each-problem/commit/82b50931cc9da7ba7e314ebe5590bb7e3e8f37f1): retaining an exact shared padding clock exposes a new prime-spacing cost. This is a specific repeated-hit theorem for a fixed base pair and offset, not an unrestricted proof of Chan–Pak or twin primes.
