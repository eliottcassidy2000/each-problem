# A finite expansion at every rate above one half, including dense subbanks

In the [norm-owner sign-cube experiment](https://github.com/eliottcassidy2000/each-problem/commit/f6d065b441f695faed4db3a760507f78e24a52b7), take any deterministic W⊆{0,1}^d of density ≥α>0, x uniform in (Z/h)^d and u independently uniform modulo h. Let Z count v in W with v·x=u, λ=|W|/h bounded above, w=z−1. All errors are in coefficient ℓ¹ in z. The modulus is arbitrary. This is a local law, not a model of independent primality.

Fix 1/2<γ<1. On t **labelled** coordinates consider unordered sets C of distinct noncoordinate affine forms whose coefficients lie in {0,±1} and sum to one; require their supports to cover the t coordinates. For independent fair input bits B define

    p(C) = Pr[all forms in C take binary values at B].
    b(C) = number of real t-row bases among the t unit rows and the rows of C.
    p_W(C) = Pr[all forms applied to t iid uniform points of W yield points in W].

In p_W use ordinary integer vector arithmetic, not modular reduction. Include the empty pattern at t=0 with all three quantities 1.

**Theorem.** There are only finitely many such patterns with p(C)>γ, and

    E z^Z = exp(λw) Σ_{t,C:p(C)>γ} (λw)^t w^|C| p_W(C)/(t! b(C))
               + O(γ^{d+o(d)}).

For the full cube p_W(C)=p(C)^d. This gives a finite algorithm for every exponential order strictly above the arithmetic floor 1/2; it asserts no uniformity as γ decreases to 1/2. The function p_W, not just a determinant, carries which completions remain in a subbank.

## Finiteness by petals

Even if arbitrary real coefficients were allowed, success above 1/2 forces each coefficient to be 0 or ±1. For each bit some adjacent pair along that bit is accepted at both ends, and the output difference is the coefficient. Hence each support has odd size f≥3. Complementing negative bits gives single-form success 2 binom(f,(f−1)/2)/2^f. This tends to zero, so f≤L(γ).

There is a bound B(γ) on |C|. Otherwise arbitrarily many distinct supports of one size f occur, since each has at most 2^f signings. An f-uniform family with more than f!(l−1)^f members contains l supports with identical pairwise intersection: either find l disjoint members or a maximal disjoint collection yields ≤f(l−1) vertices hitting all members; delete a popular vertex in its subfamily and induct, starting with singletons. Take l large enough to retain h₀ members agreeing in signs on the common core, with (1−2^(−L))^h₀ < γ−1/2.

Condition on the core. The remaining nonempty petals use disjoint variables. If a petal has at least two bits, even one form cannot accept every assignment on that petal (range width ≥2); conditional joint success is at most (1−2^(−L))^h₀. If petals have one bit, its sign is fixed by the sum-one constraint. Accepting both choices requires a specified value of the nonconstant common core sum, of probability ≤1/2 by conditioning on one core bit. Otherwise the same exponential bound applies. This contradicts p(C)>γ. Thus t≤LB as well.

## Count a dependent subset once, irrespective of its shape

Use real independence of augmented rows (1,v). For each independent hit subset S of size s<K=ceil(3d/log d) give it weight w^s times the sum of w^|C|/b(C) over all qualifying sets of forms on subsets of S that complete into W, including the empty set. Order the rows in S in any fixed manner. All qualifying outputs are automatically hits since the coefficients are integers summing to one. Independence makes these outputs distinct and outside S. For any selected enlargement S∪C the number of its bases is b(C): inactive indices are coloops, and in S-coordinates the matrix is exactly the unit rows plus the displayed forms.

Call a hit basis bad if some set of distinct extra cube points in its real affine span has joint binary acceptance ≤γ in its unique basis coordinates. It suffices to examine sets of at most B+1 points: any larger family contains B+1, already impossible above γ. If the hit rank is below K and one whole hit basis is not bad, then its *whole closure* is an integral unimodular configuration, in the following precise sense. For each change to another basis of hits, every former row is still an affine form on the new basis. On the binary inputs accepted by the old closure, changing basis gives distinct binary inputs accepted by the new closure (invertibility over the reals). Hence the new acceptance is still >γ and all coefficients are again integral. This also shows the determinants of the changes are ±1. A basis of any subset extends to a whole basis, and the forms for that subset ignore the unused coordinates. Their success is at least the whole success. Thus every subset of hits has been counted once in total, over its b(C) bases. The resulting polynomial is exactly z^Z. This basis-change check is essential when several circuits overlap.

As in the [independent-set argument](https://github.com/eliottcassidy2000/each-problem/commit/f6d065b441f695faed4db3a760507f78e24a52b7), in a failed low-rank instance charge all terms to bad whole hit bases. At rank ≥K charge to independent K-sets. The absolute coefficient norm per charged basis of size s is ≤3^s times a fixed polynomial in s: every smaller independent subset extends, each uses only bounded patterns, and the norm of w^j is 2^j. The term z^Z itself costs one.

## Probability and resummation

For s iid full-cube rows of full real rank, expose one of at most binom(d+1,s) possible invertible column pivots including the constant column. A set of up to B+1 extra points is specified on the pivot in ≤(B+1)2^{s(B+1)} ways. Discard inconsistent choices. A bad witness succeeds on all other independent columns with probability ≤γ^{d−s}. For iid W rows multiply this bound by at most α^(−s) by conditioning. The factors prior to γ^d are exp(o(d)) uniformly for s≤K.

For such an independent s-set the probability of being hits is h^(−s) times a Smith factor at most s^(s/2), equal to one unless rank drops modulo a prime dividing h. Sequential exposure bounds the probability of such a drop for iid W rows by (log₂ h)s2^{s−1}/|W|: a rank-j subspace meets the augmented cube in at most 2^j points by coordinate projection. The real rank failure has the same bound without log₂ h. Multiplying by λ^s/s! and the polynomial norm charge shows that replacing all Smith factors by one and inserting dependent tuples costs at most 2^{−d+o(d)} (λ^s log h ≤ const^s(d+1) for s≥1, and Σ const^s s^{s/2}/s! times any polynomial converges). The charge for rank ≥K is exp(−(3/2+o(1))d) even with the crude Smith bound. The bad-basis bound now contributes O(γ^{d+o(d)}).

We can therefore average the finite-pattern weights over iid W samples, on distinct indices even for the inserted dependent tuples. Each labelled t-pattern occurs on binom(s,t) index sets with mean completion p_W(C). Summing λ^s w^s/s! gives the formula by the exponential series; its tail beyond K with fixed polynomial weights is exp(−(3+o(1))d).

## First two orders and an audit

At γ=39/64 only supports of sizes 3 and 5 qualify. If a successful family includes a five-support form (success 5/8), another form on those bits must pass the same 20 columns or lose at least 1/32. A form using fresh bits cannot maintain success above 39/64: with ≥2 fresh bits conditional success is ≤3/4 by exposing two of them; with one, both assignments pass on at most half the core inputs, so total joint success ≤(5/8+1/2)/2. For two distinct rectangles the union size is ≤5 unless disjoint (then 9/16); the qualifying pairs use four bits, as verified below. The same fresh-bit bound applies to that pair's 5/8 acceptance. The following small replay checks the remaining cases and that no further form accepts all core columns. Any lost four-bit column costs 1/16.

```python
from itertools import combinations,product
from fractions import Fraction
from collections import Counter
def forms(t):
    return [v for v in product((-1,0,1),repeat=t) if sum(v)==1 and sum(map(abs,v)) in (3,5)]
def good(v,b):
    return sum(x*y for x,y in zip(v,b)) in (0,1)
def det(M):
    if not M:return 1
    return sum((-1)**i*x*det([r[:i]+r[i+1:] for r in M[1:]]) for i,x in enumerate(M[0]) if x)
def count(t,C):
    S=[tuple(int(i==j) for j in range(t)) for i in range(t)]
    return sum(det(M)!=0 for M in combinations(S+list(C),t))
for t in [3,4,5]:
    V=forms(t)
    T=list(product((0,1),repeat=t))
    hist=Counter()
    for m in [1,2]:
        for C in combinations(V,m):
            if not all(any(x) for x in zip(*C)):continue
            U=[b for b in T if all(good(v,b) for v in C)]
            if 64*len(U)<=39*len(T):continue
            assert sum(all(good(v,b) for b in U) for v in V)==len(C)
            hist[m,Fraction(len(U),len(T)),count(t,C)]+=1
    print(t,hist)

```

In order (t,|C|,p,b,number) the rows are (3,1,3/4,4,3), (4,2,5/8,12,30), (5,1,5/8,6,10). Thus for the full cube the bracket starts

    1 + λ³ w⁴ (3/4)^d/8 + (5λ⁴/48 + λ⁵/72) w⁶ (5/8)^d.

For the subbank dropping the prefix 11 the first p_W is (5/9)(3/4)^(d−2) instead: on the three allowed prefixes a+b−c stays there exactly when a=c or b=c. Equivalently the rectangle coefficient relative to the full cube, at the same λ, is 80/81. Neither the abstract basis counts nor the Smith factors explain this change; the retained face geometry does.
