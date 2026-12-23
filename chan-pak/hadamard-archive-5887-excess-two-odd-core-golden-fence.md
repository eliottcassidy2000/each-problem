# The excess-two odd core has an Euler gate and a sharp prime-square finite fence

Archive rotation 5887. Source [19,20,21 aliquot tournament](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nineteen_twenty_twentyone_aliquot_tournament_20261208/README.md) gives the exact inverse Mersenne-coordinate guard for even sigma(n)=2n+2. Adjacent [Neményi three-run inverse deck](hadamard-archive-5886-isothermal-run-balance-deletion-reconstruction.md) and [odd polygon golden trace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_polygon_golden_trace_compiler_20261208/README.md) suggest imposing a literal factor/height fence rather than just matching the constant 21. Here we derive new restrictions and a complete finite-range classification of the odd core p*q^(2f), while leaving the general excess-two and Chan–Pak questions open.

Write n=2^a m, a>=1,m odd, M=2^(a+1)-1. Let s(m)=sigma(m)-m. The source relation is
       M sigma(m)=(M+1)m+2,   equivalently m+2=M s(m).

## Exact multiplicity restrictions for every even excess-two source

Since n even, sigma(n)=2n+2 has 2-adic valuation exactly one. M is odd, so v2 sigma(m)=1. Each odd-prime-power sigma(p^e) is odd iff e even, and for e odd its 2-adic valuation is v2(p+1)+v2(e+1)-1 (by the factorization/binomial lifting for odd powers). Thus EXACTLY ONE prime exponent in m is odd, and both that prime and its exponent are 1 mod4. Equivalently
       m=p^(4k+1) z², p=1 mod4, p not dividing z.
This is a necessary Euler-like shape, not the odd-perfect-number conjecture. In particular the user's distinct-prime p²qr exponent pattern has two odd slots and cannot be the odd core here; replacing one by a square is forced rather than a preference.

For a single-prime core p^e, the guard solves
       M=(p-1)+3(p-1)/(p^e-1).
For e>=2 the positive fraction is <1, impossible for integer M; e=1 gives p=M-2, the source's known prime-core rail (with primality guard). Also if m=pq for distinct odd primes, then
       (p-M)(q-M)=M²+M-2=(M-1)(M+2).
The left side is divisible by four while the right has v2=1, a direct contradiction. The first allowable TWO-distinct-prime pattern with odd exponent one is p*q^2; the following argument actually excludes all higher even powers on this particular branch.

## An exact finite fence for m=p*q^(2f), p,q distinct odd primes

Put e=2f>=2, R=(q^e-1)/(q-1), D=q^e-MR. The guard implies
       p D=M(q^e+R)-2,
so D>0 (numerator positive), hence q>M and in fact q>=M+2. Rearranging gives
       p[q^e-MR]-M[q^e+R]=-2,
       (p-M)D=M(M+1)R-2.
Thus p>M. Since q^e=1 and R=0 mod q+1, p≡M-2 mod q+1. Write p=M-2+k(q+1), integer k>=1. Put W=R/(q+1)=sum_(j=0)^(f-1) q^(2j). Then D=1+(q+1)(q-1-M)W, and substituting into the preceding identity yields
       k D=W[M(M-1)+2(q-1)].
D is odd, so v2(k)=1+v2(W)>=1: in particular k is even. Consequently p-M>=2q.

Now multiply the original sigma identity by q-1:
       q^e [M q-p(q-1-M)] = M(p+1)+2(q-1).
The bracket is a positive integer. It follows that p<M q/(q-1-M)<=M²+2M. Since q>=M+2, the right side is <M(M+1)²+2(q-1)<q^4. Therefore e<4, and even e>=2 gives **f=1**. This is an all-order exclusion for the entire p*q^(even exponent >=4) branch. It does not exclude p^(4k+1)q^(2f) with k>=1 or cores with three or more primes.

For the remaining square exponent, the exact inverse is
       p=[M(q²+q+1)-2]/[q²-M(q+1)],
       k[q²-M(q+1)]=M(M-1)+2(q-1).
Since k>=2, one obtains the positive quadratic bound
       q²-(M+1)q-(M²+M-2)/2<=0.
As M grows, q/M is at most (1+sqrt(3))/2+o(1). (Without parity on k the corresponding bound is the golden ratio.) Thus there is a genuinely narrow finite interval even though nothing in the original guard bounded the prime directly. With e=2, W=1, v2(k)=1 exactly.

## The dyadic discriminant sharpens the asymptotic fence

Write k=2u, u odd. Solving the preceding quadratic in q gives necessary square discriminant after division by four:
       Delta'=u(u+2)M²+4u² M+1-4u.
At M≡-1 mod 2^(a+1), Delta' ≡ (u+1)(1-3u) mod2^(a+1). For a>=11 this is a square test mod4096. The exact 31 odd u in 1,3,...,61 all fail: check the full set {r² mod4096:0<=r<4096}. Thus k>=126 at every a>=11 on this branch. The resulting refined bound
       126[q²-M(q+1)] <= M(M-1)+2(q-1)
gives q/M at most (1+sqrt(1+4/126))/2 + o(1), approximately 1.007875. This is a finite initial residue obstruction elevated to all a in its scope, not an all-order exclusion. Higher u have 2-adic permitted patterns (for instance u=63, valuation 8 and odd normalized part congruent1 mod8): a deeper recurrence must use more than this one discriminant residue test.

## Complete exact finite sweep and actual tournament witness

For a=1,...,26 take odd q starting at M+2, ending when k_min[q²-M(q+1)]>M(M-1)+2(q-1), using k_min=2 up to a=10 and k_min=126 thereafter. The left-minus-right polynomial is strictly increasing throughout that range; no q beyond the cutoff qualifies. Test the exact integer divisibility for p above, without even filtering on q's primality first. **1,057,629** candidates, and exactly ONE integer p candidate: a=1,p=13,q=5. These are both prime and n=650=2*13*25 indeed has sigma=3*14*31=1302=2n+2. Every other a<=26 is empty for this odd-core family. The giant dyadic sizes do not require a brute n sweep. This is a finite exponent result, not a proof that the branch has no higher-a solutions.

At 650 the half-sigma read is 651=3*7*31, and the earlier forbidden 21 product can be multiplied by 31 to regain a genuine tournament count. An explicit 8-vertex out-neighbor bitmask witness is
        [54,204,168,97,78,146,37,89]
on 0,...,7 (bit j means i->j). All pairs define exactly one orientation and no loop. Direct independent enumeration of all 8!=40320 vertex orders and subset-path DP each count **651** actual Hamilton paths. Thus this first admissible two-prime odd-core specimen has a legitimate tournament image, without pretending the other three digon-square corners become tournaments or treating the formal near-perfect rail as an exhaustive count selector.

## Links and next problem

The p^2qr coefficient gate connects directly to the archived parity division for odd divisors; the [signed Moore opposing Smith module](../moore-degree-57/hadamard-archive-5883-opposite-shift-smith-gluing.md) and the [coordinate-limited signed schedule banks](../collatz/hadamard-archive-5884-forbidden-ternary-slot-signed-schedule.md) each price a physically named missing direction, here the odd-core valuation and the q+1 residue. The narrower golden-type bound relates to the prior golden recurrence and prime-wheel clock, but follows from an actual Diophantine rearrangement. A direct next attack is to combine the discriminant congruence with Pell-height and actual prime-factor constraints to eliminate higher a, or extend exponent k of the special p to 5,9,...; no user decision needed. The unrestricted excess-two inputs and the full Chan–Pak conjecture remain open.
