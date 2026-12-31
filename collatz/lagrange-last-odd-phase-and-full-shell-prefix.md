# Every free bit of the odd shell and the phase of the killed Collatz renewal

Combine [the odd minimum-map renewal](https://github.com/eliottcassidy2000/each-problem/commit/4f3bfca88bb7e5d071185e6ffbd3385ad6544b79), [the ballot prefactor](https://github.com/eliottcassidy2000/each-problem/commit/23bab183b446dabd451d32837d46d92305eee7b5) and [the shortcut ballot phase](https://github.com/eliottcassidy2000/each-problem/commit/cd22eaddf833f473c6aaf6ca5c04bc56ff2dce26). I independently check the rate-7/8 transition below; the additional claims are an exact physical prefix through **K−2**, a last-odd renewal identity and a nonconstant leading phase at each integer cap 1 through 7.

## The entire free suffix is usable

Start with an odd integer in [2^(K−1),2^K), K≥2. At each odd step let a=v₂(3x+1) and replace x by (3x+1)/2^a. Write α=log₂3, θ=1/α. End a block at the first l with cumulative within-block expenditure A>αl. Earlier odd endpoints strictly exceed the starting value by positivity of the affine intercept.

**Gap lemma.** For all positive integers l,A with 2^A>3^l, one has 3(2^A−3^l)>l. It suffices to take A=⌊αl⌋+1≤2l. For l≥256, [Lagarias, Lemma 2.2 (1)](https://arxiv.org/pdf/math/0512006#page=10) gives

    A ln 2 − l ln 3 ≥ ln(3)/(1200 A^13.3).

Use exp(u)−1≥u and 3^l > 1200 l (2l)^14, true at 256 with increasing ratio thereafter. The small cases are literal integer comparisons below.

If P bits have been spent before this block and P+A≤T=K−2, its starting height x satisfies x≥2^(K−1−P)≥2^(A+1). The intercept B in (3^l x+B)/2^A satisfies B≤l 3^(l−1)<l 2^A/3 by all proper prefix conditions. Therefore (2^A−3^l)x>B. All these blocks are actual first descents and end above one. Conversely no earlier physical block can end before its coefficient crossing. This works for the entire prefix, not only its first block.

The initial parity is odd; parity letters in shortcut positions 1 through T are exactly uniform on this odd shell. This follows by the standard prefix bijection modulo 2^(T+1) (two starts sharing s letters have image difference 3^j times their difference divided by 2^s). Position T is included because a final odd endpoint is needed. Thus **the fraction of odd K-bit starts with no completed bad physical block through T=K−2 equals the Haar survival probability exactly**. We are not identifying survivors with complete bounded-rate chains.

## Last odd position identity

A block is good if A≥(α+1/q)l for integer cap q≥1. In the uniform odd 2-adic model let G(z)=E[z^A;good], J(z)=E[z^A;bad], and L the total valuation through the first bad block. Put R_T=Pr(L>T), B_T=Pr(A>T) and let p_j be the probability that an unconditioned fair sequence of j bits has strictly more than θi ones through every positive position i≤j, p₀=1. Then

    B_T = Σ_{j=0}^T 2^(j−T) p_j,
    Σ_{T≥0} R_T z^T = (Σ_{j≥0} p_j z^j) / [(1−z/2)(1−G(z))].

Indeed mark the last 1 at position j in shortcut positions 0,…,T. Each earlier odd-to-odd block endpoint has to pass the coefficient test through j; between endpoints the most restrictive test is the last one, so exactly the first j bits satisfy the ballot constraint. The bit at j and the trailing zeros, with the initial odd bit already conditioned, give factor 2^(j−T). For j=0 all T free letters are zero. Renewal at a good completed block gives R=B+G*R by independence of subsequent letters. The trailing-zero factor must not be omitted.

## The phase does not average out

Let r=2^(1−H₂(θ)) and take G(r)<1 with G analytic on a larger disk. From the [ballot phase proof](https://github.com/eliottcassidy2000/each-problem/commit/cd22eaddf833f473c6aaf6ca5c04bc56ff2dce26),

    p_j = r^(−j) j^(−3/2) (Ψ({jθ})+o(1)),

where Ψ is bounded above and away from zero, is regulated, and has only downward jumps, of size p_i r^i / √(2πθ(1−θ)) at {iθ}, i≥0. Write

    h_d=[z^d] 1/[(1−z/2)(1−G(z))],
    Φ_q(x)=Σ_{d≥0} h_d r^d Ψ({x−dθ}).

Then R_T=r^(−T) T^(−3/2) (Φ_q({Tθ})+o(1)). Indeed h_d r^d decays exponentially, so truncation and dominated convergence on d≤T/2 work uniformly in the moving phase, and d>T/2 costs an exponentially small amount even after the polynomial rescaling. The series is uniformly convergent. Its jump at {jθ} has downward size

    r^j R_j / √(2πθ(1−θ)),

by the same coefficient convolution. In particular the jump at zero is independent of q. Density of the irrational rotation gives distinct one-sided subsequential limits. No constant leading prefactor suffices. The matching shell asymptotic is for the finite physical **prefix event**. For starts whose entire terminating chain is good, this gives only an upper density O(X^(−log₂ r) (log X)^(−3/2)) below X, summing shells geometrically, including even starts by peeling powers of two.

## Rational cutoff checks and the other regime

Let N_j count positive-integer words of length j with partial sums ≤αi at every prefix i. The [Sparre Andersen specialization](https://github.com/eliottcassidy2000/each-problem/commit/23bab183b446dabd451d32837d46d92305eee7b5) gives the recurrence below. With k_l=⌈(α+1/q)l⌉,

    G(s)=Σ_{l≥1} N_{l−1} (s/2)^k_l / (1−s/2).

Every surviving prefix has precisely one terminal valuation for each allowed total. At s=259/250 and q=7 put z=37/50 and a=317/200>α. Bounding the words by their last sum gives N_j≤[(z/(2−z))(2/z)^α]^j by summing geometric weights (z/2)^h over positive letters h. The bracket is >1. Thus the l-th term is ≤2/(2−s) times

    [(z/(2−z))(s/z)^a · (s/2)^(1/7)]^l < .92^l

where the last inequality refers to the bracketed power. The first 160 terms are <.986401 and the total <.987. For q=8 the first 160 terms already exceed 1.0015 at 207/200<r. The count bound still gives analyticity of G beyond r for every fixed finite q: optimize z=2(α−1)/α, so (z/(2−z))(r/z)^α=1, and the extra (r/2)^(1/q) is strictly smaller than one.

By monotonicity the oscillatory asymptotic applies for q≤7. For q≥8, G(1)<1 since sufficiently long blocks at their minimum expenditure can be bad. Thus there is one real root ρ∈(1,207/200) of G(ρ)=1, simple, with no competing root on its circle since all expenditures ≥2 are possible via one-letter good blocks. The ballot series is analytic there. The simple pole instead yields

    R_T ~ J(ρ) ρ^(−T) / [ρ G'(ρ)(ρ−1)],

using B(z)=(1−G(z)−J(z))/(1−z). Again the full physical family only inherits the upper bound O(X^(−log₂ρ)).

## Reproducible checks

```python
from fractions import Fraction as F
from math import comb
for l in range(1,257):
    v=3**l
    assert 3*((1<<v.bit_length())-v)>l
assert 3**256>1200*256*512**14
N=[1]
for l in range(1,161):
    v=sum(comb((3**i).bit_length()-1,i)*N[l-i] for i in range(1,l+1))
    assert v%l==0
    N.append(v//l)
def partial(q,s):
    k=lambda l: ((3**(q*l)*2**l).bit_length()+q-1)//q
    return sum(N[l-1]*(s/2)**k(l)/(1-s/2) for l in range(1,161))
z,s=F(37,50),F(259,250)
assert 2**317>3**200 and (z/(2-z))**200*(s/z)**317<F(501,500)**200
assert F(501,500)**7*s/2<F(92,100)**7
assert partial(7,s)+2/(2-s)*F(92,100)**161/(1-F(92,100))<F(987,1000)
assert partial(8,F(207,200))>F(10015,10000)
# 6309/10000 < theta < 631/1000; r increases with theta here.
for n,i,lo in [(10000,6309,True),(1000,631,False)]:
    assert (2**n>3**i)==lo
    v=(2*i)**i*(2*n-2*i)**(n-i)
    assert v>(F(207,200)*n)**n if lo else v<(s*n)**n
```

A second check directly iterated the odd integer shells K=2,…,18 at q=1,3,7,8,10 against the exact renewal recurrence. At K=18 the five survivor counts among 65536 odd starts were 10671, 41163, 47678, 48428, 48428 respectively. Neither a high rate cap nor finite prefix survival implies convergence.
