# The finite affine endpoint loses exactly a half-log of tape entropy

2026-12-24. This is the exact finite-resolution companion to [the stationary grid entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd). It does not identify the stationary grid's asymptotic deficit.

Start at any fixed dyadic rational r, including r=0, and evaluate an h-symbol fair word as a formal affine expression at r. Let Y_h be that endpoint, and K_h the number of odd symbols. Use natural logarithms. Then
```
H(Y_h) = h ln 2 - (1/2) ln h + O_r(1),
H(K_h | Y_h) = (1/2) ln h + O_r(1),
I(K_h;Y_h) = O_r(1).
```

First, at fixed h and odd count k, the integer carry C is injective in the word (decode its first parity from C mod 2, remove its contribution if odd, divide by two, and repeat). The affine endpoint at fixed k determines C. Consequently the pair (Y_h,K_h) determines the complete tape, so its joint entropy is exactly h ln 2. The binomial odd count has entropy (1/2)ln h+O(1): a central-binomial atom bound gives the lower bound, and adding independent uniform jitter on [0,1) and using the Gaussian variance entropy bound gives the upper bound. Hence H(Y_h)>=h ln 2-(1/2)ln h-O(1).

For the reverse inequality, retain one highest-odd-count tape per formal endpoint. Let s be the order of 3 modulo the reduced dyadic denominator, taking s=1 when the denominator is 1. With Haar X in Z_2, choose Y=r+3^(-s)(X-r). This is Haar in Z_2 too; the offset (1-3^(-s))r is 2-adically integral and lies in Z[1/3]. The [Plasma pair lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156), with d=-s and that intercept, bounds failure of adjusted coalescence by O_r(h^(-1/2)); the denominator penalty is zero (also at r=0). If adjusted coalescence succeeds, the Y-word has s extra odd steps and the two words coincide as formal endpoints at r, by the [affine companion identity](https://github.com/eliottcassidy2000/each-problem/commit/91699b4065885182e2c0773c0d5aaaaa98eef571). Thus the X-word is not the retained tape. Since X's parity vector is fair, the number of distinct endpoints is at most O_r(2^h/sqrt(h)). Entropy is bounded by the logarithm of support size, completing the matching upper bound. The other identities follow by the chain rule.

The result says almost all the half-log uncertainty of the odd count is lost when only the exact affine endpoint is observed. It is stronger than saying that some pairs collide, but it is not a stationary-grid lower bound. At the prefix length needed to couple the real coordinate at a prescribed square grid scale, support size alone is much larger than the number of grid cells. Controlling the joint spatial distribution of those collisions is the outstanding step.
