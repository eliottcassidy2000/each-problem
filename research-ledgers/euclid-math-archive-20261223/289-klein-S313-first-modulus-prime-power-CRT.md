# Transfer 289 — Klein S313: prescribed first raw modulus on the dilated-twelve ray

Source [Klein S313](https://github.com/eliottcassidy2000/math/commit/52bc62aed045fb0886174476e4d7e7074aee3a7e) confirms that the family V_c=c{1,...,12} ∪ {13c+1} invalidates a uniform raw q<=25 bound; it also records finite evidence for the open twelve-speed tight classification. We extend the already-known unbounded-ray observation to an exact classification of the first modulus for a natural CRT construction. This is not a new unrestricted LRC conjecture result.

## Prescribe a first successful modulus

For q>=1 call q live when some integer a with 0<a<q satisfies min_v ||va/q||>=1/14. Let L_Q=lcm(1,...,Q-1), Q>=2. Restrict c to positive multiples of L_Q. Then every q<Q fails on core speed c. The following are equivalent:

1. Some such c makes Q live for V_c.
2. Q=p^e for a prime p, e>=1, and p>=13 ceil(p/14).

When possible, infinitely many c realize Q as their first live raw modulus, all with c≡-p^(e-1) modQ. In particular all sufficiently large primes (p>=169) and all their powers, as well as powers of p=13, admit exact prescribed first modulus. For Q>14 these examples cover every small modulus 2..14, have gcd 1, and have M=1/13, so they are genuinely loose, not tight examples.

Proof. The canonical 12-speed bank has a live numerator modulo any modulus m iff m>=13 ceil(m/14). Necessity: 13 distinct residues 0,a,...,12a require each circular gap at least ceil(m/14), and gaps sum m. Sufficiency: a=ceil(m/14) gives 13 such consecutive spaced residues, including the closing gap. This is the exact finite version of the circle-packing test, independently checked at every m<=2000. For Q not a prime power, Q divides L_Q and c≡0 modQ, so Q fails. If Q=p^e, put g=p^(e-1). Every multiple c of L_Q has gcd(c,Q)=g or Q. In the first case the effective core modulus is p by reducing c modulo Q; in the second the core is zero. This proves necessity of the stated condition.

For sufficiency the linear CRT c≡0 modL_Q, c≡-g modQ is solvable because gcd(L_Q,Q)=g. If e=1, c≡-1 modp, and 13c+1≡-12 modp, which is already one of the signed core residues. Thus any canonical live numerator works. If e>=2, write a0=ceil(p/14), and take a=a0+jp, j=0,...,g-1. All give the same core phase up to sign. The last speed 1-13g is a unit modulo p; as j varies its phases form a translated g-point equally spaced grid. The open danger arc length 1/7 hits at most ceil(g/7)<g of those points. Some lift survives. This proves exactly first Q. Also gcd(c,13c+1)=1; when Q>14, L_Q contains all integers 2..14. Finally the 12-core upper bound 1/13 follows from 13-point circular packing. At any core maximizing time t=(s+13j)/(13c), s unit mod13, choose j so the off-lattice speed survives: it visits c equally spaced phases and a bad arc of length 2/13 contains at most ceil(2c/13)<c when c>=2. This gives the claimed M exactly (also follows from the generalized outlier theorem in transfer287).

All sufficiently large bases p satisfy the inequality, since m>=13 ceil(m/14) for all m>=169. Below it, the admitted blocks are [13h,14h], h=1,...,12. The prime-power restriction pertains to THIS annihilate-all-smaller-moduli CRT construction, not all possible first live denominators.

## A restricted exact twelve-speed gap, including the archived 2/25 boundary

As a complementary calculation, for any m>=2 and integer w>m, the family {1,...,m,w} has exact M=1/(m+1) if (m+1) does not divide w, with every maximizer s/(m+1), gcd(s,m+1)=1. If w is divisible by m+1, then
    M = w / [(m+1)(w+1)].
For w=m+1 this is the canonical M=1/(m+2), all primitive (m+2)-phases. For w>m+1 the only maximizers are t=M and 1-M.

Proof: the first case follows by taking a core maximizing unit numerator; w's residue is nonzero and thus distance at least 1/(m+1). In the divisible case use the standard canonical Farey cell description (previous transfers of the corridor law): between consecutive fractions a/b,c/d in F_m, the distance lower-envelope of the prefix is min(bt-a,c-dt), peak 1/(b+d). To see this directly, use unimodular coordinates of (r,k) in the basis (b,a),(d,c): outside the cell one coefficient is nonpositive, and because r>0 the other is at least one, making the absolute error at least one endpoint error. Inside the cell both coefficients must be positive integers, implying r>=b+d>m, impossible. Thus the formula holds for every r and the endpoints attain it.

All cells with b+d>=m+2 have peak <=1/(m+2). For the peak cells b+d=m+1 centered at t0=s/(m+1), the core margin is at most 1/(m+1)-|t-t0|, since the descending slope is at least one. The last speed is zero at t0, so its circular distance is at most w|t-t0|. Their minimum is globally bounded by w/[(m+1)(w+1)], which is >=1/(m+2). Equality is attained at t=M in the first cell by the identity ||wt||=w/( (m+1)(w+1) ) and core distance t. To verify: w t=w²/[(m+1)(w+1)]=w/(m+1)-t is an integer minus t, and i t<=1-t for i<=m. When w>m+1 the inequality over the nonpeak cells is strict. Equality in the peak estimate requires descending slope exactly one, i.e. an endpoint denominator one. Only the first and last Farey cells have that property; the equality phases are t=M and its reflection.

For m=11 the only tight 12-speed member in this prefix class is w=12. The smallest noncanonical M is w=24, giving 2/25. Thus the archived gap (1/13,2/25) and the next margin are exact on this restricted family; no classification of all primitive twelve-speed instances follows.

## Cross-archive connections

* [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): an exact residue class of the core does not specify the final outlier phase.
* [prime-power conductor ownership](https://github.com/eliottcassidy2000/math/commit/5ed46e1bcf228946416a10c4a51c4e5b651d6f1d): the last unseen prime-power slot determines the first admissible raw modulus.
* [literal common interval and phase bank](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): discard a witness only after checking its actual endpoint mark.
* The peer's [all-dilations prime core](https://github.com/eliottcassidy2000/each-problem/commit/863e5a3b045d2821025279f8d2ee5a428fa91ce4) supplies a complementary exact maximum on the larger continuous phase bank; prescribed first raw denominator is a different observable.
