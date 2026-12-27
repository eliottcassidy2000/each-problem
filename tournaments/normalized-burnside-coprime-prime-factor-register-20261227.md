# Prime-factor register for normalized Burnside coprime sums at every fixed precision

Let n even and C(n)=sum_{1<=a<n/2,gcd(a,n)=1} [a(n-a)]^(-1), interpreted modulo powers of two. This is the two-cycle sector in the [normalized Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362). It need not be computed by half-interval enumeration. The new fourth/fifth bits can use the following prime-factor register for the entire C term.

## Four-state explicit mod16 law
Write m for the odd part of n and N=phi(n)/2. Use the group G={1,3,5,7} modulo 8. Compute the four signed coefficients D(r) modulo8 from the group ring product
D=prod_{p|m} (1-[p mod8]).
This iterates once for every distinct odd prime factor; repeated powers only enter m and phi. For each r in G let
t_r=floor(((n/2)r mod8)/2), g(r)=1 if r=3 or5, else0.
Set S=sum_r D(r) r t_r² mod8, J=sum_r D(r)(t_r g(r)+1_[t_r=2]) mod2. Then
**C(n)=-(1+n²+n³)N - n S -8J mod16.**

Proof: expand the inverse for odd a:
1/[a(n-a)] = -a^-2(1-n/a)^-1 = -(a²+n a+n²+n³ a³) mod16.
Here the unit group modulo16 has exponent4, and n^4=0 mod16. Since n³ is divisible by8 and a is odd, its last sum is n³ N. Also a²=1+8g(a). Thus the two remaining sums are S=sum a mod8 and J=sum g(a) mod2 over the coprime lower-half odds.
Inclusion-exclusion by odd divisors d|rad(m) writes a=db, b odd<n/(2d). There are T=floor(n/(4d)) positive odd b in this interval and their sum is T². Mod8, d^-1=d. T mod4 is t_r for r=d mod8, sufficient for T² mod8. Further g(db)=g(d)+g(b) mod2, and on successive odd b=1,3,5,7 the g-pattern repeats 0,1,1,0; the prefix parity is 1 exactly for T=2 mod4. Group the divisor contributions by r to obtain S,J. This is a constant-size residue register, not a residual Farey sum. It also specializes the prior mod8 formulas.

## Any fixed precision
For target q=2^B put Q=q². Compute D in the group ring of units modulo Q, mod q, by the same product. For a class d of odd divisors let inv_d=d^-1 mod Q, L=((n/2)inv_d mod Q). For r odd modulo q, set b=r inv_d mod q (representative 1..q-1). The number of positive b' below the actual n/(2d_actual) with b' congruent b mod q is, mod q,
floor((L-1-b)/q)+1.
Indeed replacing the actual upper endpoint by its reduction L mod Q shifts this count by a multiple of q; this works even when the reduced count is zero. Therefore
C(n) = sum_(d in units mod Q) D(d) sum_(r odd mod q) [floor((L-1-b)/q)+1] * [r(n-r)]^-1 mod q.
For fixed B, this has time depending linearly on number of distinct prime factors (and a fixed finite residue table), not on n. This directly prices every coprime two-part sum needed in the next normalized bits; other partition sectors such as Q(n) remain independent and are not factorized by this identity.

## A complementary Mersenne detector at a nearby order
The existing mod2 law U_n=T_n/2^(n/2) odd iff phi(n)/2 odd implies at even n>=8 that v2(T_n)=n/2 exactly for n=2p^a with p=3 mod4. (n=4,6 checked directly.) Thus for n=2(2^e-1)=2^(e+1)-2, e>=2,
**v2(A000568(2^(e+1)-2))=2^e-1 iff 2^e-1 is prime.**
If M=2^e-1 is a prime power, e>=3 forces M=7 mod8, so its exponent a is odd; if a>1 then p^a+1 has the odd factor p^(a-1)-p^(a-2)+...-p+1>1, impossible since it is 2^e. A composite with two different primes has phi/2 even. This extracts a Mersenne-primality flag from the FIRST normalized bit at a nearby even order, complementing the fourth-bit flag at pure powers of two. Neither equivalence proves infinitely many Mersenne primes.

## Replay
Exact direct C sums compared with the four-state formula at every even n=8..10000 (4997 checks) and with the general register for B=2..6 and every even n=8..512 (1265 checks). Total 6262, all agree. Example (n,C mod16,C mod32): (64,0,16),(126,10,26),(254,15,31),(510,0,0). For the previous new normalized bits one still applies their separate Burnside truncation identities, not C alone.

The [prime cycle-index polynomial](https://github.com/eliottcassidy2000/math/commit/3c3ca068c3f83d8feab08e987238479e6f664b8b) motivates retaining denominator gcd sectors; [mixed totient parity detector](https://github.com/eliottcassidy2000/math/commit/5d0c6297be3a34e8c50ff1598c2cfd0a79ade841) distinguishes prime-factor flags; [composed orbit atoms](https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de) separates the group-ring accumulation from its physical representatives. Exact arithmetic relations only; no Hamilton-value or Mersenne infinitude claim.
