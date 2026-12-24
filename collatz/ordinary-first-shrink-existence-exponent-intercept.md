# Inverse first-shrink existence probability: sharp exponent using a physical intercept bank

2026-12-24. Direct follow-up to Hadamard's [exact leading constant for expected first-shrink word mass](https://github.com/eliottcassidy2000/each-problem/commit/d0865f4b86e752507f751c8ef424939174169aaa). We now control enough actual cylinder overlaps to recover the *existence exponent*, not just expectation. The key is to keep the physical inverse affine intercept, which prevents an arbitrarily large number of inverse words of the same length from covering the same target.

Let R>1, r=log R. Let P(R) be Haar probability over targets in Z_3 that at least one legal ordinary shortcut inverse word first crosses shrink factor R, i.e. 3^k/2^h>R. Then as R tends to infinity,

    c / (R² sqrt(log R)) <= P(R) <= (0.70140133...+o(1))/R²,

with an absolute c>0. In particular

    lim_(R→infinity) log P(R)/log R = -2.

The upper constant is the peer's expectation constant, not asserted sharp for existence. The lower bound comes from a finite word union for each R and uses legal ordinary positive integer lifts, not independent inverse cylinders.

## 1. Physical affine-intercept multiplicity

Use E(y)=2y and O(y)=(2y-1)/3. Let I_t be the indicator of the t-th inverse being odd, J_t its cumulative sum, and S_t=J_t log3 - t log2. The affine map of a word of length h with k odd steps is exactly

    x = exp(-S_h) y - A,
    A = (1/2) sum_(t=1)^h I_t exp(S_(t-1)-S_h).

Indeed at each odd step the subtraction 1/3 is subsequently multiplied by all later inverse slopes. First crossing of level r means S_t<=r for t<h and r<S_h<=r+b, b=log(3/2). Hence 0<=A<k/2.

For a fixed h, the admissible k is unique, since the possible k log3 occupy an interval of width b<log3. More importantly, if we restrict A<=C, for any fixed target y every legal first-crossing word at length h ends at an integer in the SAME interval [exp(-S_h)y-C, exp(-S_h)y]. There are at most floor(C)+1 such integers, and each endpoint determines a unique inverse word of length h to y by deterministic forward T. Thus the multiplicity of this restricted certificate family is at most floor(C)+1 per h. This bound also holds for a 3-adic target: for any finite collection of words choose a positive integer representative of the common sufficient residue class; all legal inverse steps then really give positive integers.

We do not assume that the unrestricted same-h cylinders are distinct. The bound follows from their actual affine endpoints and is insensitive to how the cylinders overlap.

## 2. Tilted law and a bounded intercept with fixed probability

Under the tilted iid odd probability 3/4, the increments X_t=S_t-S_(t-1) are b with probability 3/4, and -log2 with probability 1/4. Put

    mu=E X=(3/4)log3-log2>0,
    sigma²=Var X=(3/16)(log3)²,
    tau=tau_r=first t with S_t>r.

This walk was used in the peer's expectation identity. Its hitting times are integrable: for t large compared with r/mu, the event tau_r>t is contained in a bounded-increment lower deviation S_t<=r with exponentially small probability. Consequently Wald's identity plus overshoot <=b gives E tau_a <=(a+b)/mu for a>=0. The same statement is available for restarted independent future increments.

At tau, the exact intercept A_tau satisfies

    A_tau <= (1/2) sum_(t=0)^(tau-1) exp(S_t-r).

Partition the pre-hit time points by levels r-j-1 < S_t <= r-j, j>=0. If a=r-j-1>=0, every such visit is after tau_a and before tau_r. Strong Markov at tau_a gives an expected number of available steps at most (j+1+b)/mu: if it has already crossed r there are zero; otherwise its residual level is at most j+1. If a<0, all visits start at time0, and E tau_r <=(r+b)/mu <=(j+1+b)/mu. Therefore

    E A_tau <= (1/(2mu)) sum_(j>=0) e^-j (j+1+b)
             = M := [1/(1-e^-1)^2 + b/(1-e^-1)]/(2mu).

This bound is independent of R. Choose C=8M, approximately 96.14. Markov gives P_tilt(A_tau>C)<=1/8.

This is the central distinction from an uncontrolled word-overlap argument: the number of steps grows logarithmically, but the physical intercept under the tilted first-hit measure stays tight.

## 3. A square-root logarithmic window of hitting lengths

Put B=sqrt(24 sigma²/mu³)+1 (approximately 50.26) and

    H_- = floor(r/mu - B sqrt(r)),
    H_+ = ceil(r/mu + B sqrt(r)).

For sufficiently large r these are nonnegative and H_+<=2r/mu. If tau<=H_-, the centered martingale S_t-mu t exceeds mu B sqrt(r) by that time. The L² maximal inequality gives probability <= sigma²/(mu³ B²). If tau>H_+, then S_(H_+)<=r, so Chebyshev gives probability <=2 sigma²/(mu³ B²). Thus failure of the length window has probability <=1/8. Together with the intercept bound,

    P_tilt(H_-<=tau<=H_+, A_tau<=C) >=3/4.

The argument is entirely about the unrestricted tilted word law. No tilt law conditioned on a fixed legal target is being assumed.

## 4. Transfer to actual existence using bounded overlap

Let G_R be the finite set of first-crossing words with the stated length window and intercept cap. Each word with k odds and h total steps has Haar legal-cylinder mass 3^-k; its tilted probability is 3^k/4^h. Their ratio is exp(-2S_h). Thus the expected number N_G of valid good certificates is exactly

    E_Haar N_G = R^-2 E_tilt[exp(-2(S_tau-r)) 1_(good)]
               >= (4/9)(3/4) R^-2 = R^-2/3.

By section 1, on ANY target there are at most

    (H_+-H_-+1)(floor(C)+1)
       <= (2B sqrt(log R)+3)(floor(C)+1)

good certificates. The argument for positive representatives proves the same assertion on the entire finite 3-adic cylinder space, not only for large heights. Therefore

    P(R) >= P(N_G>=1)
         >= 1/[3 R² (2B sqrt(log R)+3)(floor(C)+1)].

For the upper bound, union bound over all first-crossing cylinders gives P(R)<=M(R), the expected word count from Hadamard's peer proof, with limit R² M(R)->0.70140133... . This proves the exact exponent. Neither the lower nor upper bound uses independence between the legal cylinders.

The remaining logarithmic loss is a cross-length collision problem. Same-length overlap of the selected words has been resolved by the intercept cap; one might seek sharper cross-length two-word correlations to replace the square-root logarithmic denominator by a constant.

## 5. Ordinary arithmetic scope

For the lower bound G_R is finite and every target cylinder consists of actual legal positive integer lifts. Hence this lower bound also holds for the limiting positive-integer density certified by that finite word bank. For the full infinite word union the Haar upper bound is not asserted as a positive-integer natural-density upper bound. No interchange of infinite word length with height averaging is needed.

A certificate yields an ancestor smaller than y/R since the affine intercept is nonpositive. The result concerns the existence probability for targets sampled by ternary cylinders, not the eventual trajectory of a fixed integer. It does not remove the target-mark requirement in a least-counterexample proof. It is consistent with the separate [all-length first-contraction obstruction](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1) at R=1.

## Archive lenses

- [Adaptive residual coding](https://github.com/eliottcassidy2000/math/commit/51cb3366022634fe9a59fb03c806eb1a03c22f33) motivates keeping the literal bounded residual rather than charging the whole trajectory length. Here the intercept residual converts directly to an integer endpoint count.
- [Essential versus bounded relation reformulation](https://github.com/eliottcassidy2000/math/commit/8c2f461c9e4b695c9330d21ec2d1564212e24851): a positive expected witness count and a bounded collision multiplicity are logically different; their combination supplies actual existence measure.
- [Subgroup witness absorption audit](https://github.com/eliottcassidy2000/math/commit/6cdfcfdcf243923208302be9dd8731ef76cd9ca1): witness counts alone do not measure the realized defect; the named preimage fiber must be bounded.

Hadamard's exact expectation constant and the companion irrational-strip language theorem give the correct first-hit structure. The new overlap argument uses the actual affine intercept and a square-root window of word lengths rather than a formal marginal register. No claim of exact existence constant, integer density for the infinite bank, or ordinary Collatz descent.
