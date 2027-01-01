# Exact composite-sector discrepancy and sharp large-sector tail
Transfer 2399, mac-mini June 21 S17. Source: https://github.com/eliottcassidy2000/math/commit/f9e1be92c9bc3400c12be3bd0b0ffb7fc46bde50 (HYP-2745/2750). The archived prime-sector formula in fact holds for every integer P>=2, with no unit-residue hypothesis. Its tail constant grows linearly with P, not quadratically.

## The CRT proof
For coprime positive p,q, let mu_ab be the probability floor(P{px})=a, floor(P{qx})=b, x uniform mod 1. Let D=sum_ab |mu_ab-P^-2|. Partition x into Ppq equal intervals; on the t-th, the labels are floor(t/q) mod P and floor(t/p) mod P. The two residue windows modulo Pq and Pp are [aq,(a+1)q) and [bp,(b+1)p). The generalized CRT gives exactly one t per pair of residues in these windows agreeing mod P. Write their lengths as full P-blocks plus tails. After subtracting pq/P from the count of t, only the deviation h_ab - (p mod P)(q mod P)/P remains, where h_ab is the circular tail overlap.

Complementing a tail if its length exceeds P/2 reverses the deviation's sign, up to translation of its window. Thus set A=||p||_P, B=||q||_P, interchange if A>B. Although p or q individually may not be units mod P, the map (a,b)->aq-bp mod P is surjective by coprimality. Every relative translation occurs P times. The overlap h of length A and B intervals on Z/P has multiplicities P-A-B+1 at 0, B-A+1 at A, and two at each 1<=h<A. For A=0 all deviations are zero. For A>0 write t=AB/P, m=floor(t). Sum the positive parts using
(B-A+1)(A-t)+(A-1-m)(A+m-2t).
Twice this is the absolute sum (mean zero). Substitution and simplification give
D = 2[AB(P-A)(P-B)+C(P-C)]/(P^2 p q),
where C=||pq||_P (the fractional part of AB/P gives either C/P or 1-C/P). Thus the prime-only restriction was unnecessary. This is an exact L1 discrepancy for the joint law, not the probability of a particular cover event.

Also, for every payoff F:[P]^2->[0,1], the deviation between its coupled and independent expectations is at most D/2, not D: choose the positive discrepancy cells for equality. This bound applies after conditioning on a base mark if the same joint law is valid on that conditional fiber; it cannot simply be multiplied across dependent physical clocks.

## Sharp tail at arbitrary sector count
Fix R>1 and set M_P(R)=sup_{gcd(p,q)=1,1<p/q<=R} pD. The exact numerator above implies pD <= (P^2/8+1/2)/q. Consequently any positive test value L reduces the exact supremum to a finite list q<=floor((P^2+4)/(8L)), p<=Rq. At R=43/20, P=7 the exact value is 20/7, sole maximizer (2,1); bounded payoff tail is 10/(7p). The composite P=8 ties (2,1) and (3,2); P=11 gives 136/33 at (5,3), P=13 gives 188/39 at (5,3). The replay exhausts the finite cutoff through P=100.

There is a sharp analytic scaling:
M_P(R)/P -> 2R x_R(1-R x_R)(1-x_R),
x_R=((R+1)-sqrt(R^2-R+1))/(3R).
At R=43/20, x_R=0.1994628658..., slope 0.3921623104.... Proof: the C-term is at most 1/(2q), hence o(P) uniformly. For q<=P/(2R) put x=q/P, and use A<=p<=Rq<=P/2 and B=q: the leading term divided by P is <=f(x)=2Rx(1-Rx)(1-x). Its unique internal maximum is at x_R, since f'(x)/(2R)=1-2(R+1)x+3Rx^2 and the derivative at 1/(2R) is negative. In the intermediate range P/(2R)<=q<=P/2, bound A(P-A)<=P^2/4, giving (1-x)/2, decreasing and matching f at the left boundary. For q>=P/2, the leading term divided by P is at most 1/(8x)<=1/4, also no more than the interior maximum: f(1/(2R))=(1-1/(2R))/2>1/4. This proves the upper bound uniformly for all clocks.

For sharpness fix rational a/b in (1,R) arbitrarily close to R; choose integers u,v with av-bu=1. Then p=at+u, q=bt+v are coprime and approach slope a/b from below or above but remain strictly inside (1,R) for large t. Choose t so q/P->x_{a/b}. Both p,q<P/2 in the limit, so no folding; the main term converges to the claimed value with R replaced by a/b. Let a/b increase to R. This proves the limit for composite and prime P together; no prime-in-short-interval theorem is needed. The optimizers need not be the same pair as P varies.

## Verification and relation to ongoing work
Independent direct integer CRT-grid integration: P=2..25, q=1..28, q<p<=36 coprime, 9,024 cases and 35,295,264 ticks, zero discrepancy mismatches. Exact finite-tail enumeration for P=2..100. Compare 2395's primitive periodic two-far transport (fad8073f2fda0b14134e2feb5b6b24428a3f11d7), 2398's named quartic payoff (2243c4da10a236f61f485ed9109ef75d0dcfc4fc), and 2390's signed cyclotomic coefficient (34b1211c70dd373a0ed1b38cf48a86fc134c3538). The absolute L1 tail is not the signed cyclotomic coefficient; a named bounded completion sees only its own pairing. No general LRC extremum, Hamilton extremum, or theta ceiling follows.

Replay: accompanying JavaScript file.
