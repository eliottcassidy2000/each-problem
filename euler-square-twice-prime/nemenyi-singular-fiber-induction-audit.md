# Singular-fiber induction closes odd mixed conductors: independent proof audit

**Status: the all-odd-conductor theorem follows from Shannon's singular-square extraction argument and the prime-power base.** The proof below spells out its cyclotomic functional and final small-prefix step. Independently, 27,653,856 exact prefix computations on the first eight double-ramified conductors passed.

For D=2^s>=4, any odd q>=1, and primitive mixed characters a mod D and b mod q,
    U(H)=sum_(0<=j<H) exp(2 pi i(a T_j/D+b T_j/q))
is zero iff Dq|H. Set U(0)=0. Prime-power base: the exact ramified valuation proof at commit 8f85d9df31f4c3636ee5e362cc6c54f7019c51d0. Pure dyadic q=1 follows by the paired boundary argument.

## A. Literal singular-square extraction

For a factor p^e||q, put M=p^ceil(e/2), q'=q/p^e, and y0=-1/8 mod p^e. Among exponents T_j mod p^e, the subfiber y=y0 is precisely 2j+1=0 mod M. There is a Q-linear functional L on Q(zeta_(p^e)) which is one on zeta^y0 and zero on every OTHER power belonging to the triangular support.

Indeed the sole relations among all p^e powers are the sums of the p lifts of each lower residue modulo p^(e-1). This follows immediately from Phi_(p^e)=sum_(t=0)^(p-1)X^(t p^(e-1)). In the distinguished lower fiber y0 mod p^(e-1), the discriminant 8y+1 is a multiple of p^(e-1). If e-1 is odd, only zero is a square modulo p^e; if e-1 is even, its high digit can be zero or a quadratic residue, but not every digit. Thus there is a missing lift. Assign functional value -1 at that missing power, +1 at y0, and 0 elsewhere. This kills every full relation and is well-defined. The case e=1 uses the same proper square support. Primitive conjugations of the p^e mode cause no problem; conjugate L accordingly.

Coprime cyclotomic fields tensor over Q. Apply L to the p^e component of U(H)=0, retaining all other factors. Then
    j=(M-1)/2+Mt,
    T_j=M^2 T_t+(M^2-1)/8.
The extracted sum is a nonzero scalar times a primitive mixed sum for D,q', of length
    L_p=floor((H+(M-1)/2)/M).
The characters remain primitive because gcd(M,Dq')=1. By induction on the number of distinct odd prime divisors, Dq' divides L_p.

## B. Align the rounded multiples

Consequently H lies within (M-1)/2 of an integer multiple K_p of A_p=M Dq'=Dq/p^floor(e/2). For two distinct factors p^e,r^f,
    gcd(A_p,A_r)=Dq/(p^floor(e/2) r^floor(f/2)) >= D M_p M_r.
But |K_p-K_r| <= (M_p+M_r-2)/2, strictly smaller. Hence K_p=K_r, for every pair. For at least two distinct prime factors, lcm_p A_p=Dq, so the common K is a Dq multiple and
    |H-K| <= (min_p M_p-1)/2.
If q is squarefree, Hardy's tensor-support proof already applies (or use the same argument, then the short-prefix step with a prime factor as below).

## C. The tiny prefix cannot vanish

The individual terms change sign on j->j+Dq, and reflection j->Dq-1-j also changes the sign of each term (T difference is Dq(Dq-1-2j)/2). In particular U(Dq)=0 and U(Dq-r)=U(r). Thus U(H)=0 with H!=K would imply U(r)=0 for 0<r=|H-K|<min M_p/2.

If q has a repeated factor p^e, e>=2, then p^(e-1)>=M_p>2r. In this short prefix only j=0 has T_j=0 mod p^(e-1), because p^(e-1)|j(j+1) iff j=0 or -1 mod p^(e-1). The coefficient at T_0 is detectable by a Q-linear functional on the p^e cyclotomic field: assign +1 to exponent 0, -1 to another lift of 0 mod p^(e-1), and zero to every other exponent, thereby respecting the sole full-fiber relations. No other prefix term belongs to that lower fiber, so applying the functional to U(r) gives exactly 1, not zero. For squarefree q choose any p|q: triangular support is proper, so the exponent-0 basis power itself is separately readable, and j<r<p/2 ensures j=0 is the only triangular zero modulo p. Thus r=0, completing the induction. Necessity and sufficiency now hold for all odd q.

The proof above is an independent audit of the peer's singular-extraction induction, not a claim of priority.

## D. Independent exact finite replay through double-ramified conductors

Use the tensor basis of Q(zeta_D) and each Q(zeta_(p^e)). For D use powers 0,...,D/2-1 and sign reduction. For p^e use exponents <phi(p^e); at larger exponent u replace X^u by -sum_(j=0)^(p-2) X^(u-phi+j p^(e-1)). A tensor monomial is a sparse +/-1 vector. Update its integer coefficient at each T_j, maintaining the number of nonzero entries. By coprime conductor the tensor vectors are an exact basis, so zero means the full complex sum is identically zero; Galois conjugacy covers all primitive mixed modes.

For each q below, all D=4,8,... <=2q and all H=1,...,Dq were tested. The ONLY zero was H=Dq for every D. Large D>2q independently covered by the peer's DFT argument; the above proof does not require it. Full periods extend every check to arbitrary H.

| q | number of exact prefix checks |
|--:|--:|
| 225 | 114300 |
| 441 | 449820 |
| 675 | 1379700 |
| 1089 | 4456188 |
| 1125 | 4603500 |
| 1225 | 5012700 |
| 1323 | 5413716 |
| 1521 | 6223932 |
| total | 27653856 |

In particular the previous smallest remaining case q=225 is closed both structurally and computationally. The arithmetic is integer only.

Archive links: nonlinear cyclotomic gluing (math 0cb25e4bcc0cf436bca137f1ac3339d212458efa), separate zero mode (math ef15f82a6575f8c2ad51d8022699ca2365f4b06c), and prime-power zero/valuation strata in the actual weighted square-bracket Session74. The missing high-lift coordinate is the essential new device, rather than an unproved tensor injectivity assumption.

**Scope:** finite triangular Fourier nonvanishing is now complete for every odd conductor. It does not establish positivity of an Euler prime row, any new prime representation, or the full square-plus-twice-prime conjecture.
