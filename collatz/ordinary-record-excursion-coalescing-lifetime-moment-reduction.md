# Coalescing bounded record excursions: sharp lifetime tariff and damped-moment reduction

2026-12-25. Connects the [factor-three corridor theorem](https://github.com/eliottcassidy2000/each-problem/commit/23db883b70971afc16f62a8b6b649db4cad4bbcd), [physical entropy through isolated third sheets](https://github.com/eliottcassidy2000/each-problem/commit/7cfbc1b967d2093428215aed200957e56a45dba5) and [Hadamard's damped survivor observer](https://github.com/eliottcassidy2000/each-problem/commit/42f8df3a5c7e3fcf0393375a5cbcdfe25c21e77f) with [Euler's weighted lifetime layer-cake identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798164551304589).

Let T be the ordinary positive shortcut Collatz map. Until the first hit of 1 or first repetition, mark each new strict running minimum z_i of the orbit, starting z_0=x. The record excursion from z_i is the segment up to but not including its next strictly smaller value. If the first repetition is encountered before any new record, truncate this last excursion at that time; if no lower point or repetition ever occurs, its future is open-ended. A C-good excursion is one whose entire pre-drop segment is contained in [z_i,C z_i]. Call the others bad.

Write e(C) for the proved corridor population exponent above factor three and below 13.5, using E for C<9 and B for C>=9; e(3)=0. (The earlier two-state/full-extension proof gives continuity at 9.)

**Theorem.** Fix 1<C<27/2. On any finite nonrepeating orbit prefix, the total time spent in C-good record excursions, including the final partial excursion if it is good, obeys the geometric-bin bound proved below. In particular if every excursion before termination is C-good, then the full lifetime is
    O_C(log x)                  for C<3,
    x^o(1)                      for C=3,
    O_(C,eps)(x^(e(C)+eps))      for 3<C<27/2, every eps>0.
The last estimate is the corridor duration exponent, NOT that exponent plus one extra power for the number of records. An infinite nonrepeating trajectory cannot satisfy the uniform all-excursions hypothesis (an eventual open-ended good excursion would be bounded and hence repeat). The theorem concerns ordinary shortcuts, so it also bounds the number of odd steps used in the damped observer.

## 1. Consecutive good record excursions combine into one corridor

Choose K>1 fixed with CK<27/2. Partition possible record minima into geometric bins [K^j,K^(j+1)) for nonnegative integers j. Along one orbit new record minima strictly decrease. Thus all excursions whose starting record belongs to one specified bin occur in ONE consecutive block of record indices, if any. In that block separate runs of consecutive good excursions by the bad ones.

For a good run in bin j, every state before the final smaller record lies in
    [K^j, C K^(j+1)].
This is because the record minima of ALL its excursions are in [K^j,K^(j+1)), each excursion stays above its own record and below C times that record, and its terminal next record is the start of the next excursion whenever there is one. Concatenation loses no wall information. All these states are distinct on the prefix before first repetition, so the entire run, however many record minima it contains, is subject to the SINGLE ordinary corridor time bound with ratio CK. If a final partial excursion lies in the same good run, the identical bound applies to it. No bound on the number of records or their density is needed.

Let b_j be the number of bad excursions with record in bin j. There are at most b_j+1 good runs there, including a possible partial one. For C K>3 put F=e(C K); for any epsilon>0 each run costs O_(C,K,eps)((K^j)^(F+eps)) (adjust constants over finitely many small X). For CK<3 every run costs just O_C,K(1). Therefore on any such prefix,
    time_good <= A sum_(j<=log_K x) (b_j+1) (K^j)^(F+eps)
when CK>3. If CK<3 replace the final power by 1. This is a literal good/bad excursion accounting, with no assumption that bad excursions stay in their own bin. They are only omitted from the good sum.

With no bad excursions, the geometric sum is O_(C,K,eps)(x^(F+eps)). For C>3 choose K sufficiently close to one so by continuity e(CK)<e(C)+eps/2, then use a smaller exponent allowance in the actual corridor bound. This gives the asserted exponent. For C=3 choose any fixed K>1 sufficiently close to one that e(3K)+eps/2<eps; thus the lifetime is smaller than every positive power. For C<3 choose K with CK<3 and sum the O(1) bound over O(log x) bins.

If the full trajectory is nonterminating and has no repetition, there can be only finitely many strict record minima (they are decreasing positive integers), so a final infinite excursion exists. If that one is good, it remains in a finite integer interval, contradicting nonrepetition. This identifies exactly the necessary escape from the bounded-record-excursion hypothesis. It does NOT exclude extra cycles in the finite bands.

## 2. Damped moments on the good class

Let G_C be the set of starting integers that hit 1 and whose every record excursion before that first hit is C-good. There is no assumption about its density. Any such terminating path is nonrepeating until the first hit of 1, since a previous repetition would make it cyclic and prevent a later first visit to 1. Let tau(x) be its odd lifetime, or use its ordinary shortcut lifetime; the same bound holds.

For C>=3, every q>0 and s>q e(C) give
    sum_(x in G_C) x^(-1-s) tau(x)^q < infinity.
Take epsilon>0 with q(e(C)+epsilon)<s and apply the power bound; the full positive series over x converges. For C=3 all positive q and s qualify. For C<3 the logarithmic lifetime likewise gives finiteness for every q,s>0.

In the layer-cake survival formulation let M_n^good(s)=sum_(x in G_C, tau(x)>n) x^(-1-s). Then exactly
    sum_(n>=0) [(n+1)^q-n^q] M_n^good(s) < infinity
in the parameter ranges just proved, by summing the nonnegative telescoping identity of Euler. These are unconditional statements on the explicitly defined good class. They do not prove that G_C contains all seeds.

## 3. The remaining burden can be concentrated on bad excursions

For a terminating trajectory let B_total(x) be its total ordinary shortcut time lying in C-bad record excursions, and J_bad(x) their number. The bin inequality gives, for every fixed C>=3 below 27/2 and eps>0,
    tau_total(x) <= B_total(x)
                 + O_(C,eps)(x^(e(C)+eps)*(1+J_bad(x))).
For C=3 the same with x^eps applies. If C<3 it becomes
    tau_total(x) <= B_total(x)+O_C(log(2x)+J_bad(x)).
The bin-refined estimate is sharper: each bad excursion opens at most one additional good run in its own record bin, and can be charged the SMALLER record height power K^j rather than x^e. Bad excursion peaks and duration do not inflate the cost of all other bins.

For example, since J_bad<=B_total, a sufficient condition for a finite weighted q-th lifetime moment over terminating seeds for C>=3 is
    sum x^(-1-s+q(e(C)+eps)) B_total(x)^q < infinity
together with s>q(e(C)+eps). This follows from (1+B_total)^q<=constant_q (1+B_total^q). One can improve this sufficient condition by using the bin-refined count of bad starts. The condition is not verified, and nonterminating seeds must still be excluded for the full damped moment observer.

This is a precise reduction of the lifetime moment obstruction to high excursions AND their reset count. Bounding each good record separately would have introduced an artificial factor as large as x, masking this reduction.

Three archive lenses:
- [Vitali atom category grouping](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f) suggests keeping the actual grouping before counting; here whole record runs occupy one literal height bin, not a numerical analogy.
- [Wide-versus-bounded witness-floor reduction](https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20) is a parallel to isolating a genuinely wide residual from a controlled compact range, rather than overcharging both.
- [Parameter-specific hyperbola bound](https://github.com/eliottcassidy2000/math/commit/11b49814c792dda6e82fc5fad361bf41258578ec) suggests keeping the actual obstructing scale; here bad records are charged at their own height bin rather than the maximum start.

No ordinary Collatz convergence theorem follows. The open work is to control the C-bad excursions or provide an independent escape/cycle exclusion; the C-good portions of the lifetime have now been aggregated efficiently.
