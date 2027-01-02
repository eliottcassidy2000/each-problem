# Effective critical-density interval escape: a box-demodulation cutoff and positive-mass bound

A follow-up to the [exact all-height six-replacement interval proof](https://github.com/eliottcassidy2000/each-problem/blob/e88127427fd37449483117efc54e2d12571f5d8f/lonely-runner/strict-ap13-two-through-six-arbitrary-replacements-one-interval.md), at the remaining seven-clock density equality. It also uses the literal centered-primitive scale from the [S168 adaptive dual proof](https://github.com/eliottcassidy2000/each-problem/commit/890f1b5441ad35dcfc67f45c552c5d91d289edda). This is an effective local theorem, independent of higher clock ratios. It does not enumerate the resulting finite seven-replacement AP13 bank.

## Theorem

Let distinct positive integer clocks v_1,...,v_s, s≥2, have least clock w. For an interval I of length 0<b≤1, let μ be the measure in I of times where all ||v_i t||>1/(2s). Then

    μ ≥ 2^(s−3) b^s/s^(s+1) − [(s−1)/(2s)+s/9]/w.

In particular, at s=7,

    μ ≥ 16 b^7/5764801 − 76/(63 w),

and w>434648 b^(-7) suffices for positive strict-safe mass. (The exact displayed rational cutoff constant is 1752499504/4032 <434648.) This is considerably smaller than an unoptimized cutoff derived by using a separate supremum normalization and a short trimmed interval, although still very large for brute force at small b.

## Proof

Write d(t)=1_{||t||≤1/(2s)}, D(t)=Σ_i d(v_i t)−1. The centered periodic danger d−1/s has a primitive from 0 of absolute size at most (s−1)/(2s²), by direct integration over the three intervals with endpoints 0,1/(2s),1−1/(2s),1. Then

    int_I D ≤ (s−1)/(s w).

The negative part of D equals 1 precisely on the strict safe set (null endpoints irrelevant). Hence int_I |D|=int_I D+2μ ≤(s−1)/(s w)+2μ.

Choose the mass-one symmetric box kernel of time radius η=b/(2s). Demodulate the least frequency first: G(t)= (1/(2η)) int_{−η}^{η} e^(−2πiw(t+u))D(t+u) du. On the trimmed interval of length ℓ=b−2η=b(s−1)/s,

    |G(t)| ≤ [(s−1)/(2s w)+μ]/η.

The centered danger has nonzero Fourier coefficients c_j=sin(πj/s)/(πj). The first positive harmonics contribute c_1 F(t) where

    F(t)=Σ_i Khat(v_i−w)e^(2πi(v_i−w)t),

and Khat(a)=sin(2πηa)/(2πηa), with value one at zero. All other harmonics are uniformly small: for positive j≥2, |j v_i−w|≥(j−1)w; for negative j=−h, |j v_i−w|≥(h+1)w. Using |c_j|≤1/(π|j|) and |Khat(a)|≤1/(2πη|a|),

    error ≤ s/(2π²ηw) [Σ_{j≥2}1/(j(j−1)) + Σ_{h≥1}1/(h(h+1))]
          = s/(π²ηw).

After box averaging the Fourier series is absolutely convergent (the omitted series is dominated by these summable products). It represents the continuous convolution, so the bound is valid across the trimmed interval. Thus

    sup |c_1 F| ≤ μ/η + [(s−1)/(2s)+s/π²]/(ηw).

For the opposite bound, F has distinct integer frequencies δ_i=v_i−w. The coefficient of δ=0 is exactly 1, independent of other coefficient magnitudes or signs. For each δ>0 choose l_δ=min(ℓ/(s−1),1/(2δ)), and apply the operator T_{l_δ}−e^(2πiδl_δ) to eliminate that frequency. These commuting operators collectively kill every nonconstant term. Total shift is at most ℓ, so evaluate starting at the left edge of the trimmed interval (or take a limit from a slightly shortened interval). Their norm on this finite set of evaluations is at most 2^(s−1). Each multiplier on the constant has modulus

    2|sin(πδ l_δ)| ≥ 4b/s,

because if δ l_δ=1/2 it equals two, and otherwise δ≥1 and sine lies above its chord on [0,π/2]. Here 4b/s≤2 for b≤1,s≥2. Therefore

    sup |F| ≥ (2b/s)^(s−1).

This finite-difference extraction has no dependence on how far the other frequencies are separated. Combining bounds gives

    μ ≥ η c_1 (2b/s)^(s−1) − [(s−1)/(2s)+s/π²]/w.

Finally c_1=sin(π/s)/π>1/(2s) and π²>9, and η=b/(2s), proving the theorem.

## Consequence and scope

At seven remaining clocks the sum of average danger fractions is one, so simple union bounds give no robust strict margin. The first-harmonic register and actual nonnegative excess repair precisely that critical equality. The result supplies an explicit threshold on the *least* remaining clock on any fixed nonempty safe interval of a frozen core. It can therefore be combined with the one-interval recursion as a terminating finite-bound strategy; one must still show that the starting fixed-core interval exists in each intended branch and perform the remaining finite check. In particular it is not an all-seven-replacement proof by itself, nor an unrestricted LRC14 theorem.
