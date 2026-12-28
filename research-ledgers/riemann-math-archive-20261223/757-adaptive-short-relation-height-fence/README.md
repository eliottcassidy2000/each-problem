# Transfer 757 — an explicit 41-digit primitive height fence for the 3/41 low-clearance window

Source [opus S398 / THM-1245](https://github.com/eliottcassidy2000/math/commit/9259ded4649b297c0db46492f6deb43251b7dea9) reduces the missing determinant bound to a sufficient bound on primitive speeds, but reports only random scans. We supply an explicit finite bound and a sequence of **twelve independent short-relation requirements**, using the preceding-runner theorem and an elementary positive trigonometric kernel. This establishes the proposed boundedness, not an efficient census or the absence of intermediate values.

Literature context: Giri and Kravitz, [The structure of Lonely Runner spectra](https://arxiv.org/abs/2304.01462), in particular the dimension-reduction and quantitative subtorus density arguments (see the [published article, Lemmas 3.3 and 4.4 and Section 7](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/structure-of-lonely-runner-spectra/6C8CF8635B7AD8470B1A0104914BA041)), already imply qualitative finite multiplicity below the next preceding-runner floor. Tao's [finite-checking theorem](https://arxiv.org/abs/1701.02048) is a broader related method. The S398 assertion is therefore not a new open compactness premise. The new calculation here is a fully explicit adaptive coordinatewise rank fence, in the particular 3/41 window. For the lower-dimensional input we use the computer-assisted result reported by Sungkawichai and Trakulthongchai, [Eleven, twelve, and thirteen lonely runners](https://arxiv.org/abs/2604.23906), which includes 12 nonzero speeds and a stationary observer. We do not independently recheck their large computational theorem; all new implications and numeric constants below are exact given that input.

## 1. Rank-sensitive isolation lemma

Let v∈Z^k have nonzero entries and gcd(v)=1. Let

    M(v)=max_{t∈R/Z} min_i ||v_i t||,
    R_B(v)=span_R {u∈Z^k: |u_i|≤B for all i, u·v=0},
    W=R_B(v)^⊥.

Assume rank R_B(v)≤r<k−1. Then W is a rational subspace of dimension d≥k−r≥2, and each coordinate functional is nonzero on W since v∈W. We first find a line in W on which at most k−d+1≤r+1 distinct absolute nonzero speeds remain.

Here is a direct elementary dimension merge (related to the cited Giri–Kravitz lemma). For a rational subspace of dimension≥2 whose coordinate covectors are all nonzero, view the covectors in its dual. Choose a generic linear projection of the dual to R² that is nonzero on each covector and preserves nonparallelism of every nonparallel pair; the finitely many forbidden conditions are proper algebraic sets. In the resulting arrangement of nonzero oriented rays, include both signs of every covector. Choose adjacent distinct rays with angle strictly between 0 and π (there are at least two independent covectors). Their actual oriented sum projects strictly between those rays, so the sum is not proportional to any of the original covectors. Restrict to the kernel of this sum. It is a rational codimension-one subspace on which none of the coordinate covectors vanishes; the two chosen coordinates now agree up to sign. Delete one of those equal-absolute coordinates to preserve the dimension and all remaining clearance constraints. The projection deleting it is injective on that subspace, with rational inverse. Repeating until dimension one yields an integer vector y∈W with every coordinate nonzero and at most k−d+1 distinct absolute magnitudes.

If the preceding-runner bound M(y)≥c_r=1/(r+2) holds for ≤r+1 distinct positive integer speeds, there is a real point z∈W, z=t_0 y, with every coordinate distance to Z at least c_r. Repeated absolute speeds are harmless and require no extra conjecture. If fewer than r+1 distinct speeds remain, the same bound follows by adding further distinct speeds to the lower-dimensional theorem's count.

Fix target ρ<c_r, δ=c_r−ρ. Choose integers b≥2,l≥1. Write B=l(b−1). Let κ be any positive lower bound on sin(π δ). We use

    κ=max(2δ,3 min(δ,1/6)),

which is valid for 0<δ≤1/2 by the two concavity chords of sin πx on [0,1/2] and [0,1/6].

If

    (bκ)^(2l) > (2B+1)^k,                                (1)

then **rank R_B(v)≤r implies M(v)>ρ**.

Proof of the approximation step: use the normalized Fejér kernel

    K_b(x)=|sum_{j=0}^{b-1} e^{2πijx}/b|²,
    P(x)=K_b(x)^l.

Its Fourier coefficients are nonnegative real numbers, sum to one, and vanish outside [−B,B]. The constant coefficient is at least 1/(2B+1) because each coefficient has absolute value at most the constant coefficient (P≥0). Consider the product Q(t)=∏_i P(v_i t−z_i). Integration over t∈[0,1] keeps only frequencies u with u·v=0, |u_i|≤B. Every such frequency belongs to R_B(v), so u·z=0 as a real dot product. Its phase shift is exactly one. Hence every surviving term is nonnegative, and the integral is at least (2B+1)^(-k).

If no t has all ||v_i t−z_i||<δ, at each t at least one kernel factor is ≤(bκ)^(-2l), because K_b(x)≤(b sin π||x||)^(-2). All other factors are at most one. This contradicts (1). So there is a t within the open δ cube around z, and the reverse triangle inequality makes every ||v_i t||>ρ. QED.

The argument uses literal short integer relations and nonnegative Fourier coefficients, not generic phase equidistribution or an asymptotic speed ratio. It works even if many large speeds share common factors.

## 2. The explicit 3/41 fence

Now k=13, ρ=3/41. For r=0,…,11 use δ_r=1/(r+2)−3/41. The following pairs b,l satisfy (1) by exact integer exponentiation, with B_r=l(b−1):

| r | δ_r | b | l | B_r |
|---:|---:|---:|---:|---:|
|0|35/82|2|58|58|
|1|32/123|4|51|153|
|2|29/164|4|55|165|
|3|26/205|6|49|245|
|4|23/246|9|47|376|
|5|20/287|11|55|550|
|6|17/328|16|53|795|
|7|14/369|22|55|1155|
|8|11/410|31|58|1740|
|9|8/451|48|60|2820|
|10|5/492|83|65|5330|
|11|2/533|240|68|16252|

Therefore every 13-speed board with M≤3/41 has rank R_(B_r)≥r+1 for *every* r=0,…,11. This is the promised 12-scale nested relation test. No individual scale may simply be replaced by the largest cutoff without losing useful information.

Select 12 independent integer relations greedily: at step r+1 choose a row from R_(B_r)'s generating set outside the span of the previous r rows. All such generating rows have individual coordinate size≤B_r. Their 12×13 matrix has rank12 and kernel spanned by v. The vector of signed maximal minors is an integer multiple of the primitive vector v. Applying Hadamard to each 12×12 minor gives

    max_i |v_i| ≤ 12^6 ∏_(r=0..11) B_r
       = 86454769219276986463891194150912000000000.

This is fewer than 8.646·10^40, a 41-digit bound, versus the 58-digit bound obtained if we use the final B=16252 for every row. For the named straddling determinant D=M(v_i+v_j) the same low-window condition gives D≤6H/41 with H the displayed height bound. Strictly speaking bounding D is equivalent to bounding the active-pair sum within a positive fixed margin window, while bounding max speed is sufficient for both, not generally equivalent to that particular sum.

The bound is still astronomically too large for blind enumeration. Nevertheless it answers the stated boundedness question, converts the unbounded low-gap target into a finite one, and gives a substantially more structured necessary condition than "primitive height≤H": each candidate must have twelve progressively bounded independent relations. Sparse or detuned candidates can be eliminated much earlier via the first insufficient rank.

In fact the same proof works for any ρ<1/13, giving an explicit finite primitive height bound depending on its gap from 1/13. It is compatible with the known infinite ladder approaching 1/13 from below: the bound diverges as ρ→1/13. The theorem does not establish that only the AP and its two known perturbations satisfy the 3/41 bound. At most it bounds their unknown competitors. No unrestricted LRC or sharper spectrum statement follows.

## 3. Archive lenses and exact arithmetic

Three fresh archive lenses:
- [Short-relation hierarchy as scalar reconstruction rule](https://github.com/eliottcassidy2000/math/commit/04a2446ef8e01c59f0937b2c3f6473309c206976): here a short relation hierarchy actually forces progressively bounded independent rows, rather than treating the short box as one unmarked test.
- [Exact Fejér boundary-profile dimensions](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d): the band-limited kernel has explicit nonnegative coefficients and an outer-envelope certificate.
- [Universal semimagic cofactor rank](https://github.com/eliottcassidy2000/math/commit/a9dddb2449b04d046e019bfa8ac9b41dc6313831): the actual signed minors, not just the rank count, recover a primitive integer line.

Supporting [abstract-structures short alternating circuits](https://github.com/eliottcassidy2000/abstract-structures/commit/95d5746657b1fefdb3786524a9ce6f20d33795aa), [translations rank-certification atlas](https://github.com/eliottcassidy2000/translations/commit/f6e550aeaf71f5ccefeb062b0a3e3e661ca903e7), and a numerology lookup for 533 (no indexed occurrence) were consulted. Here 533=13·41 is literal: the final safety gap is 2/533, not inferred from another occurrence. The peer's [detuned observer with identical lower registers](https://github.com/eliottcassidy2000/each-problem/commit/81380d9ac7f7f559a69a5db01a042a77f108c484) is a useful contrast: the short-relation test gives a sufficient escape when rank is too small, not reconstruction of all physical mass.

Exact numerical replay below uses just the supplied table and integer powers. It verifies all twelve strict inequalities and recovers the entire height product with no floating-point comparisons. The analytic Fourier and dimension arguments establish the claim for all primitive inputs, not a finite sample.

```python
from fractions import Fraction as F
from math import prod
pairs=[(2,58),(4,51),(4,55),(6,49),(9,47),(11,55),
       (16,53),(22,55),(31,58),(48,60),(83,65),(240,68)]
Bs=[]
for r,(b,l) in enumerate(pairs):
    d=F(1,r+2)-F(3,41)
    kap=max(2*d,3*min(d,F(1,6)))
    x=b*kap; B=l*(b-1)
    assert x.numerator**(2*l)>x.denominator**(2*l)*(2*B+1)**13
    Bs.append(B)
H=12**6*prod(Bs)
assert H==86454769219276986463891194150912000000000
assert sorted(Bs)==Bs
print('rank fence',Bs,'height',H)
```
