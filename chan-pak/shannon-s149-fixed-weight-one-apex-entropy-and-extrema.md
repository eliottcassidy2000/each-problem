# S149: exact fixed-weight one-apex extremal charts and two-ended entropy fence

Rotation 59/5413. Source [S149 one-apex formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/spectrum/FINDINGS.md). The fair binary-product distribution is already established in [October20 product density](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md) and [November22 one-apex](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/chanpak_matching_folds_branching_20261122/ONE-APEX.md). The new scope is exact fixed-weight extrema and two-sided exponentially shrinking tail counts under a fixed number of physical one bits. The [December11 Ferrers height law](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/kaczynski_ferrers_hamilton_height_laws_and_marked_jump_geometry_20261211.md) already applies entropy dimension to a related marked biased rail; we retain fixed physical weight instead of independent original bits. No unrestricted Chan–Pak claim.

## 1. Named Ferrers swap and exact extrema

Use b_0...b_(m−1), b_0=1,b_(m−1)=0, to encode a strong apex over a transitive chain. Let a=#1, b=m−a=#0. Historical identity:

    H=2 + #01 adjacent + sum_(i<j) b_i(1−b_j)2^(j−i−1).

Swap an interior adjacent 01 at j,j+1 to 10 (1≤j≤m−3). Then EXACTLY

    ΔH=2 + sum_(i<j−1) b_i 2^(j−i−1)
         + sum_(k>j+2) (1−b_k)2^(k−j−2).

Indeed the reversed pair creates 1, earlier 1's move their zero partner right by one, and later 0's move their 1 partner left by one. The adjacent-ascent count changes by −1+(1−b_(j−1))+b_(j+2). Adding cancels the opposite immediate-neighbor indicators and leaves the displayed expression. This is an even positive Ferrers edge length, at least2, with remote powers retained. Thus the fixed-weight directed sorting order is strictly monotone.

At fixed a,b the unique maximizing physical word is 1^a 0^b, and the unique minimizing physical word is 1 0^(b−1) 1^(a−1) 0. (If one block is degenerate the two words coincide.) Summing their geometric rectangles gives

    H_max(m,a)=2^m−2^a−2^b+3,
    H_min(m,a)=2^(m−2)+2^(a−1)+2^(b−1)+1_{a,b≥2}.

For maximum, only the all-one then all-zero pairs contribute; for minimum, the endpoint pair contributes 2^(m−2), the two adjacent side rectangles contribute 2^(a−1)−1 and 2^(b−1)−1, and there is one ascent iff both interiors are nonempty. The uniqueness follows by sorting inward or outward until there is no eligible interior swap.

Thus at m≥5 both global extrema are attained at balanced a,b (up to exchanging the counts); at m=4 the minimum9 has extra degenerate weights. Orders m=2,3 are direct. These are extrema of actual one-apex words, not the extrema of all strong tournaments. In particular the lower height cost is exponentially high even at the most favorable weight.

## 2. The finite-weight phase law and exponential endpoint windows

Let M=m−2, k=a−1; choose uniformly from the binom(M,k) interiors of weight k. Define X=Σ b_j2^(−j), Y=Σ(1−b_(m−1−j))2^(−j), and Z=H/2^(m−2). Both phase variables lie in [1,2]. All terms with i<j in XY reproduce the weighted inversion sum exactly after scaling, and terms with i>j contribute at most m after rescaling. Therefore

    |Z−XY| ≤ (m+2)2^(2−m).

For integers r with 4≤r≤(m−8)/2, define L_r={Z−1≤2^(−r)} and U_r={4−Z≤2^(−r)}. For either event E_r we have the explicit count sandwich (binomial coefficients zero outside valid indices):

    binom(M−2r−6,k−r−3) ≤ |E_r| ≤ binom(M−2r+2,k−r+1).       (1)

Proof: for L_r, pin the first r+3 interior bits to0 and the last r+3 to1. Then X−1 and Y−1 are ≤2^(−r−3); XY−1≤3·2^(−r−3). For U_r pin first r+3 to1 and last r+3 to0. Then 2−X,2−Y≤2^(−r−3), so 4−XY≤4·2^(−r−3). The error bound is <2^(−r)/4 throughout the stated range (m≥16). The fixed weight leaves exactly the lower binomial count in either case. Conversely either event forces both coordinate distances from the corresponding endpoints to be ≤(5/4)2^(−r), since 1≤X,Y≤2. Hence the first r−1 interior bits and last r−1 must have the respective fixed patterns: a wrong digit there contributes at least 2^(−r+1). Counting the remaining weight gives the upper bound. The two marked intervals are disjoint; the count is not a product of marginal probabilities.

Now k/M→p∈(0,1) and r/M→α with 0<α<min(p,1−p). Stirling's formula in (1) proves the same exact exponential rate at BOTH endpoints:

    lim (1/M) log2 P(E_r)
      = (1−2α) h₂((p−α)/(1−2α)) − h₂(p),                    (2)

where h₂ is binary entropy. This is an actual count of physical words, including multiplicities of H, not a count of distinct outputs. At p=1/2 the rate is −2α. For α>min(p,1−p) and α<1/2 the upper binomial is zero eventually. So near either extremum, the finite fixed-weight supply has a sharp linear depth ceiling, and its entropy cost is nonlinear for asymmetric shores. This extends the fair product law beyond fixed-width convergence: it operates at exponentially small normalized windows, even as the two marked shores use a positive fraction of the entire chain.

## 3. Fixed-weight local limit and a singular biased rail

For fixed p as above, any fixed number of first and last internal bits are asymptotically mutually independent Bernoulli(p) under the uniform fixed-weight law, by the hypergeometric sampling formula. Therefore Z converges in distribution to XY with independent

    X=1+Σ_(j≥1) A_j 2^(−j), A_j~Bernoulli(p),
    Y=1+Σ_(j≥1) B_j 2^(−j), B_j~Bernoulli(1−p).

Tail errors bounded by 2^(−j) justify first passing to a fixed prefix then letting it grow. At p=1/2 this is the credited fair product law. For general p, E[Z]→(1+p)(2−p), and Var[Z]→s[(1+p)²+(2−p)²]+s², s=p(1−p)/3, by independence and geometric variance summation.

Both endpoint masses of the limiting distribution are Θ(ε^β) as ε↓0, β=−log₂(p(1−p)): requiring the marked pair of opposite r-bit prefixes has probability (p(1−p))^r; the same necessity/sufficiency argument as (1) with O(1) change in r gives constants depending on p. Formula (2), however, replaces this independent-prefix power law with the exact depletion correction when r is proportional to M. One cannot extrapolate the independent density to that scale.

If 2h₂(p)<1, the limiting output law is singular with respect to Lebesgue measure despite full topological support [1,4]. Proof: typical binary prefixes of length ℓ for either coordinate occupy ≤2^((h₂(p)+η)ℓ) cells eventually almost surely by the strong law and elementary binomial bound. Their joint typical set has Hausdorff dimension ≤2h₂(p), by covering at dyadic depths and taking countable unions for the onset time. Multiplication is Lipschitz on the square, so the pushforward is carried by a Lebesgue-null set. Every finite prefix has positive probability, hence full support. This fixed-weight limit retains a fractal structure even though all original allowed words at that weight have the same coarse composition. No converse absolute-continuity claim at 2h₂(p)≥1.

## 4. Shared research dictionary

* [December11 Ferrers marked jump geometry](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/kaczynski_ferrers_hamilton_height_laws_and_marked_jump_geometry_20261211.md) separates rare local move height from scalar H. The exact swap above proves monotone fixed-weight sorting, while (2) prices a long two-ended move; neither is uniform random sampling of H.
* [S217 run entropy](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md) bounds inventory from few runs. Here even when runs are unrestricted, spending r matched bits at BOTH ends changes the remaining entropy by a precise depletion term. The two guards are not independent at macroscopic depth.
* [S148 quadratic fold observer](https://github.com/eliottcassidy2000/each-problem/blob/b0c91dec6ad786a5189cf3a8e9e84379396b14ed/square-sum/shannon-s148-two-phase-edge-error-and-optimal-fold-bit.md) recovers two common phases after a conditional bit. In this problem the two phases share a global weight constraint. Their local limit is independent, their shrinking-scale law is not; retaining global weight as third coordinate is essential.
* [Peer S176 read-head bound](https://github.com/eliottcassidy2000/each-problem/commit/fe4a30db57776e0c0b0af1a57f81298800e99c00) charges actual marked endpoints. Our entropy fence likewise requires 2r named physical places; counting only r abstract pairs would get the fair rate wrong by a factor2. [Peer S185 two-lane CRT](https://github.com/eliottcassidy2000/each-problem/commit/5c3fe40bffd110ab8fe85c55af4e9eca214c320e) is the arithmetic analogy: joint phase constraint replaces multiplication of unconditional marginal rates.

## 5. Reproduction

All 131071 words at m=2..18 checked by the O(m) recurrence below, along with 458753 legal adjacent-swaps, fixed-weight minima/maxima, and 130 tail-count binomial bounds. Max observed scaled-back discrepancy |H−2^(m−2)XY|≈7.44445. These finite checks support the exact algebra, not the asymptotic proof.

```python
from itertools import product
from math import comb
def H(w):
    total=2; p=0
    for i,x in enumerate(w):
        total+=int(i>0 and w[i-1]==0 and x==1)
        if x==0: total+=p
        p=2*p+x
    return total
def C(n,k): return comb(n,k) if 0<=k<=n else 0
for m in range(2,19):
    d={}
    for mid in product((0,1),repeat=m-2):
        w=(1,)+mid+(0,); a=sum(w); h=H(w)
        d.setdefault(a,[]).append(h)
        for j in range(1,m-2):
            if w[j:j+2]!=(0,1): continue
            z=w[:j]+(1,0)+w[j+2:]
            delta=2+sum(w[i]*2**(j-i-1) for i in range(j-1))+sum((1-w[k])*2**(k-j-2) for k in range(j+3,m))
            if H(z)-h!=delta: raise ValueError((w,j))
    for a,A in d.items():
        b=m-a
        if min(A)!=2**(m-2)+2**(a-1)+2**(b-1)+int(a>=2 and b>=2): raise ValueError((m,a,'min'))
        if max(A)!=2**m-2**a-2**b+3: raise ValueError((m,a,'max'))
        for r in range(4,(m-8)//2+1):
            for n in (sum((h-2**(m-2))*2**r<=2**(m-2) for h in A),sum((2**m-h)*2**r<=2**(m-2) for h in A)):
                if not C(m-2*r-8,a-r-4)<=n<=C(m-2*r,a-r): raise ValueError((m,a,r,n))
```
