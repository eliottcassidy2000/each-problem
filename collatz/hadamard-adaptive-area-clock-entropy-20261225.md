# Adaptive equal-area clock: sharp conditional stationary entropy and prefix Fisher information

2026-12-25 UTC. Extends the [critical stationary singularity](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae), [Lagrange's exact endpoint entropy](https://github.com/eliottcassidy2000/each-problem/commit/449186c030c9f82d40e810345972ac7987c24709), and [fixed-grid entropy deficit bound](https://github.com/eliottcassidy2000/each-problem/commit/bdb29d6aaf131a170f47c5530dde6795aee8d637). The observation here is explicitly adaptive and retains the odd-count clock. This is not the open fixed isotropic-grid entropy asymptotic.

Let the real–3-adic affine system E(z)=z/2, O(z)=(3z+1)/2 have iid fair driver, stationarity law ν and an independent stationary tail Z. A uniform length-h prefix W (outer composition convention) has J odd letters and image (C+3^J Z)/2^h. The pair (J,C) determines W: for the reversed word's ordinary shortcut itinerary the valid integer input class mod 2^h is −C/3^J, so two words of that length and count with the same C must coincide. The orientation of the prefix is immaterial for iid sampling.

For the marked count j, observe the adaptive product cell with real width 3^j/2^h and ternary precision 3^j. Its Haar area is 2^-h for every j. The observable is (J,K,R), where R=C mod 3^j after multiplying the ternary coordinate by 2^h, and
```
C=3^j Q+R,    K=floor(C/3^j+Z_real)
             = Q+N_R, N_R=floor(R/3^j+Z_real).
```
Given R,J, the noise N_R and Q are independent. It follows exactly that
```
H(K,R|J) = H(C|J) + I(N_R;K|R,J).
```
Indeed H(K|N_R,R,J)=H(Q|R,J). The entropy gain is nonnegative and at most H(floor Z_real)+log 2, a finite absolute constant. To see finiteness, stationary Z_real has positive finite fractional moment: for sufficiently small t>0, E[(multiplicative factor)^t]<1 because (ln 3)/2−ln 2<0; use subadditivity of t-th powers on the affine series. A nonnegative integer variable with finite t-th moment has finite entropy by comparison with a probability mass proportional to (1+k)^(-1-t). The added binary carry contributes at most log2. These bounds are independent of h.

Consequently the marked conditional cell entropy is
```
H(K,R|J)=h ln 2−H(Bin(h,1/2))+O(1)
        =h ln 2−(1/2)ln(π e h/2)+O(1).
```
The entropy with J retained is h ln2+O(1). In particular the shape-choice information is exactly the binomial entropy to bounded error. The Gaussian πe normalization is a precise bridge to the user's Fisher-information question, not a numerical coincidence.

**Fisher interpretation.** Fix one independent tail law (e.g. fair ν), and allow just the finite prefix's Bernoulli parameter p to vary. Given J, words are equiprobable independently of p, and the adaptive cell noise is independent of p. Thus (J,K,R) has exactly the binomial Fisher information h/[p(1−p)], as does J by itself. Its relative entropy for p versus q equals h d_KL(Bern(p)||Bern(q)) by the likelihood ratio depending solely on J. The extra cell registers preserve a bounded-loss decoding of spatial prefix information, but add no prefix-parameter Fisher information. This deliberately freezes the tail law; it does not assert the same for varying infinite stationary laws.

The adaptive chart is a product analogue of a marked tournament-fiber read: equal area/trace does not imply equal named orientation, and marking the count recovers the correct geometry. Compare [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [split clock blocks](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640), [two-reading Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The named count is an oracle for the chart choice, not assumed inferable from an ordinary isotropic cell. Recovering or removing that oracle with bounded additional information remains open; neither this calculation nor stationary singularity decides ordinary Collatz.
