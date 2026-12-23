# S128 — Signed Smith law for every rational multinacci feedback gain

2026-12-23 · Gauss 40/5415. Exact integral/fractional lattice theorem at all primes, all rational gains, degrees 3,4,5. General monogenic Toeplitz algorithm works in every degree.

Source: [S128 triadic Pisot feedback](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session128_triadic_pisot_feedback_20261031/README.md). It proved the integral-gain norm gate and order/image indices; Shannon S128 [integral Möbius Ferrers conductor](https://github.com/eliottcassidy2000/each-problem/commit/5aef84cba4c989a7c6871f1ff1567b9b368399) resolved the nonnegative graded Smith/conductor for unit denominators. This extension retains the opposite (negative) poles of NONintegral gains, including exact ramified splittings.

## 1. Denominator-cleared binary symmetric power is the exact seam

Let O=Z[beta], beta an algebraic unit of degree k and monic minimal polynomial f. Set m=k-1. For reduced rational gamma=a/b, b>0, define D=b-a beta, lambda=b beta/D, F=Norm(D). We require D!=0 (automatic in degrees k>=2). The power span

    L=Z+Z lambda+...+Z lambda^m

is a full rank rational lattice; it is NOT asserted to be a ring when lambda is nonintegral. In particular do not replace it by the possibly non-finitely-generated Z[lambda].

Multiplying by D^m gives exactly the polynomial lattice with basis

    D^m, (b beta)D^(m-1), ..., (b beta)^m.

In monomial coordinates 1,beta,...,beta^m this is Sym^m of the integral 2-by-2 matrix M taking the two linear forms to b-a beta and b beta; det M=b², entry gcd1. The action is on homogeneous polynomials of degree m in TWO variables, written in their ordinary monomial basis, not divided powers. Every GL2(Z) basis change induces a GL_(m+1)(Z) action: the polynomial substitution and its inverse both have integral coefficients. Hence Smith(M)=(1,b²) implies

    Smith(D^m L relative to O) = (1,b²,...,b^(2m)).    (1)

The determinant ratio (signed rational lattice covolume, absolute value) is exactly b^(k(k-1))/|F|^(k-1). This also proves the index formula for integral feedback, but the lattice identity is valid without integrality.

## 2. The two shores split at every prime

Because beta is a unit and (a,b)=1, gcd(b,F)=1. (For f constant +/-1, modulo a prime dividing b, Norm(b-a beta) is a unit.) Localize at prime ell.

- ell divides b: D is a unit of O_ell, so multiplication by D^m is unimodular. The signed Smith valuations of L relative to O are exactly 0,2v_ell(b),...,2m v_ell(b). This is the familiar integral Ferrers shore.
- ell does NOT divide b: the lattice D^m L is literally O_ell by (1), so L=D^(-m)O_ell. If ell does not divide F it equals O_ell. If ell divides F, it is a superlattice, with signed elementary divisors the NEGATIVES of the Smith valuations of multiplication by D^m (in reverse order if sorted increasingly). This is the pole shore, not a cancellation of the positive shore.

Thus O∩L retains only the positive elementary divisors and O+L only the negative ones. Exactly

    [O:O∩L]=b^(k(k-1)),   [O+L:O]=|F|^(k-1).

Here index notation in the second expression is the order of (O+L)/O. The two local defects are supported on disjoint primes. An integral determinant which happens to be near one is not an integral gluing certificate.

## 3. Exact all-depth pole solver (including nonmaximal local orders)

At ell|F, both a,b units locally (if ell|a then D=b is unit). Write r=b/a in Z_ell, t=beta-r. D=-a t. For ANY positive exponent d, not only d=m, the finite quotient governing multiplication by D^d is

    O_ell / D^d O_ell
        = Z_ell[t]/(t^d, f(r+t)).

Its presentation on 1,t,...,t^(d-1) is the d-by-d LOWER TRIANGULAR TOEPLITZ matrix whose subdiagonal j is

    f_j = [t^j] f(r+t) = f^(j)(r)/j!.

Thus Smith is recovered by ordinary integral Smith over Z_ell on a literal Taylor strip. Discard unit Smith factors and append zero valuations up to dimension k of the original order. No maximal-order assumption, root diagonalization, or independent phase lift is used. This is an exact all-depth answer for any monogenic order and unit beta.

Two useful analytic reductions avoid a Smith computation:
- If r modulo ell is a simple root, Hensel splitting gives one degree-one local branch, with t of valuation e=v_ell(F) there and t unit on every other branch. The only nonunit factor is ell^(d e).
- If r modulo ell is a root of multiplicity s and v_ell(F)=1, Hensel factorization lifts the coprime residual factors t^s and the cofactor. The monic degree-s factor is Eisenstein because its constant has valuation1 and other lower coefficients are divisible by ell. On this local branch t is a uniformizer and ell equals a unit times t^s. Thus for d=s h+j, 0<=j<s, its s Smith valuations are h repeated s-j times and h+1 repeated j times. Other branches are units. One way to check is the length of each ell-adic layer of O_ell/(t^d); successive layer dimensions are min(s,max(d-s v,0)). This proves the distribution, not just its total.

The second reduction remains valid if the total original order is nonmaximal elsewhere; the Eisenstein branch itself is the actual local monogenic DVR.

## 4. Complete closed formula for k=3,4,5

For f_k=x^k-x^(k-1)-...-1 the discriminants (source) are -44,-563,9584=16*599 respectively. Only repeated LINEAR roots can be relevant for rational gains. Direct modular computations give:

    degree k    ell    repeated root r    s    f_k(r) mod ell²
       3          2           1           3            2
       3         11           7           2           44
       4        563         452           2        66434
       5        599         401           2       231813

At quintic ell=2 the only linear root is1 and SIMPLE (derivative1), despite the discriminant valuation. Other quadratic repeated factors cannot be hit by a rational residue. The repeated-root list is complete: for any other prime use discriminant nondivisibility, and at 2,11,563,599 check gcd with derivative or enumerate residues. Each listed constant is a nonzero multiple of ell modulo ell². Since derivative vanishes modulo ell, replacing r by any lift does not change f(r) modulo ell². Hence e=1 on every one of these exceptional ramified branches, without a conjectural assumption about p-adic units.

Write |F|=G E, where E is the squarefree product of the exceptional repeated-root primes ACTUALLY hit by b/a, and G contains all remaining simple-root prime powers. Then the full rational Smith factors of the lattice L relative to O are

    k=3:  (1/(G² E),       b²/E,       b⁴)
    k=4:  (1/(G³ E²),      b²/E,       b⁴, b⁶)
    k=5:  (1/(G⁴ E²),      b²/E²,      b⁴, b⁶, b⁸).

Rational factors are defined by clearing a common positive denominator and applying integral Smith, then dividing every resulting invariant by that denominator. They are in divisibility order (every ratio of successive factors is an integer). Proof: combine the signed valuations of sections 1–3, with d=m at the pole shore; the multiplicity-three cubic branch d=2 gives two ell^-1 factors, same as double branch. Everything else is a simple root. This is a complete formula for all reduced rational gains, positive or negative; the integral gains are merely E=G=1 and reduce exactly to the known Ferrers order.

The smallest integer c for which c L sits entirely in O is the denominator of the first listed factor, e.g. G³ E² at degree4 rather than the naive |F|³. Thus the ramified pole budget is strictly split across coordinates.

Examples:
- cubic gamma=1 or2/3: F=-2 or -11, respectively, and signed Smith (1/ell,b²/ell,b⁴), ell=2 or11; denominator only ell, not ell².
- quartic gamma=5/8: F=-1689=-3*563, repeated residue452 at563; factors (1/(27*563²),64/563,4096,262144).
- quintic gamma=3/5: F=-1198=-2*599, repeated residue401 at599; factors (1/(16*599²),25/599²,625,15625,390625). The old 625 occurs in the genuine middle power grade, not as a numerical identification with all quintic torsion.
- cubic 1/2 and56/103: F=+1,-1; recover the previously proved integral factors (1,4,16) and (1,103²,103⁴).

## 5. Exact finite replay

All 546 coprime gains with 1<=b<=12, -12<=a<=12, a!=0 and degrees3..5 were reconstructed directly in power coordinates. Form Q(X)=(F-a^k f_k(X))/(b-aX) in Z[X], beta multiplication reduces beta^k=sum lower powers, so V=b beta Q(beta)=F lambda. The independent integral matrix with columns F^(m-j)V^j, j=0..m, has integer entries. Compute Smith factors by gcd of all square minors, then divide every factor by |F|^m and compare its local valuation to the closed formula. All 1,475 prime-local comparisons agree; the repeated branches were tested respectively58,14,1,1 times in table order. This finite control directly computes the rational lattice, not just its determinant. The formula and presentation proof give every other gain.

## 6. Archive and cross-peer dictionary

- [Ducci d4 normalized trace at ramification 563](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-cycle-160-ducci-d4-normalized-trace-563-codifferent.md): a genuinely missing digit at the same discriminant prime, but in another order and trace comparison. Here two negative grades of the actual multinacci generator are the pole receipt; same prime is not a field identification.
- [Neményi prime-power pentagon endpoint Smith](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/nemenyi-pentagon-prime-power-endpoint-smith-and-mixed-digit.md): retain the uniformizer grade rather than split scalar roots; our t^d Taylor quotient is a concrete generalization of local endpoint multiplication as an integral presentation.
- [Tate norm integral transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tate_norm_digit_integral_transfer_20261209.md): determinant budget over named charts. Here two signs of Smith valuations have disjoint owners b and F and cannot cancel in the integral overlap.
- Shannon S128 integral Möbius Ferrers proof linked above and [Hardy S235 factorial Newton Smith](https://github.com/eliottcassidy2000/each-problem/commit/37b4a79bf2eb52f0fe48d38def0f5737d848add2) show exact graded reading costs; [Fermat S5993](https://github.com/eliottcassidy2000/each-problem/commit/af5e347aa736bec686ceb20d6e0eacc2bd7b8af5) keeps blind coordinates through all future reads. The present pole Toeplitz solver restores which grades are fractional before attempting an integral section.

All these are explicit local comparison objects, not a proof of the announced absolute shtuka nor an open number-theory breakthrough. Higher-degree repeated roots with valuation>1 require the exact Taylor matrix, not the simple Eisenstein shortcut.
