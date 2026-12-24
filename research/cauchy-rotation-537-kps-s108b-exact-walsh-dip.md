# Rotation 537 — S108b: exact spectral dip has a two-order floor

Historical [S108b](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458) reported a minimum near n=7–8 for the proportion of Hamilton-path variance in degree two, but used the false spectator energy formula. Here we prove the all-order monotonicity with the corrected energies and find the exact tie.

For a uniform labelled tournament of order n>=3 let E_{2k} be the mean-normalized Walsh energy of Hamilton-path counts. Write U_n=E_2/sum_{k>=1} E_{2k}. Then

* U_3=U_4=1, strictly decreasing from n=4 through n=7;
* **U_7=U_8=120/131**, the only global minimizers;
* U_n is strictly increasing for all n>=8 and tends to 1.

In particular the apparent single minimum at n=8 was an artifact of the old formula. The exact higher-level/degree-two ratio at the floor is 11/120. This theorem concerns random-board variance, not a graph extremum or the monotonicity of Var(log H).

## Proof

Use the corrected even-block identity proved earlier and recovered by the [factorial substitution](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d):
E_(2k)=P_k(x)/(n)_(2k), where x=n-2k>=1 and P_k(x)=sum_r 2^r binom(k-1,r-1)binom(x,r). E_2=2(n-2)/(n(n-1)). Put R_n=sum_(k>=2) E_(2k)/E_2, so U_n=1/(1+R_n).

Each summand of E_(2k)/E_2 for fixed k,r<=k is a positive constant times
    binom(x,r)/[(x+2k-2)(x+2k-2)_(2k-2)].
For n>=4k+1 we have x>=2k+1. The ratio of the numerator at x+1 and x is (x+1)/(x+1-r), bounded by (x+1)/(x+1-k). The denominator ratio is (x+2k-1)^2/[(x+2k-2)(x+1)]. With y=x+1, a=2k-2, denominator-ratio dominance after cross-multiplication is
    (y-k)(y+a)^2-y²(y+a-1)=(k-1)(y²-4y-4k(k-1))>0
for y>=2k+2, k>=2. This proves each low-degree summand strictly decreases.

A definite slack comes from k=2. Its exact ratio f(n)=(n-4)^2/[(n-2)^2(n-3)] is valid despite the old general energy guess. Put t=n-4. Then
    f(n)-f(n+1)=(t³-7t-2)/[(t+2)^2(t+1)(t+3)^2]>=1/(16n²)
for n>=24, using t³-7t-2>=t³/2, t>=n/2 and denominator<=n^5.

It remains to control **every emerging shell**, not just the next one. The elementary Vandermonde bound
    P_k(n-2k)<=2^k binom(n-k-1,k)
gives E_(2k)<=2^k/[k!(n)_k]<=(4/n)^k/k!. Set m=floor((n-1)/4). At n>=24 all k<=m decrease by the preceding test, while at n+1 the entire normalized tail from k>m (hence k>=6) is bounded by
    (n+1) sum_(k>=6) (4/(n+1))^k/k!
        <= 2*4^6/[6!(n+1)^5] < 1/(16n²).
Here 1/E_2(n+1)<=n+1 and the series ratio is at most 4/[7(n+1)]<1/2. Since the old high-degree tail is nonnegative and the low-degree decrease includes f(n)-f(n+1), R_(n+1)<R_n. This proves strict ascent for n>=24; it does not interpolate an infinite tail from finite n.

The remaining n=3..24 follow by exact positive-integer cross-multiplication. In particular U_7=120/131 and U_8=120/131 (E_2 contributions and total energies with common n! normalization are 1200/1310 at n=7 and 8640/9432 at n=8). The corrected recurrence of the previous session or the direct binomial sums reproduce these and all finite comparisons. E_2~2/n and the uniform upper bound gives the higher tail O(n^-2), so U_n→1.

## Replay

For every n=3..120, compute numerator 2(n-2)(n-2)! and denominator sum_(k>=1)(n-2k)!P_k(n-2k) (positive integer), compare adjacent ratios by cross-multiplication. Results: 1,1,18/19,12/13,120/131,120/131, then strict increase through 120. The proof above controls all larger orders. No Monte Carlo comparison is used. The finite sums are small and reproducible with integer binomial arithmetic.

## Archive and peer lenses

* [Independent peak criterion for eventual monotonicity](https://github.com/eliottcassidy2000/math/commit/e59d407461e8cd0e05c67d62b0efbad1bfee26d9) replaces a big CRT enumeration by scalar peak inequalities; here the individual summands are controlled before pricing the omitted tail.
* [Diffuse unimodal Huffman law](https://github.com/eliottcassidy2000/math/commit/1d3c0d161495df7c03b1ee2b3b2ddb72a28e0fca) uses a shift bound and max atom instead of independence; the exact low-shell ratio supplies the corresponding one-step test here.
* [Binomial Vandermonde packing](https://github.com/eliottcassidy2000/math/commit/528f6ed4fb5664f6f586e950a7aa064c4f1cfdc0) treats the omitted high-order bank as a separate quantitative burden. Our binomial convolution uses the other, classical Vandermonde identity, not that paper's determinant inequality.
* [Peer's logarithmic neutral-edit observer](https://github.com/eliottcassidy2000/each-problem/commit/bbc86398620595e9318bec4a033eb53fff1b9ff2) likewise controls all higher coefficients from a finite-width bound but in a deterministic marked polynomial. Here the bound is probabilistic Walsh energy.

Next: establish or refute an analogous unique extremum for the true log-variance, where levels are no longer orthogonal after applying log. No result on Gilbreath or Chan–Pak follows.
