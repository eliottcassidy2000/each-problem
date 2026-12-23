# S169 — generalized Pascal-slope Zeckendorf normal forms, exact carry gas, and a 2→3 parity threshold

Named rotation 2356. [S169 additive-basis/Farey source](https://github.com/eliottcassidy2000/math/commit/dfb9c8c2a6d79ba7e49af4c3348b9ff2b12107c9), [explicit gap-d row extension](https://github.com/eliottcassidy2000/math/commit/e0056e96c3efd37f6b2340132bb132ad2c0db91c). The source distinguished Pascal-slope counts from Zeckendorf's unique carry section. We give that section at **every gap d**, solve its full increment cost distribution, and find a sharp parity transition for literal tournament-star walks. This is a concrete recursion/tiling dictionary; it does not imply Goldbach, Pollock or general LRC.

## 1. All-gap canonical normal form

Fix integer d>=1. Let A_d(0)=1, A_d(n)=n+1 for 0<=n<d, and for n>=d,

    A_d(n)=A_d(n−1)+A_d(n−d).

This counts length-n binary words in which any two ones differ in address by at least d. The fixed weight count for k>=1 is binom(n−(d−1)(k−1),k); k=0 contributes 1. d=1 is ordinary binary (A_1(n)=2^n), d=2 is Fibonacci/Zeckendorf (A_2(n)=F_(n+2)), d=3 is the gap-three Narayana-type row.

**Theorem.** Assign site i (0-based) weight A_d(i). The legal n-bit words biject, in increasing lexicographic order from highest bit, onto every integer in [0,A_d(n)−1]. Thus this is a complete unique normal-form numeration for every fixed d, not merely a count of spaced supports. Proof: words without top bit enumerate [0,A_d(n−1)−1] inductively. Words with top bit have that weight A_d(n−1) plus the canonical unrestricted lower word of length max(n−d,0), enumerating the following consecutive interval. The recurrence joins the intervals exactly; n<d base states 0 or one bit give weights0,1,...,n. Thus greedy lex descent gives a unique address at every integer.

## 2. Sharp successor carry and refined row

For each increment N→N+1 below the top, let J=j denote the highest changed bit. It changes 0→1. All old lower j bits must be the maximal legal suffix: ones at j−1,j−1−d,...>=0; all new lower bits zero. Exactly R=ceil(j/d) old ones are erased and one new one installed. This is the exact weighted identity A_d(j)−1 = sum of those lower weights. The higher prefix must have no ones at j+1,...,j+d−1 (would make the new one illegal); beyond that it is arbitrary legal. Consequently the exact pivot histogram on the A_d(n)−1 increments is

    # {J=j}=A_d(max(n−j−d,0)),   0<=j<n.

In particular, since pivot creates one bit and removes R, max literal arc flips=1+ceil((n−1)/d), attained at the top pivot. Total flips over the ordered complete integer interval is exactly

    2(A_d(n)−1)−ceil(n/d).

Proof of aggregate: the last word has ceil(n/d) ones and the first word zero. Every increment contributes one new one at its pivot, so total erasures=(A_d(n)−1)−ceil(n/d).

Refined generating polynomial retaining both endpoint digit counts:
    Σ_{increments} z^J x^(#old ones) y^(#new ones)
      = Σ_{j=0}^{n−1} z^j x^ceil(j/d) y · B_(max(n−j−d,0),d)(xy),
where B_(m,d)(t)=Σ over legal m-words t^(#ones), whose coefficients are the Pascal-slope fixed-weight row above. This is an explicit two-ended transfer with a shared high prefix, not independent endpoint populations.

## 3. Exact all-d limiting carry gas

Let λ>1 solve λ^d=λ^(d−1)+1. The positive recurrence has a unique simple dominant root λ (equality in the triangle inequality for another root on |z|=λ would force z=λ). Hence A_d(n)~C_d λ^n with C_d>0. From the exact pivot histogram, for an increment sampled uniformly from all n-bit increments,

    P(J=j) → (1−1/λ) λ^-j     (j fixed).

The probabilities sum to1, so this is full discrete convergence in total variation. For R=ceil(J/d),

    P(R>=r) → λ^(-((r−1)d+1)), r>=1.

The limiting mean erasures is exactly one, and mean arc flips exactly two, **independent of gap d**. Indeed λ^-d=1−λ^-1, so sum of the geometric tail is λ^-1/(1−λ^-d)=1; the finite exact total-cost formula yields the same limit without an unjustified interchange of moments. The limiting fraction of same-parity increments (an even number of literal flips) is

    P(R odd)=1/(2λ−1).

It is 1/√5 in the Fibonacci case d=2. This measures actual carries, not just row counts or average support size. It also shows why a bounded mean cost conceals occasional unbounded reset length.

## 4. A genuine graph threshold from gap2 to gap3

Encode each legal n-bit word as a tournament on n+1 labelled vertices with marked root, its nth star-arc orientation determined by the corresponding bit, and all other edges held fixed. The graph of legal one-star-arc flips is the induced gap-d independent-set graph on the physical star. It is bipartite by weight parity.

Let D_d(n)=Σ_{legal words} (−1)^(#ones), the color-size imbalance. Then

    D_d(n)=1−n for 0<=n<d,
    D_d(n)=D_d(n−1)−D_d(n−d) for n>=d,
    Σ_{n>=0} D_d(n)z^n = (1−z−...−z^(d−1))/(1−z+z^d).

At d=1, D(n)=0 for n>=1. At d=2 the imbalance is exactly periodic6, 1,0,−1,−1,0,1,... . At EVERY d>=3 the parity imbalance has exponential limsup: set ρ_d=max{|x|: x^d−x^(d−1)+1=0}. Then

    1<ρ_d<λ_d, limsup |D_d(n)|^(1/n)=ρ_d.

Proof: product of the roots has absolute value1. If all roots have modulus<=1, every root lies on the unit circle, and a monic real polynomial with constant1 must be reciprocal. But x^d−x^(d−1)+1 is not reciprocal for d>=3. Thus ρ_d>1. Triangle inequality gives ρ_d<=λ_d; equality would force x^(d−1) and −1 on the same negative real ray, and x^d likewise, forcing x positive real, impossible. Finally there is no cancellation between numerator and denominator of the generating function: at a denominator root, (1−z)(1−z−...−z^(d−1))=1−2z+z^d=−z≠0. So the radius of convergence is precisely 1/ρ_d. This also proves normalized parity imbalance tends to zero exponentially, despite unbounded absolute imbalance.

Consequences: along an exponential subsequence of dimensions, no Hamilton ordering of the physical star states by only single-arc flips can include all legal words. Any ordering of them has at least |D_d(n)|−1 same-parity jumps (since alternation can separate at most one more majority vertex than minority); each such jump requires at least two flips. For d2 the bipartite count obstruction never arises; no sufficiency claim for a Hamilton ordering from parity alone. This is a mathematically precise 2→3 transition in **carry exclusion radius**, not a claimed equivalence with Moore graph degree, Pollock, or Fermat primes.

## 5. Integer replay

90 parameter panels, 72,378 canonical words and 72,288 physical increment transitions, n<=15 and d<=6. 
```python
from collections import Counter
controls=words=steps=0
for d in range(1,7):
    A=[1]
    for i in range(1,16): A.append(i+1 if i<d else A[i-1]+A[i-d])
    for n in range(1,16):
        M={}
        for b in range(2**n):
            I=[i for i in range(n) if b>>i&1]
            if all(j-i>=d for i,j in zip(I,I[1:])):
                s=sum(A[i] for i in I)
                assert s not in M
                M[s]=b;words+=1
        assert set(M)==set(range(A[n]))
        h=Counter(); C=0
        for u in range(A[n]-1):
            x,y=M[u],M[u+1]
            j=(x^y).bit_length()-1
            r=((x^y)&((1<<j)-1)).bit_count()
            assert r==(j+d-1)//d and y>>j&1 and not (x>>j&1)
            h[j]+=1;C+=1+r;steps+=1
        assert [h[j] for j in range(n)]==[A[max(n-j-d,0)] for j in range(n)]
        assert C==2*(A[n]-1)-(n+d-1)//d
        controls+=1
assert (controls,words,steps)==(90,72378,72288)
```

## Archive links and transfer

* [S139 affine word carry versus depth moments](https://github.com/eliottcassidy2000/each-problem/commit/934ff879888eae5ee404152aea87f15e4297ef9a): a numerical response can lose address depth; our bivariate carry row recovers the precise pivot and shared prefix, not just total cost.
* [S142 exact depth erasure/partition](https://github.com/eliottcassidy2000/each-problem/commit/2955b04d4c3efe3327d9eae98ecaf38df124c3f7): independent subset-sum code requires a named admissibility rule. Here gap-d spacing is an actual canonical additive basis with no duplicate numerical sums.
* [S168b rooted winding metagraph](https://github.com/eliottcassidy2000/each-problem/commit/69ee5ef2a689949336a1714876baa420c9d7c3db): distinct chart extension/deletion degrees depend on run geometry; the marked star graph is a different physical induced cube, and its parity obstruction is exact.
* Shannon's [S159 overlapping reversed-edge Fibonacci ensemble](https://github.com/eliottcassidy2000/each-problem/commit/d104e01e0d93c32022e7a7f50757ed7cb09823fc) and Cauchy's [S259 sum/product transport component census](https://github.com/eliottcassidy2000/each-problem/commit/79ec2737cccbd23d8d7ead102df81d5cf5a3b96f) emphasize actual objects behind recurrences: our row counts canonical integer addresses, not independent decorated graph outputs or all transport edges.

This provides a clean additive normal-form and carry-budget carrier for the Farey sum lane; whether any actual unresolved LRC packet admits such a gap-d model with its binding coordinates preserved is a separate theorem. No open conjecture resolved.
