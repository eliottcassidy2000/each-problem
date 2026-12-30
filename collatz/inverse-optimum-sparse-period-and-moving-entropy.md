# One-period Collatz inverse optima: a sharper interval count and a moving entropy law

Inputs: [L13830](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13830_product_on_one_ternary_period/_proof.md) supplies the period and nested weights; [L13828](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13828_adjacent_inverse_maxima/_proof.md) the permanent level winners; [L14167](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14167_limits_of_minimum_inverse_corrections/_proof.md) the first-visit endpoint and escaping component notation. The refinements below do not prove that a component escapes or that none does.

Let T be the shortcut Collatz map, S the odd part of 3x+1 on positive units prime to six, Q_k(x)=∏_{i<k}(1+1/(3S^i x)). Let a_k(y) be the reciprocal maximum of Q_k(x) over S^k x=y, and r_n=a_n/a_{n+1}. Use natural logs for weights and base two for bit counts. Define

    t ∈ (1/2,1) by H₂(t)=t log₂3 = α,
    κ = log₂3 / [2(log₂3 + log₂(t/(1−t)))].

Numerically t≈0.609089768, α≈0.965384442 and κ≈0.356206565.

## 1. Spend injectivity by actual odd count

Let E_k be the set of depth-k winners for unit targets 0<y<2·3^(k+1). Its size is 2·3^k. For any interval I of length Y≥2, uniformly in k and the position,

    |I ∩ E_k| ≪ Y^α / (log Y)^κ.

The same bound holds for **any** collection of those starts on which every S^j is injective for 0≤j≤k and whose cardinality is O(3^k), even without optimality. For the actual E_k, distinct final targets already give this injectivity.

Round Y up to 2^l and ignore a possible final endpoint. For an integer cut J, if k<J use the cardinality bound O(3^J). Otherwise fix a shortcut parity word odd count j≤J. Across all such words together, T^l x ranges in an interval of length ≤2·3^j: the common slope is 3^j/2^l and the offsets lie in [0,(3/2)^j−1]. At this j equal images would give equal odd parts S^j x, impossible. Thus low counts cost O(3^J). **The shortcut length l can exceed k**. Only j≤k matters.

Every word uses one class modulo 2^l. High counts cost at most Σ_{j>J} binom(l,j). For large l choose

    J=floor(t l − log₂(l) / [2(log₂3 + log₂(t/(1−t))) ]).

The tail is bounded by a constant times its first term (geometric ratio bounded away from 1). Stirling and concavity at t bound this by O(l^(−1/2) 2^(lH₂(t)+H₂'(t)(J−tl))) = O(2^(αl) l^(−κ)). The low part has the same bound. Bounded l is absorbed in the constant. This improves the 79/80 exponent of the cited one-period argument without claiming optimality.

## 2. Powers, entropy and one-sided rate

On the first period put w_n(x)=log r_n(S^(n+1)x) for x in E_{n+1}, zero otherwise. Suffix comparison gives 0≤w_n(x)≤1/(3x). For every s>α the shell estimate implies

    Σ_{x>Y} w_n(x)^s ≪_s Y^(α−s) (log Y)^(−κ),    Y≥2.

At each fixed x, L13830's nested full-source weights eventually stabilize, and the period contains every full winner x≤2^(n+1). Hence w_n converges to the permanent weights in the sense Σ|w_n−w|^s→0. The sum of positive changes of Σ w_m^s from m=n onward is O_s(2^((α−s)n)(1+n)^(−κ)): below the cutoff terms only decrease, and above it charge the whole next tail. No corresponding effective rate for negative changes is asserted.

At s=1 these are the log product and its positive-variation bound. Normalizing by total weight (≥log(4/3) from one) gives convergence of Shannon entropy as well as Rényi entropy of every order >α. Indeed choose α<s<1 to dominate the small weights times their absolute logarithms. The same proof gives analytic convergence of the power sums on compact subsets of Re s>α by finite truncation. This is not a claim of a singularity at α.

## 3. A traveling profile on a hypothetical escaping component

Take an escaping component, fix a unit z and put y_i=S^i z. Label y_i by i and each unit by the unique integer level from which it coalesces on this clock. Let D(x)=1/Q_∞(x), b=inf D(x)>0 and B_j the minimum D on level j. These are the L13828 level minima normalized by their common forward limit: B_j strictly increases from b to 1. With m(y) the first-visit endpoint, consider the sequence indexed by j∈Z

    p_i(j) = log r_{i−j−1}(y_i) for j<i, and 0 otherwise.

Then p_i converges in total mass and ℓ¹ to p(j)=log(B_{j+1}/B_j); even Σ|p_i−p|^s→0 for every s>α. Each fixed entry is eventually *identical*. The normalized clock laws converge in Shannon entropy.

Indeed at fixed j the permanent minimizers at j and j+1 both reach y_i for all sufficiently large i. Their inverse product ratio gives the stated eventual value. Both p_i and p are dominated entrywise by 1/(3x) for their corresponding longer-path winners x. For either list these are one per distinct level, so all S^h are injective there. The first proof now needs no cardinality cutoff (take k arbitrarily large in the low-count argument). Thus the same large-x tail estimates hold. For x≤Y only finitely many levels occur, independently of i. This proves convergence in the **named level coordinate**, not just for a sorted multiset.

Finally Σp_i=−log m(y_i) by telescoping and L14167, and Σp=−log b. Uniformly in k≤i,

    log(a_{i−k}(y_i)/m(y_i)) = Σ_{j<k} p_i(j) → log(B_k/b),

where the supremum of the absolute errors tends to zero. This resolves the moving transition between 1 and 1/b, not merely its endpoints. There is no computable bound here on the last meeting date of all small winners.
