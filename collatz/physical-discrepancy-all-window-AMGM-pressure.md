# All-window AM–GM pressure: stronger physical Collatz discrepancy bounds

This improves the [bivariate exceptional-run](https://github.com/eliottcassidy2000/each-problem/commit/77fc166aa47c1a74947decbf3d053ad28601745a), [joint 111/000](https://github.com/eliottcassidy2000/each-problem/commit/00375bb38cb9635f8dfc23bf98bb32e25e0e855e) and [transition-density](https://github.com/eliottcassidy2000/each-problem/commit/d3f00d8c0bc5fa7fc04f7c1788b2a56631c3d951) factor-count observers. Those estimates used an individual factor's worst-case odd-count lower bound. Averaging the odds along with all other weighted marks gives a strictly stronger deterministic bound, without assuming concentration or a random orbit.

Let a=log_2 3, theta=1/a, and W_N be the span of H_j−theta j, j<=N. Assume the ordinary positive integer shortcut orbit is nonrepeating. The exact affine telescope gives x_j<=3^W_N(x_0+N+1) for j<=N. Let l=ceil(log_2(x_0+N+1)+aW_N)+1. If liminf W_N/log_2N is infinite, all finite lower bounds are immediate; otherwise take a subsequence obtaining a finite liminf. Then l=O(log N) and H_N/N→theta since |H_N−theta N|<=W_N. The N−l+O(1) length-l parity factors starting within the height fence are distinct: l parity bits determine the seed mod2^l, and 2^l exceeds the height fence. Finite initial exceptions to tail restrictions can be omitted.

## All-window weighted sum

Give each factor w a positive weight e^{A(w)}, for example A(w)=h(w) ln u+E_1(w) ln t_1+E_0(w) ln t_0+S(w) ln v. Here h is number of ones, E_i counts overlapping identical triples, S counts switches. The average log weight across **all** the distinct actual factors is asymptotic to the corresponding weighted observed densities times l: each bit or fixed-length mark away from the prefix/suffix boundary occurs in l+O(1) windows and boundary total O(l²) is negligible. In particular the odd density in the averaged weight is theta+o(1), not the worst-case window bound theta−W_N/l.

By AM–GM, the total weight of these distinct factors is at least their number times exp(their average log weight). The total weighted count of the admissible symbolic factor bank is an upper bound on this sum. If the full bank weight has exponential rate λ in length (a bounded multiplicative constant or polynomial is harmless), it follows that

    liminf W_N/log_2 N >= (1/ρ−1)/a,

when ρ>0, where

    ρ = log_2 λ − theta log_2 u − Σ δ_i log_2 t_i − tau log_2 v.

For negative log penalties use an upper bound delta_i or tau on the corresponding actual mark density; for positive penalties use a lower bound. This is valid uniformly along the chosen bounded-discrepancy subsequence. The signs may be mixed: AM–GM acts on the single full exponent, and no simultaneous high-probability window selection is required. If ρ can be made arbitrarily close to zero from above, the span ratio must diverge. The odds weight u can now be less than one too, because its actual average is known on any potentially extremal subsequence.

## Quantified improvements

* Unrestricted binary words: λ=1+u, minimum ρ=H_2(theta)=.949955527188... at u=theta/(1−theta). Thus coefficient .033237921139... rather than the earlier worst-case .02262309677.
* Eventual maximum odd-run length M: decompose into blocks 1^j0, j=0..M (the terminal partial run has bounded length). For x>0 set F=Σ_(j=0)^M x^j, root r=1/F and odds weight u=xF. The weighted renewal pressure is λ=F. Hence ρ_M=min_x [(1−theta)log_2F−theta log_2x], attained when the mean j under the run tilt equals theta/(1−theta) if this is attainable. For M=2, x solves (x+2x²)/(1+x+x²)=theta/(1−theta), x≈3.937184597. Then ρ₂=.359193995585..., giving coefficient **1.125585559399...** for every eventually capped-two divergent/nonrepeating integer trajectory, no coast assumption. Even the exact choice x=4 (u=84) gives 1.1254869261.... This is not pointwise descent.
* Eventual cap-two coast grammar with all lags<=30: the [literal grammar and its critical tape pressure](https://github.com/eliottcassidy2000/each-problem/commit/46741d0e7b4fe6abbf50c4d584c3573bdce55ccb) have deficit d=2l−3h. Any length-l factor is a concatenation of whole words plus two bounded end pieces, so the word pressure also upper-bounds all factor weights up to a fixed factor. The averaged deficit rate is eps=2−3theta. For r=38/25,y=1/78 the exact previous rational certificate is Σ r^length y^deficit<1, yielding ρ<=.069791294923..., thereby giving the physical **liminf discrepancy coefficient >8.4093**. Optimizing the finite renewal polynomial gives numerical exponent .0651753320 and coefficient 9.0495695..., the exact variational form being (1/min_y[-log_2r(y)−eps log_2y]−1)/a. This is a necessary large logarithmic discrepancy in an actual divergent orbit with that eventual lag cap. No such orbit is constructed or excluded.

## The saturation point moves from p* to theta

For full binary language, Jensen against iid Bernoulli(theta) gives pressure lower bound H_2(theta)+theta log_2u+theta³ log_2t1+(1−theta)³ log_2t0+2theta(1−theta)log_2v. With upper triple resources and prescribed transition rate, the joint-average optimum therefore saturates at the unrestricted average rate exactly when

    delta_111 >= theta³ = .2511556922...
    delta_000 >= (1−theta)³ = .05027210893...
    tau = 2theta(1−theta) = .4657147993...

(with corresponding one-sided inequality if only a one-sided transition limit is known). If a constraint is stricter, move its penalty from one in the appropriate direction: the derivative of full pressure at the unrestricted Bernoulli tilt is its exact corresponding iid frequency, giving a strict gain. This is saturation of the stronger all-window method; the earlier p* root and Fisher cone remain correct for the older worst-case-odd-count observer, not for the improved average observer.

For an H1-type long-run cover of fraction f=.4 at selected endpoints, retain both odds and fixed long-one mass. Free-bit entropy per site is at most (1−f)H_2((theta−f)/(1−f))=.57685067796 after sending the long-run cutoff to infinity, giving limsup discrepancy coefficient .46281907550. This follows from the same weighted average or concavity of free-bit entropy over the intervals. The input long-run cover is a separate conditional horn-specific result, not used for the general cap bounds.

The novelty is that every actual factor contributes its named weight once. AM–GM links the orbit-wide average to the full pressure, so it does not spend the discrepancy budget a second time inside the entropy estimate.
