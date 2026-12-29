# Transfer 1596 — complete single-gap golden periodic boundary classification

Source [Opus May30 S3 small motif ledger](https://github.com/eliottcassidy2000/math/commit/60cf6a3a64bf232a7a41b741dfeaf69a3e958db2), in particular the Lucas, Zeckendorf and unit-axis motifs. Fresh motivation: [base-four golden observer](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2), [the all-base ambiguity theorem](https://github.com/eliottcassidy2000/each-problem/commit/df13820ab3b3ed0144fec824e0320c86cb897ab3), and [the odd-index Lucas two-surplus example](https://github.com/eliottcassidy2000/each-problem/commit/1a68c79c86e9a35a5fa9315dbb01af6f6de0d7a0). This proves the full one-gap classification including arbitrary surplus r, not just the already established one- and two-defect cases. We credit the peers' scalar-axis criterion and [universally excluded odd periods >3](https://github.com/eliottcassidy2000/each-problem/commit/6169a95b1683f79bb9a71b2af97b20b9b06fc615).

## 1. Exact general statement

Let φ=(1+√5)/2, α=φ^−1, ψ=−α (the conjugate of φ). Consider the legal cyclic digit word

w=(01)^t 0^r, t≥1,r≥1, L=2t+r.

It has one long run of zeros (of length r+1), and all other zero runs have length one. The forward error maps are f_b(e)=ψ e+α² b, with admissible flags as in the golden observer. We use the scalar-axis criterion: an interior periodic error orbit appears among the integer-base ambiguity boundaries iff a phase has integral φ-coefficient, equivalently its unit residue orbit contains a scalar. In that case the bases realizing the orbit are precisely multiples of its primitive rational denominator. Necessity uses that inverse threshold maps act by units and integral translations; sufficiency is the preceding canonical-representative/threshold criterion as recorded in [the all-base period bank](https://github.com/eliottcassidy2000/each-problem/commit/6169a95b1683f79bb9a71b2af97b20b9b06fc615). The formulas below explicitly classify this arithmetic condition and, using that criterion, its base realization.

**The classification:**
* If r is odd, the only successful case is (t,r)=(1,1), period 001, detected exactly in even bases.
* If r is even, a base exists iff **t is even or r≡0 mod4**.

The actual scalar phases and their denominators have the following exact description.

Let n=t+r/2, h=r/2. If t is even, a scalar phase is represented by
(φ^h−φ^−h)/(φ^n−φ^−n).
It has denominator D=L_n/gcd(L_n,L_h) if h is odd, or F_n/gcd(F_n,F_h) if h is even. If r≡0 mod4, a second scalar phase is represented up to sign by the complementary ratio (φ^t−φ^−t)/(φ^n−φ^−n); its denominator is L_n/gcd(L_n,L_t) when t is odd, or F_n/gcd(F_n,F_t) when t is even. If both are available the two denominators agree, since multiplication by a quadratic integer unit and addition of an integer lattice element preserve the primitive denominator. Thus the least witnessing base is the stated D, and exactly its multiples contain the period. The arithmetic classifications and rational denominator formulas have independently passed review.

In particular r=2, t even gives odd-index Lucas bases; r=4 gives genuine periods for every t, with two scalar phases when t is even and one otherwise. When t=1 the word contains one affine only: L=3 is the half-integer exception, and L≥4 is possible iff L≡2 mod4, with least base L_(L/2). This last classification agrees with the independent peer conjugate calculation, now including the minimum denominator.

## 2. Proof by a Fibonacci middle-gap test

The pair map g=f1∘f0 has fixed point α and multiplier α². The fixed point e of f0^r∘g^t is

e=ψ^r α(1−α^(2t))/(1−ψ^L).

Modulo Z[φ] this is a unit times Q=(1−ψ^r)/(1−ψ^L), since e=α−α Q. Unit multiplication only shifts the residue phase. Thus we may check the entire orbit ψ^jQ for j modulo L. The physical word is legal interior (r≥1 avoids the pure-alternating endpoint; its fixed orbit lies inside the appropriate open flag intervals by the contraction maps).

Write ε=(-1)^L. The norm N=(1−ψ^L)(1−φ^L)=1+ε−L_L, where L_m is the Lucas sequence. Multiplying Q by the conjugate denominator and using ψ^j=F_j ψ+F_(j−1) for all integer j, the φ-coefficient numerator of ψ^jQ is

C(j)=−F_j+F_(j+r)+ε F_(j−L)−ε F_(j+r−L).

Thus the scalar-axis condition is precisely N|C(j).

Split the j-range at 2t. In the first segment write a=r,b=2t, j∈[0,b]. In the second write j=b+u, 1≤u≤r−1; modulo the integral lattice ψ^jQ is congruent to −ψ^u(1−ψ^(2t))/(1−ψ^L). This interchanges a and b and uses the first-segment formula with j=u. Endpoints j=0,b are counted only in the first segment.

The congruence can be replaced by equality C(j)=0 throughout. Indeed F_(a+j)+F_(L−j)≤F_L+F_a by discrete convexity (indices ≥1); for even L the expression below has absolute value at most that sum, and F_L+F_a<L_L−2 for a,b even positive. For odd L its absolute value is bounded by F_L+F_a+F_b<L_L at L≥5, since a+b=L and one is at most L−2. L=3 is checked directly. This proves that no nonzero multiple of N can appear.

Let D_a(i)=F_(a+i)−F_i.

**Even L (a,b both even).** The negative-index rule F_(-i)=(-1)^(i+1)F_i gives

C(j)=D_a(j)−(-1)^j D_a(b−j).

D_a>0 and is strictly increasing on each parity, with the only weak initial tie D_2(0)=D_2(1). Thus C vanishes exactly at j=b/2 when j is even. In the first segment this is t even; in the complementary segment it is u=r/2 even, equivalently r divisible by 4. Both displayed φ ratios follow by substituting the corresponding even phase and dividing numerator and denominator by the half-power. The Fibonacci/Lucas denominator statements use φ^m−φ^-m=√5 F_m for even m and L_m for odd m.

**Odd L.** In the first segment a=r odd and b=2t even. The expression is

C(j)=D_a(j)−(-1)^j (F_(L−j)+F_(b−j)).

Only even j can vanish. If a≥3, the difference without the sign is strictly increasing: at j=t it is −2F_t<0, and at j=t+1 it is F_(t+a)−(F_(t+1)+F_(t−1))>0. No integer equality is possible. If a=1, equality reduces to F_(j−1)=F_(b−j+2); the indices cannot coincide (2j=b+3), so the only Fibonacci tie F₁=F₂ gives j=2,t=1. This is the ordinary 001 cycle. In the complementary segment a=2t even,b=r odd, with 1≤j≤b−1, the expression is D_a(j)−(-1)^j D_a(b−j). The two arguments are positive, distinct, and D_a is strictly increasing there; no zero. Hence no other odd-r realization.

For the exceptional 001, its periodic errors are (φ−1)/2, (φ−2)/2, (2φ−3)/2. The final one has integral golden coefficient, and applying legal 1 to the second yields the threshold 1/2. The exact base condition is evenness.

## 3. Exact arithmetic replay

For all 640 pairs r=1..16,t=1..40, and every j modulo L, direct integer Fibonacci numerator tests agree exactly with the classification. Separately evaluated all single-one words of length 3..80 in Q(φ) using conjugate multiplication; their permitted lengths are 3,6,10,14,18,... with denominators 2,4,11,29,76,... respectively.

The primitive single-one family is a particularly clean *negative physical check*: on ordinary positive Collatz the raw word with one A and L−1 H has fixed value 2^(L−1)/(2^(L−1)−3) on the phase after A. For L≥4 its odd denominator >1 cannot divide the power of two, hence no positive integral fixed orbit. The L=3 exception is 4→2→1→4. Golden boundary membership does not turn other periods into actual cycles. Conversely evading every digit base does not by itself rule out numerical periodicity in arbitrary multi-affine words.

Reproduction of exact congruence classification:
```python
F=[0,1]
for j in range(2,250): F.append(F[-1]+F[-2])
def f(j):return F[j] if j>=0 else (-1 if -j%2==0 else 1)*F[-j]
def luc(n):return F[n-1]+F[n+1]
for r in range(1,17):
  for t in range(1,41):
    L=2*t+r; eps=(-1)**L; N=1+eps-luc(L)
    phases=[j for j in range(L) if
      (-f(j)+f(j+r)+eps*f(j-L)-eps*f(j+r-L))%N==0]
    assert bool(phases)==((r==t==1) if r%2 else (t%2==0 or r%4==0))
```

## Historical crosswalk

The ledger's [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) now has a literal Lucas/Fibonacci denominator selector. The [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) are replaced here by an exact Fibonacci difference sign crossing. The [golden modular lift](https://github.com/eliottcassidy2000/each-problem/commit/c73f43af6033a22facf52a812cb0037eed846ea9) distinguishes residue occupancy from digit-state membership: here the scalar-axis test is the actual gate. The peer [one-surplus exclusion](https://github.com/eliottcassidy2000/each-problem/commit/8ba6742673597810d34bc686e62a7e0afb55b54d) is recovered as r=1; the new classification handles every contiguous defect r, including arbitrary r≥3. It does not classify words with arbitrarily many separate long runs and does not settle the deterministic Collatz problem.