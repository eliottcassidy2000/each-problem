# F6 base16: global optimality of the two-valued nonzero 256-coset witness

Source [Dec22 F6 base16 256-coset witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md) proves sharp entrance within a subgroup-invariant family and an explicit 8192-phase bank. Extend to **all** functions with the same two distinct nonzero values on F_q^*, without assuming any multiplicative invariance. This does not cover extra zero values on F_q^* or other palettes.

## General two-value theorem

Let q be an odd prime, a,b∈F_q^* with a≠b. Let f(0)=0 and f(x)∈{a,b} for all x≠0, with both attained. Represent f by its unique polynomial of degree≤q−1. Let R be the exceptional set {x≠0:f(x)=a}, m=|R|. A necessary condition to lower degree below q−1 is
```
(a−b)m+b(q−1)=0 modq.
```
It fixes m uniquely in [0,q−1]; if no valid 1≤m≤q−2 is possible every such f has degree q−1. Otherwise, with m0=min(m,q−1−m), the universal lower bound is
```
deg f ≥ q−1−m0.
```
Equality occurs iff the smaller of the two color classes is a coset of a multiplicative subgroup (in particular m0 divides q−1). Thus the optimal two-value sector, when equality is possible, can be counted without restricting to invariant functions at the outset.

### Proof

For each u≠0 let I_u(X)=1−(X−u)^(q−1), the indicator of u. Then
```
f(X)=b X^(q−1)+(a−b) Σ_{u∈R} I_u(X).
```
For 0≤j≤q−2 the coefficient of X^(q−1−j) in I_u is −u^j, since binom(q−1,j)≡(−1)^j. At j=0 this yields the displayed degree-lowering condition. For 1≤j≤q−2 the corresponding coefficient in f is −(a−b) times the jth power sum S_j(R). Replacing a,b and using the complement allows the smaller set of m0 vertices to be exceptional instead (the complete multiplicative group has zero power sums through q−2).

If deg f<q−1−m0, the first m0 power sums of the exceptional set vanish. Newton's identities, with 1,...,m0 units modulo q, force all its elementary symmetric polynomials through m0 to vanish, contradicting its nonzero product. Hence the lower bound. Equality forces S_1,...,S_(m0−1)=0, so its monic root polynomial is X^m0−C with C≠0, and the exceptional set consists of all m0 roots in F_q^*. Pick any one root u; every ratio of another root to u is an m0th root of unity. Since there are m0 distinct such roots, m0|q−1 and the set is exactly one coset. Conversely a coset of the order-m0 subgroup has those lower power sums zero and nonzero m0th sum m0 u^m0. Provided the leading-degree count condition holds, it attains the bound. This proves necessity of multiplicative invariance in the equality case rather than assuming it.

## Application to the physical F6 three-point palette

Take q=67280421310721 and the archived actual cube-lift palette {0,a,b} with a=−255b and b≠0. If f has no additional zeros on F_q^* (both a,b used), its leading-degree cancellation condition is
```
−256b·m + b(q−1)=0 modq,
m=(q−1)/256 = 262814145745.
```
Indeed 256m≡−1 modq has the unique solution in [0,q−1] because q≡1 mod256. The minority class is a. Thus every two-value-on-nonzero function in this palette has degree at least
```
q−1−(q−1)/256 = 67017607164975.
```
Equality occurs exactly when the a-fiber is one of the 256 multiplicative cosets of the unique order-(q−1)/256 subgroup. For each of the archived 32 distinct physical b-values there are exactly 256 such degree-optimal functions, totaling 8192. Distinct b give distinct functions because b is the strict majority value, and distinct cosets differ on an actual argument. This is a full optimality theorem inside this zero-excluding two-nonzero-value sector; it does not claim that 8192 are all degree-255L common-lift phases if zeros at other nonzero arguments or fourth palette values are allowed.

As a small exact sanity check, q=17 and a=−3b gives minority count4 and optimal degree12, exactly four cosets, as direct polynomial interpolation confirms. The proof generalizes the geometric sum construction in the source to a sharp moment obstruction (the first minority-size power sums), rather than using a size-limited coset enumeration.

Three archive roots: source F6 zero relation a+255b=0, S330 interpolation/delayed signal tariff, S332 7-adic full joint fiber structure. Fermat’s primitive-leg moment atom reconstruction exploits the same Newton-identity method in a completely different carrier, and Klein’s weighted subset counts emphasize why the remaining zero-allowed and four-value cases cannot inherit this sector restriction. No π approximation or Fermat-prime classification follows.
