# Near-maximal Gilbreath apices: a Sperner proof and exact marked equality shapes

This is a new combinatorial proof and rigidity refinement of the previously proved [central-binomial stability theorem](https://github.com/eliottcassidy2000/math/commit/463f0cba92c29cc8c07c5ecc5b357df6a5c4fef2). Its earlier proof aligns moving modes and uses hockey-stick identities. Here every coefficient of the positive defect compiler is literally the size of an antichain. The equality analysis specifies exactly which marked paths and charge positions reach the sharp coefficient; it is not a new proof of Gilbreath.

## 1. The known bound and seam
For x_0,...,x_t in [0,M] (M>0), let the t-th absolute-difference apex be M-epsilon. Trace the larger parent backward from the apex. A high path has values H_i increasing backward, all >=M-epsilon. At each step forward its high value loses the nonnegative cold sibling z_i. Thus the apex deficit is the initial high deficit q_0 plus all t cold charges q_i. If epsilon>=M/2, the target bound is trivial; otherwise every high value is >M/2 and each cold charge is <M/2.

Write d(x)=min(x,M-x). By the triangle inequality on R/MZ, for any adjacent pair a,b with output z=|a-b|, d(a)<=d(b)+d(z) and symmetrically. On one side of the marked high path, consider expanding the diagram backward. Each step is G (grows the side by one position) or K (keeps its width). At a G step the nearest side position is the cold charge and more distant positions are that charge plus strict prefix sums of previous side distances. At K the nearest boundary anchor is the high deficit, and the positions use weak prefix sums. This is an upper envelope, all coefficients nonnegative and nondecreasing with physical distance on the side. Thus the maximum on that side is bounded by its outermost coefficient.

Let x be the final side width, t-x the number of K steps, n=t-1. The known prefix-sum derivation, or the series z/(1-z) followed by a factor z/(1-z) for G and 1/(1-z) for K, yields the following charge coefficients at the side endpoint:
- At K number j, with a_j preceding G steps, an active high charge contributes binom(n-j,a_j-1).
- At a charge's own G release, preceded by J K steps and A G steps, it contributes binom(n-J,A).
A charge is active in the high deficit before its own release, then disappears. q_0 never releases. A charge on a K release contributes no G injection to this particular side. Inactive terms vanish. These expressions depend on the side orientation; reflection gives the other side.

## 2. Literal antichain
Use the universe [n]. For a high injection at the j-th K step take every subset whose first one (smallest element) is j and whose cardinality is a_j. Its size is binom(n-j,a_j-1). Omit empty families (including j>n or a_j=0). Earlier j families have nondecreasing cardinalities a_j, because G counts never decrease.
For the charge's own G release, use **all A-subsets of {J+1,...,n}**. These have no element among the J earlier K marks, and A>=a_j. There are binom(n-J,A) of them.

Distinct members of any one family are incomparable (equal size). A member of an earlier family cannot be a subset of a later member because its first one is absent in the later family. A later member cannot be a proper subset of an earlier member because its size is at least as large. The exact same argument includes the G-release family. Hence the union is an antichain and its cardinality is exactly the charge coefficient (all constituent families disjoint). Sperner's inequality gives at most B=binom(n,floor(n/2)). Applying it to each charge and summing their common nonnegative budget epsilon proves max d(x_i)<=B epsilon. The known Newton-tail example x=(M, eta*binom(j,k) for j=0..t-1), k=floor(n/2), with eta so small that all tail entries are below M/2, attains equality (the hot endpoint loses eta exactly once). No analytical alignment lemma is needed.

## 3. Exact equality paths for the coefficient compiler
Assume t>=3, so n>=2. A maximum antichain consists of all k-subsets for one central k in {floor(n/2),ceil(n/2)}. For completeness the LYM inequality forces all elements to have central ranks. When n is odd, the incidence graph between the two middle levels is connected and regular on both shores of equal size: distinct lower sets differing by one element share an upper neighbor, connecting the entire graph. Equality of size for an antichain mixing both levels would force an entire union of connected components on the lower shore (by counting incidence edges of the excluded neighbors). Thus only a full single level is possible.

For the constructed families, this means:
- **Unreleased initial charge q_0:** the coefficient is B iff the G/K word is G^k K^(t-k) for some central k. In fact all possible first-one positions 1..n-k+1=t-k must be represented, each with a_j=k. This forces exactly k grows all before the first keep.
- **Cold charge own G release at backward step r:** coefficient B iff the prefix through that release is G^k K^J G, with J>=0, k central, r=k+J+1; the remaining steps are arbitrary. Indeed there are at least k tail positions after the J keeps because release consumes a further grow. The release family's rank A therefore must be k, and all earlier first-one families must be full rank-k families. For J=0 this simply says release follows the initial k grows. For J>0 each earlier keep must follow exactly k grows. Conversely these prefix families and the release family partition the entire middle level.
- **Cold charge whose own release is K:** it cannot reach B on this side; it has no release family. Achieving a full level from the earlier keeps would need t-k keeps plus k grows before release, which uses all t steps, leaving no release position.

Equality here is in the nonnegative *linear defect-envelope coefficient*, rather than automatically in every triangle inequality at particular input values. It yields a genuine necessary rigidity statement for equality of the actual apex bound: every positive-budget charge must be extremal in the pertinent marked side compiler (and the point realizing the maximum cannot be the high anchor for t>=3). More generally let lambda be the fraction of epsilon carried by charges with the displayed maximal shape for that side. Since all other integer coefficients are <=B-1,
d(x_i)/epsilon <= B-1+lambda.
A near-saturating input with d(x_i)/epsilon>B-1 therefore **requires an extremal marked charge**, and the extent of saturation gives an exact lower bound on its budget fraction. This is a stronger physical condition than the known scalar stability theorem. Actual equality also requires all relevant local inequalities to be equalities, which is not asserted for every word of the listed shape.

## 4. Exact independent check
Replayed all G/K words through t=14, t>=3, with nonempty side and every charge release (including no release), 458622 cases. Evaluated the coefficient via the binomial injections and compared equality to precisely the two word conditions above. No failures. Replay:
```python
from math import comb
from itertools import product
def C(n,k): return comb(n,k) if 0<=k<=n else 0
for t in range(3,15):
    B=C(t-1,(t-1)//2)
    for w in product((0,1),repeat=t):  # 1=G
        if not sum(w): continue
        for release in range(t+1):  # 0=q0
            a=j=c=0
            for r,g in enumerate(w,1):
                if not g:
                    j+=1
                    if release==0 or r<release: c+=C(t-j-1,a-1)
                else:
                    if r==release: c+=C(t-j-1,a)
                    a+=1
            pred=False
            for k in {(t-1)//2,t//2}:
                if release==0: pred |= tuple(w)==(1,)*k+(0,)*(t-k)
                elif release>k:
                    pred |= w[release-1]==1 and all(w[:k]) and not any(w[k:release-1])
            assert (c==B)==pred
```

## Links
Three archive roots: [exact binary-lane maximum survival](https://github.com/eliottcassidy2000/math/commit/651616a9d205370f9a26e2a4eb1b1005059e7870) is the zero budget endpoint; [Ferrers staircase switches](https://github.com/eliottcassidy2000/math/commit/db2050da6143cc3b73acea3112169e0425a1d015) motivates retaining the literal first-one address; [cap-four all-width fiber maximum](https://github.com/eliottcassidy2000/math/commit/91406342d9c4cf27837d5caabf2f0147dd1fb5c6) warns that a full extremal family, not merely a count, matters. Heraclitus's [near-maximal seam proof](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-gilbreath-near-maximal-square-root-stability.md) supplied the high path; the new combinatorial witness gives a rigidity test on its linear envelope. [Binary clamped-gradient Ferrers peel](https://github.com/eliottcassidy2000/each-problem/commit/0f65e1e3a4f1df306c915a73a1f33a325bb9d2f3) is a related literal ranked-cut model, not the original difference dynamics.
