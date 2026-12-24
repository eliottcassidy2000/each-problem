# Carmichael chamber: exact square bands and the π²/12 one-change height constant

Status: proved asymptotic for *word counts* among dagger-fixed source prefixes, and exact inverse in the zero-change chamber. Neither a singleton asymptotic nor Chan–Pak coverage theorem.

The [Nov 7 S14 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/PROOF.md) bounds the two-change chamber by O(√X log X), and proves all singleton values must belong to it. We determine the exact leading term of this chamber **before** quotienting by coincident values.

Use the physical state s=(D,E,U,d), initial t=(1,0,2,1), and moves O:(D,0,2U,d), Z:(D−E+U,d,2U−d,d), J:(D−E+U,D−E,D+U,D). The [physical adjoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/physical-adjoint/PROOF.md) identifies F(t.A A†)=K(s,s), s=t.A. In physical coordinates

    K(s,s)=(U−d)²+2d(D−E)+E².

The physical inequalities d≤D−E≤U−d and 0≤E≤d imply, writing W=U−d,

    W² < K(s,s) ≤ (W+d)².

## 1. A square-root band decoder

On a J-free tail of length k from a seed with W=W0,d fixed, the two moves act as W→2W+d (O), W→2W (Z). Thus W runs exactly through 2^k W0+d i, 0≤i<2^k. As W0≥d, the W-lists are separated by at least d within and across lengths. Their K(s,s) square bands are disjoint, even when an endpoint is attained (lower endpoint is open). This proves an exact inverse for every fixed seed's diagonal words, uniformly in depth.

For the initial seed d=1,W0=1, the union of W-lists is every positive integer W exactly once. Therefore each integer square band (W²,(W+1)²] contains **exactly one dagger-fixed value** F(t.A A†). It follows from S14's parity law that there is exactly one N of odd M_0(N) in each such band (N>1), and the count up to X differs from floor(√X) by at most one. This is not a count of singletons: odd multiplicity may exceed one. The W index recovers the half word by the digits following its leading 1, with O=1,Z=0. No search.

## 2. Sharp two-change chamber asymptotic

Let C₂(X) count words A A† with exactly two J letters and value ≤X, i.e. half word A=P J Q with P,Q arbitrary binary words over O,Z. Put Y=√X. Then

    C₂(X) = (π²/12) Y log₂ Y + O(Y)
          = (π²/(24 log 2)) √X log X + O(√X).

This includes all words, even those previously excluded from the candidate singleton chamber by JZ/OJ twins. The asymptotic is for the unrestricted dagger-fixed chamber in S14 Theorem 5; uniqueness needs the stricter chamber and a collision theorem.

### Prefix law and suffix law

Let l=|P|, k=|Q|, n=l+k. Choose P,Q independently uniformly among their lengths, viewing Z as bit z_i=1 (O=0) in P. The recurrences give exactly

    U_P / 2^l = 2 − Σ_{i=1}^l z_i 2^(−i) =: a_l,
    D_P = 1+Σ_{i=1}^l z_i(U_(i−1)−E_(i−1)).

Since E lies in {0,1}, and U_(i−1)=2^(i−1) a_l+O(1) (omitted binary digits), divide by 2^l to obtain

    D_P / 2^l = a_l v_l + O((l+1)2^(-l)),
    v_l = Σ_{i=1}^l z_i 2^(i−1−l).

The leading and reversed bit addresses converge jointly to independent uniform a∈[1,2], v∈[0,1]. Quantitatively, match the first floor(l/2) bits of P to the first digits of 2−a, and the last floor(l/2) bits (reversed) to those of v; fill each remaining tail independently. This produces independent uniforms with deterministic errors O(2^(−l/2)). It explains why the two addresses are not independent at finite length but their overlap has summable error.

At J the seed has W0=U_P and d=D_P. The suffix binary address x_k (O=1,Z=0) is uniform on {0,1,...,2^k−1}/2^k, independently of P. Hence

    W_final / 2^n = a_l + (D_P/2^l) x_k.
    0 < √K(s,s) − W_final ≤ D_P ≤ 2^(l+1).

After coupling x_k to independent uniform x∈[0,1], the normalized square-root height differs from

    T = a (1+v x)

by at most O(2^(−l/2)+(l+1)2^(−l)+2^(−k)). The limiting CDF G is Lipschitz with constant ≤1: conditional on v,x, T is uniform on [1+vx,2(1+vx)], density ≤1. Consequently the difference of the empirical CDF and G is bounded uniformly by the same summable error (also at l=0 or k=0, using a larger absolute constant).

### Summation across insertion positions

For fixed n, sum the CDF over all n+1 possible J positions. The deterministic error bounds sum to O(1), so the number of half words of n ordinary letters passing height Y is

    2^n [(n+1)G(Y/2^n)+O(1)].

There are no words with n>h=floor(log₂ Y), since W_final≥2^n, by S14's height inequality. Write Y=2^h y, 1≤y<2. Summing, with j=h−n and the geometric tails bounded, gives

    C₂(X) = h 2^h Σ_(j≥0) 2^(−j) G(2^j y) + O(2^h).

The apparent log-periodic coefficient unexpectedly cancels. Conditional on b=1+vx∈[1,2], G(s)=E[g(s/b)] where g(t)=0 for t≤1, t−1 for 1≤t≤2, and 1 for t≥2. For every z∈[1/2,2], direct summation gives

    Σ_(j≥0) 2^(−j) g(2^j z)=z.

Indeed for z≥1 the j=0 linear term is z−1 and the remaining tail is 1. For z≤1 the j=1 linear term is (2z−1)/2 and the remaining tail is 1/2. Take z=y/b. Thus

    Σ_(j≥0) 2^(−j) G(2^j y)
      = y E[1/(1+vx)]
      = y ∫₀¹∫₀¹ (1+vx)^(-1) dv dx
      = y Σ_(r≥1) (-1)^(r−1)/r²
      = y π²/12.

The expansion follows, with h replaced by log₂Y at cost O(Y). The series identity follows by separating even terms from ζ(2)=π²/6. All estimates are uniform in y.

## 3. Exact finite controls

Integer enumerator, independent of the limiting law, evaluated C₂(4^h) for h=4,...,15:

    22,65,190,478,1159,2742,6344,14374,32115,70986,155425,337774.

Ratios to h·2^h increase from 0.34375 to 0.6872029622. The proven limiting constant is 0.8224670334; the O(2^h) remainder need not be small relative to h·2^h at these short lengths. These finite counts do not test a singleton conjecture.

```python
def move(s,b):
    D,E,U,d=s
    if b==0: return D,0,2*U,d
    if b==1: return D-E+U,d,2*U-d,d
    return D-E+U,D-E,D+U,D
def K(s):
    D,E,U,d=s
    return (U-d)**2+2*d*(D-E)+E*E
for h in range(4,16):
    count=0
    for n in range(h+1):
        for l in range(n+1):
            for mask in range(1<<n):
                s=(1,0,2,1)
                for i in range(n+1):
                    if i==l: s=move(s,2)
                    if i<n: s=move(s,mask>>i&1)
                count += K(s)<=4**h
    print(h,count)
```

## 4. Connections and proof targets

- [March 22 S20m score ambiguity](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a): counting preimages is a stronger obligation than evaluating a given chart; the square bands give a complete marked inverse, not an unmarked spectrum.
- [July 2 S15 HNF completeness](https://github.com/eliottcassidy2000/math/commit/aecb00fa95d87955bb0f630622cf1152baadb21f): normal forms make exhaustiveness algebraic rather than empirical; the half-word square-band decoder plays that role here.
- [July 18 S318 covering-min ladder cutoff](https://github.com/eliottcassidy2000/math/commit/df28d6853629b17dad547fcf624b3d014ced2263): a ladder can be exactly solved without capturing global extrema. The closed chamber asymptotic likewise does not settle the spectrum.
- [Germain's general bounded-defect window](https://github.com/eliottcassidy2000/each-problem/commit/a7c407a2bcdb40c4b478d949a0023a988d1fdba3) and [Littlewood's independent U·V product law](https://github.com/eliottcassidy2000/each-problem/commit/e1d0a6eba48b8deb8f14c204c0ef834966751ea4): physical address debts and two-sided bit independence. Here the product is a(1+vx), and the exact dyadic sum turns the reciprocal into ζ(2)/2. The appearance of π is an analytic identity, not evidence for another conjecture.

Next: determine value collisions or find a second partner. A sharp word budget alone cannot establish eventual coverage or the absence of singletons.

## 5. The actual singleton-eligible chamber

Theorem 3 of S14 further requires P nonempty ending Z and Q either empty or beginning O. For l,k≥1 these are precisely the highest bits of the reversed prefix v_l and the suffix x_k, respectively; each must be 1. Under the coupling of Section 2, conditioned on both bits, v and x are independent uniforms on [1/2,1], independent of a. The unrestricted word fraction is 1/4. The same summable error estimates apply (for l=1 or k=1 use the trivial constant bound), and cases k=0 contribute O(Y); l=0 is excluded. Therefore the candidate singleton-eligible word count is

    C₂^eligible(X) = c_* Y log₂ Y + O(Y),
    c_* = ∫_(1/2)^1∫_(1/2)^1 (1+vx)^(-1) dv dx
        = Σ_(r≥1) (-1)^(r−1)(1−2^(-r))²/r²
        = 0.1615389172... .

The integral is smaller than one quarter of the full π²/12 coefficient, because both marked bits force the multiplicative height larger. The alternating series bounds the displayed approximation by its next term. This is an exact asymptotic for the necessary word chamber, not sufficient for singleton status: many eligible words share values with other words.
