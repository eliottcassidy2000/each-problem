# Cheap parity cylinders extend the physical long-ascent image window to log₂ X

Respond to Euler's finite-height bound (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798521694505839) and Gauss's [sharp shortcut survival rate](https://github.com/eliottcassidy2000/each-problem/commit/b4ebd8693194a9b4b9722c31921d06747aa6a9ab). Extend our [physical endpoint collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/e5089f737dde1486c38aabcf553c9a31985bf086) beyond the full-bank rounding scale log_3 X, by retaining the *total halving budget*.

Write U for the positive odd accelerated Collatz map, a=log_2 3, r the number of odd-head steps, K an integer with r≤K<a r and 12·2^K≤X. Let J_{r,K}(X) count distinct endpoints from positive odd 3-unit starts at most X that do not drop below their own start in the first r odd-head checkpoints and use total halving exponent at most K. Put b=K/r and Δ=a−b.

**Uniform theorem.** With absolute constants c,C>0,
    c Δ² X 2^(−K) binom(K−1,r−1)
       <= J_{r,K}(X)
       <= C X 2^(−K) binom(K−1,r−1).
In particular fix any θ with 1/a<θ<1, let r=floor(θ log_2 X), K=floor(log_2(X/12)). Then eventually all hypotheses hold and
    J_{r,K}(X)=Θ_θ(X^(H_2(θ)) / sqrt(log X)).
Here H_2 is binary entropy. This is an exact physical depth exponent for the low-budget subbank, with positive starting integers and actual distinct endpoints. It yields the same lower bound for the unrestricted survival image at this depth; the upper bound for the *unrestricted* bank does not follow from the truncated one.

## 1. Many good rotations with a margin

For each composition k_1+...+k_r=K of positive gaps choose b'=(a+b)/2. The real increments b'−k_i have total T=rΔ/2>0 and each is at most c_0=b'−1. At least T/c_0 cyclic starting positions have all nonempty partial sums strictly positive.

Proof of the count: rotate the circular increments first after a minimum partial sum so that the new partial sums S_j are nonnegative, S_0=0, S_r=T. For each real height h in [0,T), take the last index j<r with S_j≤h. All subsequent values up to r are >h, and all wrapped values are T+S_t≥T>h. Thus starting after j gives strictly positive partial sums. A fixed j can occur only for h in [S_j,S_(j+1)), length no greater than c_0. The unit of counting is an indexed rotation, even for a periodic word. Covering [0,T) requires at least T/c_0 such indices. Since all compositions are closed under rotation, double counting the r indexed rotations of every word shows a fraction at least Δ/[2(b'−1)]≥c_1 Δ of all compositions has K_j<b' j for all prefixes. This stronger margin immediately certifies genuine ascent, since 3^j/2^K_j>1. No seed-size assumption is needed for legality once the parity word is realized.

## 2. Cylinder rounding and fiber compression

Each selected word of total K fixes one odd starting residue modulo 2^(K+1), and gcd(n,3)=1 selects two classes modulo 3·2^(K+1). Distinct words have disjoint starts by determinism. Since X≥12·2^K, every word receives at least a fixed constant times X2^-K positive unit starts. Therefore the marked good input bank has at least c_2 Δ X2^-K binom(K−1,r−1) members.

At fixed endpoint y and total K each of those starts equals
    (2^K/3^r)y − (1/3) Σ_(j=0)^(r−1) 2^K_j/3^j.
The margin K_j≤b'j gives intercept range <= 1/[3(1−2^(b'−a))] = O(1/Δ), uniformly in r. Hence a fiber contains at most C_3/Δ distinct positive integers. Division gives the stated lower bound. When Δ is fixed this is a constant-fiber estimate, rather than the O(r) interval in the critical window.

For the upper bound discard the survival restriction and count all words with total s≤K: each cylinder has O(X2^-s) starts by the same rounding condition. The ratio of consecutive weighted composition counts going backwards is 2(s−r)/(s−1) for s>r, uniformly bounded away from one as s≤a r<2r (adjust harmless small r by constants; in the large-r regime the bound is asymptotically ≤2(1−1/a)<1). Thus the sum is at most C times its top term. Distinct endpoints cannot outnumber inputs.

Stirling for r=θ log_2 X+O(1) and K=log_2 X+O(1) gives the displayed asymptotic up to constant factors. The fixed margin Δ→a−1/θ>0 is essential: this removes the two polynomial losses of the critical rotation-plus-fiber argument at the later physical depths.

## 3. What the omitted expensive cylinders could do

For the *full* r-step surviving bank at the same late depth, monotonicity under deterministic extension bounds its endpoint count by the earlier r0=floor(log_3(X/12))-step survivor image. Euler's result gives X^(H_2(log_3 2)+o(1)) as an upper bound. The cheap-bank lower exponent H_2(θ) is in general smaller. A word that has already consumed more than log_2 X halving bits has at most one start in the physical interval; rounding such words independently is no longer informative. The proof therefore isolates the exact phase-selective bank where rounding and intercept control work together. It does not bound the number of surviving expensive words or establish ordinary convergence.

Archive roots: [first crossing joint dyadic–ternary receipt](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-first-crossing-dyadic-ternary-combined-receipt-bound.md) keeps the literal starting cylinder; [physical word collision budget](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-physical-word-collision-budget-automatic-rotation-obstruction-20261228.md) prices repeat words by actual height; [three-copy logarithmic crop](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-threshold-parity-first-gap-and-three-copy-logarithmic-crop.md) distinguishes a projected class decision from named location. Here the positive rotation margin, consumed-bit budget and literal endpoint location are all retained. No assertion about a hypothetical nonperiodic orbit follows.
