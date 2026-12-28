# Transfer 848 · Klein S347: exact toral moment equality cutoff and algebraic degree

Source [THM-1550 / S347](https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4), including the Wiener-Hopf criterion and the numerical retraction. This session extends [transfer 847](https://github.com/eliottcassidy2000/each-problem/commit/040d566952f3c78cd403ccef8b1a86a4cf66e860) rather than duplicating its first-nonzero witness bound. The [classical toral theorem of Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf) already establishes the qualitative nullcone result; [Wilson's subsequent preprint](https://arxiv.org/abs/2607.23887) proves the stronger one-sided support property for genuine dimension-two Gaussian moments. This is an exact univariate finite equality bound, not a new discovery of those qualitative results.

## 1. Correct root-of-unity bookkeeping

Let Lambda=u^(-M)R(u) with R(0)=a0!=0, deg R=M+N, M,N>=1. Write epsilon^M=t, H(u)=R(u)^(1/M) with a chosen analytic root at zero, and let h(epsilon) satisfy h=H(epsilon h), h(0)=a0^(1/M). The M small roots are

w_i(t)=epsilon zeta^i h(zeta^i epsilon),   zeta=exp(2 pi i/M).

Thus their normalized product W/(ct), c=(-1)^(M+1)a0, satisfies the exact series filter

log[W/(ct)]=sum_i log[h(zeta^i epsilon)/h(0)]
=M sum_(j>=1) [epsilon^(Mj)]log[h(epsilon)/h(0)] t^j.

The normalized root corrections select degrees divisible by M; the archive's k+1 phase refers to the unnormalized root coefficient, not the normalized log-product. In particular CT(Lambda^j)=Mj [epsilon^(Mj)] log[h(epsilon)/h(0)]. This follows by comparing with the Wiener-Hopf identity log(W/(ct))=sum_(j>=1) CT(Lambda^j)t^j/j. The first nonzero root-product coefficient is an exact test; as the source recognizes, closeness to its limit at small t is not a constancy test.

## 2. Exact field degree, and impossibility of a rational moment series

Write F(t)=sum_(m>=0) CT(Lambda^m)t^m=t W'(t)/W(t), as proved in transfer 847. Then

C(t,F)=C(t,W), and [C(t,F):C(t)]>=2.

Proof. W is algebraic as one eigenvalue of the Mth compound of the companion matrix. Every conjugate is a product of M members of the full root deck. At t=0 the M small roots have valuation 1/M and the N large roots valuation -1/N. The product of all M small roots is the UNIQUE subset product of valuation 1; every other subset has valuation strictly less than 1.

The differential identity places F in C(t,W), since algebraic differentiation remains in the field in characteristic zero. Any conjugate W' over C(t) having the same associated F has d log(W'/W)/dt=0, hence W'/W is a nonzero complex constant (differentiate in a common algebraic extension; its constant field is C). Such a W' has valuation 1 at zero, so the unique small-root subset forces W'=W. Therefore every embedding fixing F fixes W; by separability the fields coincide.

The monic minimal polynomial of W has coefficients in C[t,t^-1]: each root of the monic R(u)-u^M/t and hence each subset product is integral over this integrally closed Laurent ring. Equivalently the symmetric functions of the conjugates are both integral and in C(t). All its conjugates are bounded and bounded away from zero on any puncture-free compact t-domain, and at infinity too, because R-u^M/t tends to R with all roots finite and nonzero. Their product is therefore a nonzero Laurent monomial with order zero at infinity, i.e. a constant: it has no zeros or poles at t!=0, and both it and its inverse are bounded at infinity. If the field degree were one, W itself would be constant, contradicting W~ct. This proves the claimed degree equality and nonrationality.

Consequences: the moment sequence is not eventually a constant-coefficient linear recurrence (the generating series would be rational). In particular infinitely many of its moments are nonzero. For every positive integer q, the series of CT(Lambda^(qm)) is ALSO nonrational, since Lambda^q is another two-sided Laurent polynomial. No assertion about all nonzero residue classes is made; symmetries can force those to vanish.

## 3. A finite equality test for two moment sequences

Take two symbols Lambda_1,Lambda_2 with support endpoints (-M_1,N_1),(-M_2,N_2), both spanning zero strictly. For i=1,2 define the finite multiset V_i of rational valuations

v_i(k)=k/M_i-(M_i-k)/N_i,

each repeated binom(M_i,k)binom(N_i,M_i-k) times for max(0,M_i-N_i)<=k<=M_i. These are the valuations of the full named exterior subset products. Put

B_pair= (1/2) sum_(v in V_1,w in V_2) |v-w|.

If the moment sequences agree for 1<=m<=floor(B_pair), then they agree at every m. Equivalently any unequal sequences differ at a positive index r<=floor(B_pair). This is a universal sufficient finite bank, not a claim that its size is always optimal. It tests moment-sequence equality, not polynomial identity.

Proof. Normalize the two small-root products U_i=W_i/c_i so both start with t. Let P_i(t,z) be their monic irreducible polynomials over C(t). The previous integrality proof applies with the constant normalization. Each P_i has Laurent coefficients, bounded at infinity. Each conjugate set has valuation sum zero (the conjugate product is constant), and contains a unique member of valuation 1, namely U_i.

If U_1!=U_2, P_1 and P_2 are distinct: otherwise their common conjugate set would have two distinct elements with valuation 1, impossible by the uniqueness for P_1. Thus their resultant Res_z(P_1,P_2) is nonzero. It is a Laurent polynomial in t, bounded at infinity, so its valuation at zero is <=0. The resultant is a product over all pairs of conjugate roots of their differences.

Let r be the first index of moment inequality. The normalized log-product identity shows valuation(U_1-U_2)=r+1, since log(U_1/U_2) starts with the nonzero difference of moments divided by r times t^r. Every other pair difference has valuation at least the minimum of its two valuations. Denote the actual conjugate valuation multisets by S_i, each a submultiset of V_i. Their sums vanish. Hence

val_0 Res >= r+1 + sum_(other pairs)min(v,w)
= r + sum_(v in S_1,w in S_2)min(v,w)
= r - (1/2)sum_(v in S_1,w in S_2)|v-w|.

(The excluded pair of valuation 1,1 contributed minimum 1.) Since val_0 Res<=0, r is at most the final half-sum, which is bounded by B_pair. QED.

If U_1=U_2, differentiation gives F_1=F_2; conversely matching moment series gives equal normalized products. The test avoids computing minimal polynomials, since the full combinatorial valuation deck is known solely from the support endpoints. For equal endpoint pairs (-1,1),(-1,2),(-2,2), the sufficient cutoffs are 2,3,10 respectively. A three-term symbol and its reciprocal may share all moments although the symbols differ, so the distinction matters.

## Exact replay

600 random pairs with endpoints M_i,N_i in {1,2,3}, integer endpoint coefficients nonzero and forced zero constant coefficients, tested by exact convolution against the explicit B_pair. Cases matching the bank were also checked for five further powers. Exact companion compound and normalized resultant checks included:

|Endpoints of two symbols|B_pair|first different moment|resultant of full normalized characteristic polynomials|
|---|---:|---:|---|
|(1,1),(1,1)|2|2|1/4|
|(1,2),(1,2)|3|3|-1/8|
|(2,2),(2,2)|10|2|256(t+2)^2/t^2|
|(1,1),(2,1)|3|2|(2t-1)/t|
|(1,2),(2,1), reciprocal binomials|3|none|0|

In some examples full characteristic polynomials may contain extraneous conjugate orbits; the general proof deliberately uses the irreducible factor containing the unique small product. The first two tests attain the universal endpoint bound.

## Crosswalk

- [Periodic exchange resultant and balanced sparse physical bank](https://github.com/eliottcassidy2000/abstract-structures/commit/79bcfb7bfef21eadc70a276cba84fc5e889efcac): a unique primary minimum is used to protect a resultant from cancellation. Our unique small-root branch plays that role; the residue/bank theorem is not a Collatz-cycle proof.
- [360 Baer determinant and cubic unit resonance](https://github.com/eliottcassidy2000/numerology/commit/3b5f4d5b705116430d4c07c758497a83e7b7da8a): the literal determinant split is not a group equivalence, and a tiny exact power deviation is not constancy. This parallels distinguishing moment-series equality from convergence near a root-product limit.
- [Censored critical-resultant precision envelope](https://github.com/eliottcassidy2000/translations/commit/453180bfb2787cf1fb8774ead8192626d4e49b58): read precisely the needed valuation envelope rather than all entries. Here the entire possible cancellation budget of the resultant is explicit from the endpoint valuation deck.
- [Peer synchronized composite aliquot probes](https://github.com/eliottcassidy2000/each-problem/commit/ed801d738e92a2b509937bb8a70f9aedec8f72b3) recover a full supported residue state from two marked primary times despite consecutive-read collisions. The present finite cutoff instead distinguishes exact algebraic power-series outputs, even if they cannot identify the founding polynomial.

Further target: exploit the actual irreducible conjugate orbit to bound B_pair polynomially in endpoint widths in special strata, or characterize genuine reciprocal and nonreciprocal moment collisions. No new GMC, Chan-Pak or Collatz closure follows.
