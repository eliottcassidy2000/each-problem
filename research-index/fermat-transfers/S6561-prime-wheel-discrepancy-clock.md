# S6561 — A shorter positive-atom discrepancy clock from prime wheel spacing

Source: [exact prime discrepancy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exact_prime_discrepancy_20261202/README.md). **Proved.** The source tests absence of missed eligible primes through n by D_T(k)<n^(−k), taking k≥n+3. In fact k=ceil(11n/25) suffices for all sufficiently large n, uniformly over the bank T. This improves the sufficient clock rather than supposing any missing prime actually exists.

If a missed p≤n exists its first term alone is ≥n^(−k). Otherwise bound D by all admissible tail integers coprime to 6 (n≥7) and all powers. As k/n→c>0 the normalized tail from first powers satisfies, along n≡r mod6,
    n^k Σ_(j≥1:gcd(r+j,6)=1) (n+j)^(−k)
      → W_r(e^(−c)),   W_r(t)=Σ_(1≤j≤6:gcd(r+j,6)=1)t^j/(1−t^6).
For j≤n, log(1+j/n)≥j/(2n) gives summable uniform exponential domination; the tail j>n is bounded by an integral n·2^(1−k)/(k−1) plus a boundary term, tending to zero. All higher Euler powers contribute o(1) after normalization: each geometric tail is at most (n+1)^(-k)/(1−(n+1)^(-k)) times the corresponding first-power sum. 

The maximum W_r(t) is (t+t³)/(1−t⁶) (the earliest admissible pair begins at offsets 1 and3). Set c=11/25; t=e^(−c)<129/200 by Taylor's inequality for exp(c). Exact rational evaluation at 129/200 gives t+t³+t⁶<1. Thus all six normalized bounds tend to values strictly less than one, proving the stated test. More generally the best asymptotic clock from any fixed wheel W is the unique c_W>0 where max_r Σ_{1≤j≤W,gcd(r+j,W)=1} exp(−c_W j)/(1−exp(−c_W W))=1. Any c>c_W works, and c<c_W fails for the *wheel surrogate tail*, not necessarily the actual primes. At W=210 the numerical crossing is about .4300384 (verified finite phase scan), not a sharp theorem for prime tails. 

This is a positive-discrepancy observer. It still requires computing a small enough D_T and does not produce missing-pair witnesses or prove GRH or Chan–Pak.
