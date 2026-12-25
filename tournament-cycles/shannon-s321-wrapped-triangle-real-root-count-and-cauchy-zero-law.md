# S321 — Exact real-root count and Cauchy zero law for a full conflict polynomial family

Source [KPS S14 / THM-020](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264). The historical universal real-root conjecture already fails at n=9 ([archived audit](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/04-computation/full_omega_n9_check.py), THM-025), so do not claim this as the first counterexample. Instead the [single-wrap parity law](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2) gives an entire strong family with an exact real-root count and a complex limiting root distribution.

Take m directed triangle blocks in ordinal order between endpoints L and R, reverse the extreme edge to R→L. This is a strong tournament on 3m+2 sites. Its FULL odd-cycle packing polynomial is

P_m(z)=(1+z)^m+(z/2)[(z+10)^m−(z−2)^m].

Its degree is m. For m=3 this gives 1+507z+147z²+19z³, discriminant −4337267148 (two nonreal roots). We prove that for odd m there is exactly ONE real root; for even m exactly TWO. Thus the nonreal proportion tends to one.

## Möbius seam and real roots

Put w=(z+10)/(z−2), so z=(2w+10)/(w−1). Then

Q_m(w)=(w−1)^m P_m((2w+10)/(w−1))/12^m
      =((w+3)/4)^m+(w+5) Σ_{j=0}^{m−1} w^j.

This is a degree-m polynomial with positive coefficients. Also Q_m(1)=1+6m>0, and P_m(2)>0, so the roots correspond one-to-one, with multiplicities, and real roots correspond to real w<0. Let t=−w>0. Then

Q_m(−t)=((3−t)/4)^m+(5−t)(1−(−t)^m)/(1+t).

For odd m, this is positive for 0≤t≤3 and negative for t≥5. In (3,5) equality to zero is equivalent to
5−t = [(t−3)/(4t)]^m (t+1)/(1+t^(−m)).
The left side decreases strictly, the right side increases strictly from zero to positive, giving exactly one simple zero.

For even m, the expression is positive outside (1,5), negative at 3. On (1,3) equality is
((3−t)/4)^m=(5−t)(t^m−1)/(t+1).
The left side decreases; the right is (5−t)(t−1)(1+t²+...+t^(m−2)), strictly increasing on this interval. Unique zero. On (3,5) the counterpart is
5−t=[(t−3)/(4t)]^m(t+1)/(1−t^(−m)).
The right side increases strictly (its logarithmic derivative is 3m/[t(t−3)]+1/(t+1)−m/[t(t^m−1)]>0 for these t). Again unique. All boundary cases t=1,3,5 have nonzero Q. These roots are simple and z is negative as required by P's positive coefficients.

The near-zero real root of P_m is asymptotic to −2·10^(−m): at z=−u·10^(−m), P_m→1−u/2 for every fixed u≥0, and the root near w=−5 is unique. For even m the other real root tends to −4 (the t∈(1,3) root tends to 1). In fact it is −4+(3+o(1))·2^(−m)/(2m): put t=1+ε in the exact equation; for fixed a, at ε=a·2^(−m)/m the left/2^(−m)→1 and right/2^(−m)→2a, and monotonicity locates ε accordingly.

## Empirical root measure

Let α_m place mass 1/m on each zero of Q_m, counted with multiplicity. Then α_m converges to uniform measure on the unit circle.

Proof: write B_m=(w+5)Σ_{j=0}^{m−1}w^j. For fixed 0<r<1, B_m tends uniformly on |w|=r to (w+5)/(1−w), while ((w+3)/4)^m→0. Rouché gives zero roots inside r for all sufficiently large m. For 1<r<5,
|B_m|≥(5−r)(r^m−1)/(r+1),
while |((w+3)/4)^m|≤((r+3)/4)^m=o(r^m). Rouché gives exactly m−1 roots inside r, the nontrivial mth roots of unity count of B_m. One root is near −5 (by another fixed small circle around −5 on which the same comparison applies), and all others lie arbitrarily close to |w|=1. The full zero set is uniformly bounded, also directly by the positive coefficients and the standard Cauchy root bound (fixed leading coefficient ≥1; the coefficients from ((w+3)/4)^m individually ≤1 and others ≤6).

For each fixed k, the top k normalized monic coefficients of Q_m stay bounded: they tend to 6 for each positive fixed subleading degree difference, because binom(m,j)3^j/4^m→0 for each fixed j. Newton identities imply Σ_{Q_m(w)=0}w^k=O_k(1). Divide by m, discard the bounded outlier and use the uniform radial convergence of all other zeros to see that every nonzero angular Fourier moment tends to zero. Hence weak convergence to Haar measure on the circle.

Applying z=(2w+10)/(w−1), which is continuous except at the single Haar-null point w=1, gives the limiting root measure for P_m: **the vertical line Re z=−4, with Im z distributed as a Cauchy variable of scale 6**. Indeed z=−4−6i cot(θ/2) at w=e^(iθ). All but a vanishing fraction of full conflict polynomial roots are near this vertical line in the weak sense. This is an exact analytic family, not a numerical plot. It does not say anything about all tournament zero measures or Hamilton extremality.

## Archive bridges and scope
- [Spectral-OCF/Schur dichotomy](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397) separates adjacency spectral data from packing roots; the latter can become overwhelmingly complex even in strong boards.
- [Parity and pole-wall carrier](https://github.com/eliottcassidy2000/math/commit/90e33b1dab3048d52136580ce4463138fd6fa763) links parity to different coordinate views, here parity of the number of blocks controls whether the vertical root cloud has one real intersection or none (besides the near-zero outlier).
- [Difference-closed core classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2430-from-boxeph-2026-07-18-boxeph-2026-07-18-s88-thm-101.md) is a contrast: rigid arithmetic closure can yield a simple finite coordinate family, whereas the asymptotic root measure retains continuous angular distribution.
- [Peer matched H but different wrap stocks](https://app.slack.com/archives/C0CR5PHT4LR/p1798187254229209) allows different linear factors G_i and hence new competing zero curves. The next test is which curves are possible while keeping H fixed. Chan–Pak remains open.
