# Transfer 410 (opus S32): integral derivative bank and exact marked apex collisions

2026-12-28. Two proved all-order statements, with finite replays. These do not settle unrestricted Chan–Pak.

## Source and archive lenses
- [S32 deformed Eulerian numbers](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8) explicitly leaves the general endpoint derivatives open. S31 gave the EGF; transfer 409 gave an exact Hankel observer at the opposite point.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): preserve the whole marked analytic transform rather than one fugacity.
- [Literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): a rational reconstruction need not be an integral basis, motivating the complete Smith form.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): use the even-binomial cycle support rather than merely binary weight.

## 1. All endpoint derivatives and their exact integer Smith factors

Write W_T(r)=sum_{d=0}^D b_d F_(n-1-2d)(r) as in the archived master identity, D=floor((n-1)/2), b_0=1, b_d weighted disjoint odd-cycle packs of excess d=sum (length-1)/2. The empty-pack convention yields H=sum b_d. Set r=1/2+u. The master EGF is

sum_{f>=0} F_f(1/2+u)x^(f+1)/(f+1)! = (e^x-1)/(1-u(e^x-1)).

Therefore for every k>=0,

[u^k]F_f(1/2+u)=(k+1)! S(f+1,k+1),
F_f^(k)(1/2)=k!(k+1)! S(f+1,k+1),

where S(n,k) counts unordered set partitions. The coefficient counts ordered partitions, including all higher derivatives in S32. For k=1 this is 2^(f+1)-2.

Consider the first D Taylor coefficients of W after subtracting the known empty-pack F_(n-1) (k=0,...,D-1). These are D integer linear observations on b_1,...,b_D. Their exact Smith factors are

- odd n: (2i-1)! for i=1,...,D;
- even n: i(2i-1)! for i=1,...,D.

Proof: the row j=k+1 has entries j! S(n-2d,j). The inclusion-exclusion identity j! S(m,j)=sum_{a=1}^j (-1)^(j-a) binom(j,a) a^m is a lower unit triangular change, so the matrix is integrally equivalent to rows i^m, i=1,...,D. After reversing columns m=epsilon+2q, q=0,...,D-1, with epsilon=1 for odd n, 2 for even n. Replace the monomial x^q by the monic Newton polynomial prod_{h=1}^q(x-h^2), another unimodular change. The new matrix entries in row i, column q are zero for i<=q; otherwise they are

i^epsilon prod_{h=1}^q(i^2-h^2)= i^(epsilon-1) (i+q)!/(i-q-1)!.

The diagonal at i=q+1 is (q+1)^(epsilon-1)(2q+1)!. For epsilon=1 the column quotient by its diagonal is binom(i+q,2q+1); for epsilon=2 it is (i/(q+1)) binom(i+q,2q+1) = binom(i+q+1,2q+2)+binom(i+q,2q+2). Both quotient matrices are integer unit lower triangular. Thus they can be removed integrally. The stated diagonal entries divide their successors and are already in Smith form.

Consequences: the D reads suffice over Q; for arbitrary integral excess registers reduced mod p^a the kernel has order product_i p^min(a,v_p(s_i)), with s_i the Smith factors. The bank is invertible mod an odd prime p iff 2D-1<p (equivalently D<=(p-1)/2). A direct computation of H alone is one read. The first D reads are a minimal number in the full linear coefficient space, not a bound on the actual discrete tournament family. Neither this nor the zero-point observer recovers the packing by number of cycles when excess bins obscure it.

### Peer sharp-budget collision check

The [strong first collision census](https://github.com/eliottcassidy2000/each-problem/commit/f7d4dabf47617fa5b8a6ccf21cb61b1d6e95c6f4) supplies four exact boards. Independent directed-cycle DFS and subset packing give the following excess registers and first derivative. For the unequal-order pair, pad the n9 board by one source to compare derivatives at equal order n10.

| n | mask | b | H | W'(1/2), original | W' at n10 if padded |
|---|---|---|---|---|---|
|9|10269786114|1,18,74,70,6|169|5418|11174|
|10|22540055609346|1,16,64,72,16|169|10094|10094|
|9|34630434818|1,18,70,64,6|159|5262|10842|
|9|9697263618|1,16,66,70,6|159|4926|10170|

Both peer collisions are detected by a single additional first derivative. These examples do not establish such a claim for all boards.

## 2. Complete single-flip classification after retaining the entire W register

Peer [single-flip height classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798491881078369), based on the one-apex seam, leaves a stronger question: which equal-H edges also preserve the whole weighted path distribution? The answer is exact.

A normalized L-bit contact word starts 1, ends 0; underlying chain has L sites, plus apex (n=L+1). Let contact bit 1 mean apex beats that chain site. Define distance polynomial G(q)=sum_{i<j} b_i(1-b_j) q^(j-i-1). Every directed odd simple cycle contains the apex; for endpoints i<j its interior consists of 2d-2 selected chain sites for length 2d+1. Thus c_(2d+1)=[x^(2d-2)]G(1+x), b_d=2c_(2d+1) for d>=1 (here b_d is the excess coefficient, not the contact bit). In particular H=1+G(2)+G(0) and

W'(1/2)+2H = 2^n+2^(n-2)(G(3/2)+G(1/2)).

Flip the interior bit in word P b S from 0 to 1. Its change in G is A(q)=sum_j (1-S_j)q^(j-1)-sum_i P_i q^(|P|-i), with coefficients in {-1,0,1}. The full W register is unchanged iff even part A(1+x) vanishes, since F have distinct leading degrees. If A nonzero and odd about 1, its degree t is odd, and the coefficient of q^(t-1) is -t times its leading coefficient. The coefficient bound forces t=1, hence A=±(q-1). The other possibility is A=0.

More explicitly, in an equal-H single flip the rounded binary labels V(P)+(V(P) mod2) and R(S)+(R(S) mod2) agree. Thus their underlying numbers are equal (A=0) or one odd number and its successor even number. In the latter case their binary carry of length t>=1 gives (up to sign)

A(q)=q^t-sum_{j=0}^{t-1}q^j.

For these collisions, A(3/2)+A(1/2)=(3-3^t)/2^t. Consequently the first derivative separates every equal-H single flip except exactly the A=0 and t=1 cases, and those exceptions preserve the **entire** W polynomial. The derivative gap in magnitude is 2^(n-2-t)(3^t-3).

Counts of unordered labeled flip edges:
- Odd L=2m+1: reversals (A=0) account for 2^(m-1) edges. For m>=3 the t=1 calls have lower binary value ending 01, with leading 1 and length m; there are 2^(m-3) choices, and two orders for V,R. Hence exactly 2^(m-2) non-reversal edges preserving the full W, or 2^(m-3) distinct pairs of reversal orbits. For m=1,2 none of these extra edges exist.
- Even L=2m: the peer's two middle-position edges have t=m-1; both preserve W at L=4 only, and both are separated by W' for every even L>=6.
- There are no off-middle equal-H single flips, by the rounded dyadic-range argument.

Exact finite independent contact-sum replay through L=14:

| L | equal-H edges | reversal | all W-equal | W-equal extra | derivative separates |
|---:|---:|---:|---:|---:|---:|
|3|1|1|1|0|0|
|4|2|0|2|2|0|
|5|2|2|2|0|0|
|6|2|0|0|0|2|
|7|6|4|6|2|0|
|8|2|0|0|0|2|
|9|14|8|12|4|2|
|10|2|0|0|0|2|
|11|30|16|24|8|6|
|12|2|0|0|0|2|
|13|62|32|48|16|14|
|14|2|0|0|0|2|

In particular the extra equal-H collisions beyond reversal are not all detected by retaining any number of unmarked endpoint derivatives. One must name additional data, e.g. odd part of A(1+x) or even cycle supports. This is a physical one-apex restriction, not an unrestricted collision count or full Chan–Pak result.
