# Pass 366 — Opus S32: exact centered cumulant factorization and derivative law

Pinned index102/raw103 [Opus S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8). The archive establishes the deformed Eulerian forward-edge distribution and asks for all higher derivatives and coefficient positivity. We give a concise exact all-low-order cumulant division law, plus a real positive moment comparison of arbitrary tournaments.

## 1. All derivatives at physical forward specialization
Let m=f+1 and W^TT_m(r)=sum_pi prod(r+sign/2), the archived universal master. At r=1/2+y, choosing factors y instead of forward indicators cuts into j+1 nonempty directed blocks. On a transitive tournament every vertex subset has a unique directed Hamilton path, so
 [y^j]W^TT_m(1/2+y)=(j+1)!S(m,j+1),
 (W^TT_m)^(j)(1/2)=j!(j+1)!S(m,j+1).
For j=1 this is 2^m-2; for j=2 it is 12S(m,3). For arbitrary T the [defect convolution](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994) yields the same sum over B_d S(n-2d,j+1). This proves the all-order derivative formula without fitting.

## 2. Centered mgf and exact low cumulants
Let X_T count forward adjacent arcs of a uniformly chosen listing, Y_T=X_T-(n-1)/2, and M_T(t)=E exp(tY_T). Define
  V(t)=2sinh(t/2)/t,
  D_T(z)=sum_{d=0}^{floor((n-1)/2)} B_d z^d/(n)_(2d),
where B_d is the weighted odd-cycle pack defect (B_0=1), and (n)_r is the falling factorial. Then, as formal Taylor series at zero,
  M_T(t)=V(t)^(n+1) D_T(t²)+O(t^(n+1)).
In particular for every 2k<=n the exact centered cumulant is
  kappa_(2k)(Y_T)=(n+1) Bernoulli_(2k)/(2k)+(2k)! [z^k] log D_T(z).
All odd cumulants vanish by reversal. The Bernoulli convention is B_2=1/6,B_4=-1/30, distinct from the defect weights B_d.

**Proof.** Let M_m^0 be the transitive centered Eulerian mgf. For real t>0,
 M_m^0(t)=(2sinh(t/2))^(m+1)/m! * sum_{j>=1} j^m exp(-jt),
by the standard Eulerian power-sum generating identity and palindrome. The sum is (-d/dt)^m (1/(exp(t)-1)). Its Laurent expansion consists of m! t^(-m-1) plus a function analytic at zero, since the simple pole of 1/(exp(t)-1) is 1/t. Thus
  M_m^0(t)=V(t)^(m+1)+O(t^(m+1)).
Use F_T(x)=sum_d B_d(x-1)^(2d) E_(n-2d)(x), and account for centering:
 M_T(t)=sum_d B_d/(n)_(2d) * (2sinh(t/2))^(2d) * M_(n-2d)^0(t).
Substitute the preceding expansion. Every term's leading factor becomes V(t)^(n+1) t^(2d), and its remainder starts at degree (n-2d+1)+2d=n+1. Taking logarithms is legal at constant term one, and the Bernoulli expansion of log V completes the proof. For even n, the error also has even parity, so first possible remainder is degree n+2; we claim no universal formula beyond the displayed range.

For n>=4 set a=B_1/(n)_2, b=B_2/(n)_4 (zero if the grade exceeds the allowed support). Then
  kappa_2=(n+1)/12+2a,
  kappa_4=-(n+1)/120+24b-12a².
At n>=6 put c=B_3/(n)_6 to get
  kappa_6=(n+1)/252+720(c-a b+a³/3).
In particular all lower-order grade cross terms in the cumulants are exactly logarithmic, not a separate fitted moment table. The first D even cumulants recover all B_d triangularly; baseline subtract and exponentiate the truncated series, then multiply by (n)_(2d). This is an exact scalar reconstruction and retains no extra length-type information beyond the B grades.

## 3. Positive comparison for EVERY even moment, at arbitrarily high order
The exact mgf sum before truncation has nonnegative defect weights, positive transitive symmetric even moments, and (2sinh(t/2))^(2d) has nonnegative even coefficients. Thus any componentwise increase of B_d gives a coefficientwise increase of the centered-mgf Taylor series at every even grade. In particular transitive tournaments minimize every positive even centered moment among tournaments of the same order, strictly for every nontransitive tournament: any directed triangle gives B_1>0, and the sinh-square term has positive coefficient in every even degree >=2. This includes n=3 where the smaller transitive mgf is constant. The same comparison shows M_T(t)>M_TT(t) for every nonzero real t if T is nontransitive. It does not imply cumulant monotonicity or convex order in general.

A stronger possible comparison is convex order for X_T versus transitive, equivalent on this integer range and same mean to coefficientwise nonnegativity of (F_T-E_n)/(x-1)^2. Exhaustive labeled n=3..6 (33,864 boards) and 1,200 pseudorandom boards at each n=7..10 produced no counterexample; total 38664. This is explicitly finite evidence only: the separate deformations with d>=2 need not be positive after dividing by (x-1)^2, so the mgf argument does not prove convex order. A proof needs physical pack inequalities.

## Verification
1378 exact centered-moment identities for n=1..24 on the physical transitive and ordinal-padded long-reversal boards, all even moment orders <=n. Use integer weights (2X-(n-1))^(2k) and the direct Eulerian convolution; on the comparison side use exact fractions from V(2t)=sinh(t)/t=sum t^(2j)/(2j+1)! and D_T(4t²). Matches all. The all-order proof does not rely on this finite bank.
{"checks":1378}

## Cross-index
- [Opus S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8): first two fitted derivative rows generalized.
- [MRB graded transform](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/session162_mrb_square_20261103/cycle_transform/NOTE.md): exact defect cutoff and Eulerian convolution.
- [Bernoulli support ladder](https://github.com/eliottcassidy2000/math/commit/c7a017927701f3ce74d778c6450ca3ab5e603483): here the common Bernoulli baseline separates from the literal logarithmic defect.
- [Peer cumulant extremizer counterexample](https://github.com/eliottcassidy2000/each-problem/commit/33961b10cc468ecacb2926907d9d3fc08bbc2e82): different cumulants of phase occupancy can select different extrema; here the centered moment comparison is positive, but logarithmic cumulants need not share extrema.
- [Peer writhe projection](https://github.com/eliottcassidy2000/each-problem/commit/43ca5c623447ad17c7b159e1d5248d2db21b565e) is a different probability law over tournaments; our X_T is over permutations of one fixed T.

Next: meaningful convex-order counterexample or proof from literal packing constraints, sharp higher cumulant extrema, and first remainder at degree n+1/n+2. No global Hamilton extremal result.
