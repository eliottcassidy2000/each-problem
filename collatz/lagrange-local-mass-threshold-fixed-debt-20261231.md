# A sharp conditional mass exponent on every bounded-debt inverse Collatz tree

31 Dec 2026. A deduction from Plasma's [Weighted inverse blocks](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L426-L670), used as a theorem at the indicated revision, not a new formal verification. It answers the **lower** conditional mass question, not just an upper Frostman bound. Related: [prefix debt](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3), [actual heights](https://github.com/eliottcassidy2000/each-problem/commit/a5229838092dd13b37eebbedb7fd403a41caa189), [intrinsic contraction](https://github.com/eliottcassidy2000/each-problem/commit/0457a9011d92305bf2e4a96424c837f21d8d825f), and [three live exits](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8).

**Claim.** Fix integer B≥3. At every positive root prime to three there is a probability on all live ends such that for every marked ancestor u and descendant v,

    μ([v])/μ([u]) ≥ c(B,s) (x_u/x_v)^s

whenever s>s_B. Here x is actual positive integer height. One law works at all marks of a tree, with the same constant across roots. No such law exists for s<s_B, even allowing the constant to depend on the root. The endpoint s=s_B is not asserted. The same threshold is the Assouad dimension in the height metric below. It is not asserted to be the Hausdorff dimension.

At B=36 the exponent is strictly between **0.98763105144 and 0.98763105145**. The corresponding raw-time exponent is strictly between **0.41503737650 and 0.41503737651**. Thus even an exponent below 1 suffices for the relative height guarantee. This does not give an absolute floor, positive natural density, or a forward convergence claim.

## Which tree?

Use inverse shortcut letters 0: y→2y and 1: y→(2y−1)/3, keeping only integral positive outputs prime to 3. Start the debt at zero. From b the next states are

    τ₀(b)=max(0,b−4),   τ₁(b)=b+3.

Discard any crossing of B. These are exactly the forward maximum-prefix debts under prepending. Equivalently 7j−4n≤B for every contiguous segment with n letters and j ones. Debt decreases inside any initial zero run in a macro, so this is also the six-wait / two fertile exits collar when macro nodes are retained. Keep simple paths and prune vertices without infinite simple continuation, so that even at a periodic root we are considering first arrivals, not repeated circuits. There is always an infinite doubling ray. Different retained paths have different endpoints by deterministic forward first hitting. For a nonperiodic root there is no simplicity obstruction. The statement concerns the live unit tree, not the isolated 3-divisible hairs.

For a segment let D=2^n/3^j. Uniformly,

    D ≥ 3^(−B/7) 2^(δn),  δ=1−(4/7)log₂3 > 0,
    c_B D ≤ x_v/x_u ≤ D.

Indeed, each inverse odd step contributes a correction factor 1−1/(2y) with y the previous site. Its negative natural log is ≤1/y. Distinct y first bound the cost by 1+ln n. Thus at each intermediate time i≥1 the site is ≥3^(−B/7)2^(δi)/(exp(1)i), using x_u≥1. Reinserting this in the cost bound gives at most 1+exp(1)3^(B/7) Σ_{i≥1} i·2^(−δi), uniformly on all simple segments. This is why the actual-height constant is independent even of a small starting root.

## Finite matrix

Use parameter a=1 for height and a=0 for raw time, putting D_a=2^n/3^(aj). Use the matrix M_s on 0,…,B with the following contributions, omitting forbidden edges:

    b → τ₀(b)   weight 2^(−s)
    b → τ₁(b)   weight 2^(−s) 3^(as−1).

The threshold is the unique positive s with spectral radius ρ(M_s)=1. At zero the radius exceeds 1: at state 0 there are both return words 00 and 10. For s'>s the row sums of powers at s' are at most those at s times 3^(aB(s'−s)/7)2^(−δn(s'−s)). Thus the radius decreases strictly to zero. For a=1 at s=1 this is a fair-bit chain killed by sufficiently many successive ones, so s_B<1. For raw time the same happens at s=log₂(4/3) with odd probability 1/4. Initial state zero allows every word allowed from any other state, so the row sum at zero equals the maximum row sum at every length.

## Why the averaged matrix controls the worst marked site

For any s above the threshold we prove

    Σ_{v below u at distance n in letters} D_a(u,v)^(−s) ≤ C θ^n,   θ<1.   (1)

For fixed large K split into consecutive blocks of K shortcut letters and a possible short remainder. Forget inter-block debt compatibility, starting each block at zero. Group its admissible words by odd count k=0,…,K. Write N(K,k) for group size. All words in a group expand to ordinary inverse strings with K doublings and k subtractions-divisions, no consecutive subtractions-divisions, with unique decoding. Each has weight w(K,k)=2^(−sK)3^(ask). A legal concatenation from x_u has total offset equal to x_u modulo 3^(total odd count).

Apply the infinity-norm part of the cited weighted block theorem separately for each list of k's. K stays fixed as n grows. Its error is 2^o(n) uniformly because the expanded length lies in [n,2n]. The cost per nonempty group is at most w(K,k) max(1,N(K,k)/3^k). Summing over lists factors, with bounded cost for the remainder. The complete-block factor is at most

    (K+1) 3^(aBs/7) 2^(−δsK) + (M_s^K 1)_0.

The first term pays for even a single concentrated word in each group. The second is the exact root average. Both go to zero, so we can fix K with sum below 1 and absorb the subexponential error. This proves (1). Averaging alone would not justify this step.

Let P(u) sum D_a(u,v)^(−s) over the subtree, including u. Then 1<P(u)≤C' uniformly by (1). Assign each child z the transition probability

    D_a(u,z)^(−s) P(z)/(P(u)−1).

These probabilities sum to one. Replacing each denominator by P(u) and telescoping gives μ([v] | [u]) ≥ D_a(u,v)^(−s)/C'. For height use the uniform carry bound above. Conversely (1) also bounds the total number of descendants with x_v≤R x_u by O_{B,s}(R^s) for R≥1. In particular a fixed finite cap cannot give positive linear counting density.

## Sharpness inside each single tree

For a reset start, average over uniform units modulo 3^(n+1). A particular word with j ones is legal on a fraction exactly 3^(−j): integrality fixes one class modulo 3^j and two of its three lifts leave a unit. For j>0 the specified class is itself a unit. This follows by composing the inverse formulas: if the inverse odd letters are at positions h_i starting at one, the required residue is Σ_i 3^(i−1)2^(−h_i). Each prefix congruence follows from the last, and a nonunit intermediate endpoint cannot be followed by a legal inverse odd step or finish at a unit. The j=0 case is immediate. Thus the average weighted level sum before first-return pruning is (M_s^n 1)_0, exponentially large for s below threshold.

Every finite maximizing class can be realized at a nonperiodic marked site of debt zero inside **any** given tree. First double sufficiently often to clear debt and get off any cycle (the doubling values are unbounded, while a cycle through the root is finite). Denote the site by y. Choose a fixed L with 4L≥3. For desired unit z modulo 3^(n+1) put z'=2^(−L)z there. Choose e in 1,…,6 so 2^e y=1+3z' modulo 9. Then choose w≥0 solving

    64^w 2^e y = 1+3z'  mod 3^(n+2).

This is possible since 64 generates the subgroup 1 mod 9, by v₃(64^(3^i)−1)=2+i. Use 6w+e−1 zeros, one inverse odd, then L zeros. The odd endpoint is a unit, the debt peaks at 3 and resets, and the resulting site is in the requested class. A site feeding a nonperiodic site cannot be periodic. Every subsequent legal finite word therefore survives and can be extended by doubling.

At that mark the length-n cylinders are disjoint, so a uniform lower bound would imply their weighted sum is bounded by the reciprocal constant, a contradiction as n grows. Here x_v/x_u≤D suffices. Crucially the witness mark can depend on n. This proves sharpness for conditional mass, not failure at one fixed root scale.

## Metric interpretation

At a vertex v from the root set H(v)=D_a(root,v)·3^(a b(v)/7). Use 1/H of the longest common prefix for distance. Each edge multiplies H by a number between 2^δ and 2, even when integer height falls. This is equivalent up to bounded factors to the running maximum height normalized at the root (or 2^n for raw time). In particular it retains the reflected debt, not just the residue of the seven-step clock.

The conditional lower bound gives a covering by O((R/r)^s) balls of radius r inside any ball of radius R: stop at the first prefix with H≥1/r, using the bounded overshoot. Conversely if such a covering bound held at exponent t below the threshold, choose s strictly between t and threshold. Group the descendants at one letter depth n by H(v)/H(u) in [2^l,2^(l+1)). Distinct descendants in a group can be represented by ends separated by more than 1/(2^(l+1)H(u)). Thus the covering bound gives O(2^(lt)) of them. Summing O(2^((t−s)l)) contradicts the unbounded level sums just proved. This identifies the Assouad dimension, i.e. the worst local covering exponent, without identifying typical growth.

## Exact arithmetic check for B=36

The log series uses u=(a−1)/(a+1) and bounds the remaining terms by a geometric sum. Alternating Taylor bounds for exp(−t) on (0,1) enclose the weights. The integer iterations only generate positive test vectors. The final componentwise comparisons certify the two spectral sides even for a reducible matrix.

```python
from fractions import Fraction as F
def ln(a):
    u=F(a-1,a+1)
    v=2*sum(u**i/i for i in range(1,81,2))
    return v,v+2*u**81/(81*(1-u*u))
def expneg(t,n):
    assert 0<t<1
    z=ans=F(1)
    for i in range(1,n+1):
        z=-z*t/i
        ans+=z
    return ans
D=10**24
def bound(t,lo):
    return F((expneg(t[1],19)*D).__floor__() if lo else (expneg(t[0],20)*D).__ceil__(),D)
def test(B,s,lo,raw):
    r=bound([s*v for v in ln(2)],lo)
    k=F(1,3) if raw else bound([(1-s)*v for v in ln(3)],lo)
    L=[]
    for b in range(B+1):
        row=[(max(0,b-4),r)]
        if b+3<=B:row.append((b+3,r*k))
        L.append([(i,(v*D).__floor__() if lo else (v*D).__ceil__()) for i,v in row])
    w=[D]*(B+1)
    for _ in range(1000):
        z=[sum(v*w[i] for i,v in row) for row in L]
        if (all(a>D*b for a,b in zip(z,w)) if lo else all(a<D*b for a,b in zip(z,w))):
            print(B,float(s),lo,raw,_)
            return
        w=[max(1,v*D//max(z)) for v in z]
    raise AssertionError
for raw,v in [(False,98763105144),(True,41503737650)]:
    for i in [0,1]:test(36,F(v+i,10**11),not i,raw)
```

The four certificates pass at iterations 509, 527, 78, 77 respectively (zero indexed). No step asserts a self-similar physical law at criticality or that a forward orbit reaches this tree.
