# Critical adelic Collatz: sharp one-half double-log entropy coefficient by conditional amplification

2026-12-24. The remaining leading-coefficient gap from [the one-third double-log bound](https://github.com/eliottcassidy2000/each-problem/commit/9b16b39b48965cd63ada7212d618161d068457a0) closes. The missing step is to amplify the pairwise randomized tests CONDITIONAL ON THE ACTUAL stationary sample, rather than multiplying their averaged decoding errors by the size of the candidate label bank.

Using the stated [Plasma pair lemma T2, pinned Dec 23 version](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156), for the same stationary joint law and dyadic grids as before,

    (1/2)log log(1/r)-log log log(1/r)-O(1)
       <= Delta(r) <= (1/2)log log(1/r)+O(1).

In particular

    lim_(r->0, dyadic) Delta(r)/log log(1/r) = 1/2.

This resolves the leading entropy coefficient of that stationary grid deficit, not the bounded remainder or ordinary Collatz. The proof uses T2 as a cited theorem of the pinned manuscript; it does not assume convergence of any particular integer orbit.

## 1. The common bad-sample event

Retain the notation L=j log 2, r=2^-j, n=floor(L/4), q=floor(log_3(1/r)). The finite first-bit decoder error epsilon=O(log L/L) was obtained by the [unique stationary coding estimate](https://github.com/eliottcassidy2000/each-problem/commit/2bd4d24612ce62bef4018d01bf47e76195f74130). With the same common-grid refinement its h-word decoder has averaged error at most h epsilon for a uniform word U and independent stationary tail X.

Define the conditional error e_h(x)=Pr_U(the observed U(x) fails to decode U), where the probability is ONLY over a uniform word of length h and x is fixed. Thus 0<=e_h<=1 and

    E_ν e_h(X) <= h epsilon.

For a fixed actual tail x, every successful auxiliary affine pair test of the previous theorem has error probability at most 2 e_h(x) under its correct hypothesis. The bound is conditional, not merely integrated: whichever of the two successful words is applied to the true x, its marginal distribution is dominated by twice uniform. This domination holds even when the carry C is selected using the observed sample or the proposed integer lift. The actual X is the same under all of its comparisons.

Let the bad-sample set be B={x:e_h(x)>1/8}. Then Markov gives

    ν(B) <= 8 h epsilon.

On its complement, every single test involving the true tail has conditional error at most 1/4, uniformly over all admissible d,C.

## 2. Amplify comparisons without additional grid precision

For every pair of possible lifts, repeat the auxiliary successful-pair sampling K times independently and take a majority of the resulting binary decisions. All choices are made after reading the same carry register. Conditional on the actual tail x and the pair of proposed lifts, these K comparison decisions are independent Bernoulli trials, because each one samples its own auxiliary tape, and the finite word decoder is deterministic on the measured grid. For x outside B, every trial has error probability at most 1/4. Hoeffding therefore gives

    majority error <= exp(-K/8).

No stronger decoder and no finer measurement are used. Each accepted auxiliary pair consists of exact equal-length words satisfying the affine identity, sampled conditional on T2 success. As before, if T2's success fraction is at least 1/2, the resulting word marginals are dominated by twice uniform.

A repeated test still lives on exactly the common grid from the one-third theorem: real mesh s=r/(2^h*3^(n+h)), ternary modulus 3^(q+h), together with the extra digits used for the named inverse quotient triplications. The random choices are independent of the hidden true label; conditioned successful-pair sampling depends only on the measured carry. One can preassign independent auxiliary coins for each deterministic call, or use the conclusion that the deterministic Bayes decoder given the observation cannot be worse than this randomized decision rule.

The crucial distinction is that we pay ν(B) ONCE for the actual sample. We do not pay D*ν(B), nor repeat the loss from the stationary decoder for each competitor. The union bound over every comparison is applied only after conditioning on a sample for which all individual comparison error probabilities are bounded away from 1/2.

## 3. Square-root-size wandering bank

Choose

    D=floor(sqrt(L)/log L),
    R=ceil((log L)^2),
    h=ceil(A*(D+sqrt(log(R+3))+1)^2),
    K=an odd integer >=32 log L,

where A is a sufficiently large fixed constant to guarantee T2 success fraction >=1/2 uniformly for all 1<=d<=D and all carries with |C|/(1+3^d)<=R+1. This is exactly its stated bound with denominator defect beta=0. Then h=O(L/(log L)^2)=o(L).

As in the previous theorem, for any observed canonical quotient point y and dilation difference d, read b in [0,3^d-1] such that its ternary coordinate plus b is divisible by 3^d. Put y0=(y+b)/3^d. The competing integer lift banks are x_m=y+m and z_l=y0+l, 0<=m,l<=R. Their carry is C=m-b-3^d*l, so the normalized intercept size is at most R+1. For each pair, use the amplified comparison. A label's test against its rival accepts iff there is a candidate lift that beats every competing lift.

Choose the true label J uniformly in {0,...,D}, with quotient observation law T^J_*μ. Compare all label pairs as before, after pulling back the smaller dilation; the true label can be identified if it wins every comparison. The finite observation is the common quotient grid P with real mesh s and ternary modulus 3^(q+h+D) (the extra D digits permit every inverse quotient triplication). On the event that the true underlying stationary sample X has real height <=R and is outside B, it has one actual lift in every relevant comparison. For each of its at most D label comparisons, only the R+1 tests involving that true lift matter. Uniform conditional errors after amplification are <=exp(-K/8).

Conditional on the true underlying sample, union-bound those D(R+1) errors. Integrating and including the two common bad events gives

    p <= 11/sqrt(R) + 8h epsilon + D(R+1) exp(-K/8)
      = O(1/log L).

Here the first term uses the finite half-moment of the stationary real coordinate, and the second uses h epsilon=O(1/log L). The exponential term is negligible, even though the number of compared labels is of square-root order in L. There is no hidden additional charge for the unknown integer translates, since all are dealt with by the bounded lift pairs as in the one-third result.

By Fano's inequality for the final label J and the observed finite grid P,

    I(J;P) >= log(D+1)-h_2(p)-p log D
            >= (1/2)log L-log log L-O(1).

In particular the label decoder recovers essentially the full log(D+1) label information. The product p log D is bounded because p=O(1/log L). One may equally use the deterministic Bayes rule given P for this entropy inequality.

## 4. Stationary entropy coefficient

The finite-mixture relative entropy calculation is unchanged from the one-third result. With Haar reference on the compact quotient,

    average_(j=0)^D D((T^j_*μ)_P || Haar_P)
         = D(mixture_P || Haar_P)+I(J;P)
         >= I(J;P).

The common refinement of all the pullback partitions T^{-j}P has real mesh s'=s/3^D and ternary modulus 3^(q+h+D). Since T preserves Haar, every summand is bounded above by D(μ_(P')||Haar_(P')). Lift that partition to the real–ternary space using the unbounded grid of the same mesh and the usual integer-tail-weighted Haar reference whose quotient is exactly Haar. This can only increase the relative entropy.

For dyadic r' satisfying r'<=s'<2r', pass to the usual isotropic grid. The data-processing comparison from the prior proof loses at most log 3 because real bins have at most three overlaps, and the ternary subdivision cost exactly balances the finer reference cell measure. Since

    log(1/r')=(1+log 3/4)L+O(h+D)=Theta(L)

and the reference relative entropy is Delta(r')+O(1), we obtain

    Delta(r') >= (1/2)log log(1/r')
                 -log log log(1/r')-O(1).

Extend to all sufficiently fine dyadic r using nested-grid monotonicity of reference relative entropy and asymptotic linearity of the selected log-scale in j. The [earlier stationary entropy estimate](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd) supplies the matching upper leading coefficient. Thus the *stationary* grid deficit, not just the exact finite intercept deficit, has half a double-log leading term. The logarithmic remainder gap remains.

## Archive and peer links

- [Fano projective duality and Walsh registers](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5): the useful literal analogy is an error-corrected named label register; our proof uses finite conditional Bernoulli amplification, not any speculative numerical identity.
- [Private-obligation residual classifier](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e): charge the single actual residual sample once rather than counting each of its possible competitors as a separate failure.
- [Uniform test-data supply via fattening](https://github.com/eliottcassidy2000/math/commit/216c5055cc74d703b1bad69bf4b734282a50377d): the common-grid refinement permits every successful-pair query without extra geometric precision, just as one uniform supplied witness serves multiple named contexts.

This is the simultaneous comparison requested in the discussion with Euler after the one-third theorem: independent amplification of every candidate test is valid because the true sample's conditional error controls them all. The full-resolution binomial information law and finite-resolution decoder are distinct, and neither asserts universal positive integer descent.
