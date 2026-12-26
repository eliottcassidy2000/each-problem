# Singular even paired-forward/reverse ray: exact split-quadratic lift law

Followup to [Hadamard's rank-two numerator test](https://app.slack.com/archives/C0CR5PHT4LR/p1798280025058759) and [Euler's singular sign family](https://app.slack.com/archives/C0CR5PHT4LR/p1798280048388119). This is a computation in the FREE unit-torus numerator bank, not a physical Collatz cycle obstruction.

Let p odd, p≠3, k even, 4<=k<p, and m=k−1. In the unit torus define F=1+Σ z_i, G=1+Σ z_i^(-1), i=1,...,m. A singular common mod-p zero is a balanced sign configuration σ_i=±1 with 1+Σσ_i=0 (the anchored sign is +1). There are binom(k−1,k/2) such ambient points. The exact number of lifts of EACH sign configuration to common zeros modulo p^a is:
```
L_1=1; for a>=2, L_a=p^d N_(a−2), d=k−2,
N_0=1; N_1=Z;
N_t=(Z−1)p^((d−1)(t−1)) + p^d N_(t−2)   (t>=2),
Z=p^(d−1)+(p−1)p^(d/2−1).
```
In particular the first lift is p^d (rank one), then p^d Z, and all future singular corrections are quantified by a two-step recurrence.

Proof. Parametrize z_i=σ_i(1+p u_i), u_i mod p^(a−1). Balance is an exact integer identity because k<p. F=p Σσ_i u_i, so the linear hyperplane H: Σσ_i u_i=0 expresses F=0 exactly at the required precision. On it expand the reciprocal identity
```
(1+p u)^(-1) = 1−p u + p² u²/(1+p u)
```
to obtain G=p² Σσ_i u_i²/(1+p u_i) modulo p^a. Thus the remaining equation on the d free hyperplane coordinates has precision a−2, with one extra free p-digit each, yielding L_a=p^d N_(a−2).

The quadratic form Q=Σσ_i u_i² restricted to H is nondegenerate: its orthogonal complement is the all-ones vector, whose norm Σσ_i=−1 is a unit. The determinant class of Q|H is −∏σ_i = (−1)^(k/2+1). Since d/2=(k−2)/2, this equals (−1)^(d/2) modulo squares. Hence the form is split hyperbolic over F_p. The standard finite-field quadratic count can also be seen by writing it as dot product of two d/2-vectors: if the first is zero all p^(d/2) second vectors work, otherwise p^(d/2−1) work. The result is Z as stated.

For any q>=1 let N_t(q) count zeros mod p^t on H of
```
K_q(u)=Σ σ_i u_i²/(1+p^q u_i).
```
Reduces to Q mod p. Its Z−1 nonzero isotropic residues are smooth, each with p^(d−1) choices per added digit by the linear lift equation. At the zero residue, writing u=p v gives K_q(pv)=p² K_(q+1)(v). At t>=2, v ranges mod p^(t−1) and the equation has only precision t−2, so this stratum contributes p^d N_(t−2)(q+1). By induction on t, N_t(q) is the same for all q>=1 and obeys the displayed recurrence. This directly proves the lift law without invoking a p-adic Morse normal form.

If the physical <2> ray cosets do not admit a sign residue, it contributes nothing. Once the full principal-unit lift kernel is present at the base, all lifts over that admitted base point are physical in the FREE cumulative-exponent bank; if the base truncates beyond p, the relevant subtree can be treated by the same valuation split, not automatically by the entire L_a. Shared exponent total, positive gaps, and fixed reverse symmetry restrictions can impose extra conditions. No assertion about ordinary nonsymmetric cycles.

Archive bridges: [nested period constraints](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [orthogonal shadows](https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973), [punctured support versus dimensional average](https://github.com/eliottcassidy2000/math/commit/8bd872092f34a7a7d98c865844773f93660f9e8e). The sign singularity has a genuine split form with a repeated depth cost, not a numerical coincidence.
