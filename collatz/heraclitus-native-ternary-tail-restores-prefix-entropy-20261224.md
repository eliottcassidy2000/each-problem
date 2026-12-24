# Exact recovery of the finite-prefix half-log entropy by a native ternary tail read

24 December 2026. Extends [Lagrange's exact finite affine endpoint entropy](https://github.com/eliottcassidy2000/each-problem/commit/449186c030c9f82d40e810345972ac7987c24709), alongside [Boole's stationary-grid entropy bound](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd). This measures exactly how the stationary suffix restores the hidden odd-count register, conditional on keeping the named finite center. It does not resolve stationary square-grid entropy asymptotics.

Let W be a uniform h-bit shortcut word, K its odd count and C the integer numerator of W(0)=C/2^h. Let Z be an independent stationary real–ternary sample for the fair common-symbol affine process, and X=W(Z), which again has that stationary law. Only the ternary marginal Z_3 is used here; in fact every stationary ternary probability is supported on the units. Write rho for this marginal and
```
R_m=2^h X_3 mod 3^m,     H_j=H(rho mod 3^j), H_0=0.
```
All entropies are natural logarithms. The observable consists of the **exact named C** and the single native ternary read R_m, not the stationary grid alone.

## Exact entropy identity

A stationary ternary mass on 3Z_3 must vanish: E is a unit scaling preserving 3Z_3, and O sends every input to a unit. Thus rho(3Z_3)=(1/2)rho(3Z_3)=0. In the coupling,
```
R_m ≡ C+3^K Z_3 mod 3^m.
```
Since rho is a unit law, if K<m then v_3(R_m-C)=K from the residue; if K>=m then R_m=C mod3^m exactly. Consequently (C,R_m) decodes K∧m with no error. Conditional on C,K, the random R_m has entropy H_(m-K)_+, by the injective shift of the native suffix digits; its distribution depends on K only through K∧m. This proves the exact conditional mutual information
```
I(K;R_m | C)=H(K∧m | C).
```
At fixed K the finite center determines the tape by the parity/carry bijection used in Lagrange's proof. Therefore
```
H(W | C,R_m)=H(K | C,R_m)
            =Pr(K>=m) H(K | C,K>=m),
H(C,R_m)=h ln 2 - H(W|C,R_m) + E H_(m-K)_+.
```
The formula is also a literal support count. Given any center C, write f_C^high for the number of words in its fiber with odd count >=m. All these words produce the identical read R_m=C mod 3^m; all words with smaller odd counts are distinguished by valuation and no same-count ambiguity exists. Fair tape weights are uniform, so
```
H(W|C,R_m)=2^-h sum_C f_C^high ln f_C^high
```
with zero terms omitted. This is why merely measuring the total mean multiplicity or keeping arbitrary low digits is not enough to price the suffix's recovered information.

## Gaussian shell of the remaining tape ambiguity

The pinned finite endpoint theorem gives I(K;C)=O(1) and H(K|C)=(1/2)ln h+O(1) for r=0. Since E={K>=m} is a function of K, the chain rule gives
```
Pr(E) I(K;C|E)<=I(K;C)=O(1).
```
For fixed lambda take m=ceil(h/2+lambda sqrt(h)/2). The binomial Berry–Esseen bound (or elementary local binomial CLT) gives Pr(E)=1−Phi(lambda)+O(h^-1/2). Conditional on E, maximum atom is O_lambda(h^-1/2), hence entropy is at least (1/2)ln h-O_lambda(1). Its variance is O_lambda(h) by the unconditional second moment around h/2; adding uniform jitter and the Gaussian entropy bound gives the reverse inequality. Thus
```
H(W|C,R_m) = (1/2) [1−Phi(lambda)] ln h + O_lambda(1).
```
Exactly the high odd-count tail keeps the half-log loss, while the named ternary tail read restores the complementary fraction of this information. At m=ceil(h/2+sqrt(h ln ln h)) the Hoeffding bound gives Pr(E)<= (ln h)^-2, hence the remaining tape entropy is O(1/ln h) without any stationary marginal rate theorem. At m>=h the tape is decoded exactly, including the all-odd case. This is an entropy consequence of the conditional tagged read, not a universal success assertion for erased or unnamed C.

The stationary square-grid read forgets the exact prefix center. It may also pay the independent suffix entropy E H_(m-K)_+, which is different from the loss of odd-count information. No conclusion about whether the stationary half-log upper entropy deficit is attained follows from this identity alone. One needs a center localization argument compatible with the actual simultaneous spatial grid and the varying native contraction counts.

Three archive lenses: [wild ternary relative units](https://github.com/eliottcassidy2000/math/commit/84327eebe586232d395e26ee8ec419c59b0c91d2) distinguish a named multiplicative unit register from additive quotient data; [forward/inverse permutation overlap conditional entropy](https://github.com/eliottcassidy2000/math/commit/316c6af10d061fe3debcf3d9ed2eceecf6a02f1c) identifies a deterministic common-information coordinate; [pair-chart valuation-tree erasures](https://github.com/eliottcassidy2000/math/commit/8787a32b7ae0414e82c5d9eb3188e565914b2748) prices the part of a valuation cut that remains invisible. Here the exact common coordinate is K∧m, and the entropy transition is proved for the actual stationary suffix conditional on the named center. Nothing here proves ordinary Collatz.
