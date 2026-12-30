# Exact multi-hole phase compiler and full two-hole near-initial LRC (Oracle S515b)

Source [S515b](https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083), n=18 parity/triadic program. Its prime-square perturbation drop9+18 has precisely least cofactor10 by the [divisor-hole theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/eb005ee0127e5c72e76d5bab6ce3cfaaff885664). Here is a different extension, retaining all actual missing slots.

Let V=[1,N] minus H with |V|=n−1 and N≥n−1. If H is nonempty, the complete safe phase set, up to reflection, is the union over d∈H, 0≤a<d, gcd(a,d)=1 of
 t=a/d+ε, 0≤ε≤1/[d(N+1)],
 d/n≤r_v+d v ε≤d(1−1/n) for every v∈V, where r_v=av mod d.
These are literal closed intervals (possibly empty). Proof: pigeonhole on 0,t,…,Nt gives a difference with distance ≤1/(N+1)≤1/n. If N=n−1, the initial bank is handled by t=1/n; for N≥n the difference is strictly unsafe and hence missing. Choose the missing near-integer index of smallest size, reducing its rational numerator and denominator if needed: a smaller denominator would also give distance ≤1/(N+1), so would also be missing, contradicting minimality. Reflect to ε≥0. Since vε≤N/[d(N+1)]<1/d, no residue wraps; the safe inequalities are exactly those given. They suffice directly. For d=1, a=0 is allowed. Compress by retaining only smallest v in each residue for the lower bound and largest v for the upper bound. At t=j/(ns), set R=dj−a n s; then R≡−ans mod d and
 0≤R≤ns/(N+1),
 (d−nr_v)s/v_min(r_v)≤R≤(d(n−1)−nr_v)s/v_max(r_v).
Negative lower bounds are harmless; negative upper bounds make the interval empty. Integer ceilings/floors give a single congruence test.

## Full two-hole near-initial family

For every n≥4 and V=[1,n+1] minus two distinct holes, LRC holds by the following explicit construction. More generally, if a hole d≤n lies above N/2, t=1/d works (every other speed is nonmultiple of d and distance≥1/d≥1/n). If 2d≤2n−N, choose t=1/d+1/(2dn) modulo 1. For d≥2, vε≤N/(2dn)≤(n−d)/(dn)≤1/d−1/n. Every nonzero residue is safe, including the worst residue −1/d. The smallest possible present multiple of d is 2d and has distance≥1/n; all multiples have vt fractional part≤N/(2dn)≤1/2 when d≥2. For d=1 use the same t=1/(2n) modulo1; present v≥2, and v/(2n)≤N/(2n)≤1−1/n for N≤2n−2. Thus any hole in either stated range gives a witness, with cofactor ≤2d or d/gcd(d,n) respectively.

For N=n+1 these ranges are d≤(n−1)/2 and (n+1)/2<d≤n. There is exactly one middle integer d0=floor((n+1)/2). If neither of two holes qualifies, they must be {d0,n+1}. Removing n+1 reduces precisely to a one-hole bank [1,n] minus d0, already solved by the reviewed phase interval theorem (for even n, use d0=n/2; for odd n, d0=(n+1)/2>n/2, so t=1/d0). This proves every two-hole bank at every order without relying on general LRC or CRT gluing.

## Exact finite cofactor maxima

The interval algorithm computes the least positive cofactor for every two-hole bank. At n=4..40, every even n≥8 achieves unique worst cofactor n/2+1 at holes {n/2,n+1}; the odd values vary. This is a computed pattern, not a proof of the even upper bound. At n=18 the unique worst is {9,19}, s=10. At n=14 unique worst {7,15}, s=8. For n=4,6 there are extra maximizers. Across all tested n, all intervals nonempty, as proved above.
Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [paired deletion filters](https://github.com/eliottcassidy2000/math/commit/f86aaf2ec2a57e9a61c7c65bbcf9f5986a3392f9), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [one-hole interval theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/eb005ee0127e5c72e76d5bab6ce3cfaaff885664) is the exact previous rung. This is a genuine infinite restricted LRC proof, not the unrestricted n=18 conjecture.
