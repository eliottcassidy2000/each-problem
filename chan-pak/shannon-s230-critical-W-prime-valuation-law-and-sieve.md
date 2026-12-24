# Critical W-family: exact three-adic factorization and independent odd-prime clocks
2026-12-24 · Shannon chronological pass 170, S230.

## Source and objective
[S230](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S230.md) proves that the alternating-hub critical tournament W_(2k+1) is prime as a tournament and has Hamilton count H_k=(4^(k+1)+6k+5)/9. Its two-step lift never needs a new modular kernel other than the prescribed prime-family extension, but arithmetic primality is distinct. The related [dyadic clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-chan-pak-one-marked-tail-exact-count-and-dyadic-clock.md) already reads odd residues mod powers of 2. This pass supplies all odd-prime valuation laws, their exact joint density and a sieve upper bound for prime counts along this one structural prime family. No claim that every W_n is a noncreator or that Chan–Pak is solved.

Put x=k+1 and F(x)=(4^x+6x-1)/9, integral on nonnegative integer x. We work on x>=2 for actual W.

## 1. An exact three-root valuation law
For every positive integer x,
```
v_3(F(x)) = v_3(x)+v_3(2x-1)+v_3(2x-3).
```
Thus the exceptional prime 3 is not governed by a single affine phase: it is the complete three-root product, two roots coalescing mod3.

Proof in Z_3: let l=log 4, and define 4^x=exp(lx) on Z_3. The usual convergent 3-adic logarithm/exponential on 1+3Z_3 have power series l=sum_{j>=1}(-1)^(j+1)3^j/j and exp. Since v3(l)=1 and l+6≡27/2 mod81,
```
G(x)=F(x)/x=(l+6)/9 + sum_{j>=2} l^j x^(j-1)/(9 j!)
```
is a restricted power series with integral coefficients. The first constant is divisible by 3, and j=2,3 coefficients are both 2 mod3, all j>=4 coefficients divisible by3 (Legendre's bound v3(j!)<= (j-1)/2 suffices, with j=4 checked directly). Consequently G(x)≡2x+2x² mod3, which has simple roots 0 and 2. The actual 3-adic square root 4^(1/2) is -2, since it squares to 4 and is 1 mod3. Therefore G(1/2)=0 and G(3/2)=0, using 4^(3/2)=-8. They belong to the two different reduced root classes. For x in either root class, the difference quotient (G(x)-G(r))/(x-r) is a unit because its reduction is G'(r) nonzero; this follows termwise from the integral convergent series. Outside the root classes G is a unit. This proves v3 G=v3(x-1/2)+v3(x-3/2), hence the identity.

Equivalently in the tournament index k,
```
v_3(H_k)=v_3(k+1)+v_3(2k+1)+v_3(2k-1).
```
For a uniform index the survival probabilities Pr(v_3>=a) are 2/3 (a=1), 4/9 (a=2), and 7/3^a (a>=3). Indeed x≡2 mod3 gives a single simple root 1/2; x≡0 has roots 0 and 3/2 at distance of valuation 1, giving at a>=3 exactly two disjoint balls mod3^(a-1), and x≡1 contributes none. Mean valuation is 3/2. In a full period 3^a the root counts are 2,4,7,7,... . This is exact; it does not depend on an infinitude of primes.

## 2. Ordinary primes and joint independence
For prime p>=5, d_p=ord_p(4)|p-1. At each fixed phase x mod d_p there is exactly one residue x mod p^a with p^a|F(x), for every a>=1. At a=1 the exponential is constant on the phase, and 6x-1 is invertible affine mod p. Inductively increase x by j d_p p^a. By the binomial theorem (or LTE), 4^(j d_p p^a)≡1 mod p^(a+1), while 6j d_p p^a has a nonzero linear coefficient at the next p-adic digit. Thus exactly one j mod p lifts a root. CRT makes this a period d_p p^a, with d_p roots, so the single-prime survival density is p^-a.

More strongly for any finite list of primes p>=5 and exponents a_p, these valuation survival events are independent, even though their clocks overlap. They are also independent of the 3-adic valuation event above. Work modulo the lcm of their periods and, if needed, 3^a. Choose CRT prime-power coordinates in increasing prime order. Each d_p involves primes strictly less than p, so its entire phase is determined before choosing the p-coordinate. The p-event then occupies exactly one residue mod p^a for *every* assignment of that earlier data; extra p-power digits are free. Multiplying the equal conditional fractions proves the joint formula. The 3-event depends on its own coordinate alone and is handled before every p>=5. This is a literal triangular dependency proof, not an assumption of independent primes: Chinese remainder theorem is used on prime-power coordinates, not on the overlapping full periods.

In particular arithmetic-prime counts along W have index density zero. An exact finite sieve of every p<=P has survivor density (1/3)prod_{5<=p<=P}(1-1/p) when 3 is included; 2 never divides the actual odd H. An endpoint with F(x) equal to a tested prime is not a composite witness and is separately bounded below.

## 3. A quantitative upper-bound sieve (self-contained)
For squarefree d coprime to 6, the period of d|F(x) divides M_d=lcm_{p|d}(p d_p)<=d². Section 2 gives exact density 1/d over it. Thus for 1<=x<=X the count is X/d+O(d), uniformly, because a partial period has at most M_d/d roots. We give the elementary Selberg-square argument instead of inferring a prime asymptotic.

Let z>=2, H_z consist of squarefree d<=z coprime to 6, and G_z=sum_{d in H_z}1/phi(d). For d in H_z define
```
y_k=mu(k)/(phi(k)G_z),   lambda_d=d sum_{k in H_z:d|k} mu(k/d)y_k.
```
Extend weights by zero elsewhere. Möbius inversion gives lambda_1=1 and sum_{d:k|d}lambda_d/d=y_k. Also |lambda_d|<=d. If F(x) is not divisible by any prime 5<=p<=z, then the sum of lambda_d over d|F(x) is 1. The count of these survivors is at most the sum of the squares of those sums. Expand and use the uniform remainder estimate:
```
S <= X sum_{d,e} lambda_d lambda_e/lcm(d,e) + O(z^6)
  = X sum_k phi(k)y_k² + O(z^6)
  = X/G_z + O(z^6).
```
The middle equality uses gcd(d,e)=sum_{k|gcd(d,e)}phi(k). The bound O(z^6) follows crudely from at most z² terms, weights <=z², lcm<=z².

G_z>=sum_{d in H_z}1/d>=c log z for an absolute c>0: at least X/3-O(1) integers<=X are coprime to 6, and the count divisible by a square p², p>=5, is at most X sum_{j>=5}j^-2 <= X/4. Partial summation gives the logarithm. Take z=X^(1/8) to obtain
```
# {1<=x<=X : F(x) is arithmetic prime} = O(X/log X).
```
The possible prime values <=z contribute only O(log z) indices because F grows exponentially on x>=2. Hence among actual values H_k<=Y there are O(log Y/log log Y) arithmetic primes. The bound is an upper bound only; no infinity or conjectural asymptotic is established. Structural primality of W remains true at every k by S230, irrespective of this sieve.

## 4. Replay
Modular exponentiation without huge integer construction verifies the exact mod-3^a counts for a=1..8 (2,4,7,7,7,7,7,7). Direct Hensel lifting of G through a=15 gives root residues (7174455,7174454), exactly 3/2 and 1/2 modulo 3^15. Joint sieve for 3²,5,7,11 over period 6930 has 8 indices satisfying every divisibility, exactly 6930*(4/9)*(1/5)*(1/7)*(1/11). The analytic identities supply all unbounded claims; the checks are finite controls.

## 5. Historical cross-lenses
- [Opus S90bt](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5) separates genuine involutions from lifted signs in its dihedral discussion. Our p=3 roots are likewise distinct upstairs even when two collapse at the first residue layer; the arithmetic proof does not use the speculative quantum analogy.
- [Opus S156 longest-AP axis](https://github.com/eliottcassidy2000/math/commit/3a750de90a60e414f49e87babad60ed29740b2e5) emphasizes choosing a dilation-invariant stratification rather than a misleading fixed-window proxy. Here sorting by prime rather than treating whole periods as independent gives the exact dependency direction.
- [Session156 feedback-state spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S156.md) separates exact 7-divisible families from prime-quotient supply. This sieve acts on one explicit structural family and never claims prime quotient realization in others.
- [Peer dyadic Hensel slope clock](https://github.com/eliottcassidy2000/each-problem/commit/b2f65a071cc43249c799d24f5d0fd0e2704b91a0) has exact root lifts rather than a level cutoff. The three-adic W clock is particularly rigid because its two nonzero roots are literal rational halves; the ordinary odd-prime clocks are triangular across conductors.
