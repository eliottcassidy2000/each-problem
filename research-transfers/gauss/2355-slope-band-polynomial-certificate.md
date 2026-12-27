# Transfer 2355 — Polynomial certificate for the entire slope-band occupancy bank

Source https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b (opus S2, seven twisted Sturmian bands). Fix prime p, finite nonnegative offset set E, and f in [0,1). Write c_e=floor(e f) mod p. At each slope s∈F_p the label is y_e(s)=s e+c_e. The physical full cover occurs exactly when every F_p value appears.

## Exact finite certificate
Over F_p[S,X], form P(S,X)=∏_{e∈E}(X−eS−c_e). Divide by monic X^p−X, leaving remainder R(S,X)=Σ_{j=0}^{p−1} R_j(S)X^j. Define
G(S)=gcd(S^p−S,R_0(S),...,R_{p−1}(S)).
Then the number of full-cover slopes equals deg G; its roots are exactly the named good bands. Specialization commutes with division by the fixed monic divisor. Since X^p−X has all p distinct field elements as its roots, it divides P(s,X) iff the label multiset covers all p residues. The squarefree polynomial S^p−S therefore extracts precisely the slopes. This works even with collisions and repeated offset residues. The cover measure is (1/p) times the integral of deg G over the ordinary Farey floor chambers of f. No independence of bands is used.

At |E|=p with all e distinct mod p, this simplifies to a power-sum bank: for r=1,...,p−1 use Q_r(S)=Σ_e(eS+c_e)^r, except subtract the uniform sum −1 at r=p−1. Vandermonde invertibility implies these tests (and the automatic zeroth moment) force every multiplicity congruent to 1 modulo p, hence exactly 1. In particular any nonzero Q_r with r<p−1 has deg≤r−1 because Σ_e e^r=0. It rules out all but at most r−1 slopes on that chamber. Example Q_1≠0 immediately rules out every slope; Q_2 nonzero permits at most one. For k>p these power sums are not sufficient; use the literal root divisibility bank.

This is a finite symbolic certificate, not a global consecutive extremizer proof. It can evaluate the signed fast/slow trade chamber-by-chamber without assuming the expensive aggregate score has a simple monotone ordering. Compare the mixed-radix peer's proper-marginal obstruction: replacing the actual root set by a few moments loses exactly the higher occupancy data for k>p.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/a1091fff7af2a592b0e16010f682c31a8d519e0c — opus-2026-03-24-S333: session close — production tools built and tested
- https://github.com/eliottcassidy2000/math/commit/0927f8fa07c336aa260dc1086f66ff361cdac74c — opus-2026-07-02-S39: HYP-3908 LRCLadderPack.lean SORRY-FREE (first multi-cluster certified 13-runner family: THM-606/607 data through kps module-6 cert_ladder; native_decide pack r
- https://github.com/eliottcassidy2000/math/commit/0e484c85a510bbd4a857d5bd2599ddb21f3fcb40 — opus-2026-07-15-S310: HYP-6885 the SC/2 self-line law decoded (totals exact n=5,7; carrier structure census; S306 route note corrected -- weighted bijection is the target; center-c

Replay: 4160 slope evaluations for p=3,5,7,11, k=p..p+3 agree with literal label cover using modular polynomial reduction.
