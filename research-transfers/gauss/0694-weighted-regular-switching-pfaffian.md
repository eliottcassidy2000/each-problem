# Every odd tournament has a unique weighted-regular switching representative
Transfer 694 from [KPS S116f5](https://github.com/eliottcassidy2000/math/commit/419d629d987d26f9e32419861d061a9f67ab3e06). The archived regular-size Cayley address a/b=((n−1)/2)/((n+1)/2) is correct; the speculation that 7 and 21 are forbidden because of those coordinates does not follow. A literal degree-balance generalization gives a sharper structural theorem involving switching and integral weights.

Let T be a tournament of order m and S its skew sign matrix (S_ij=1 if i→j, −1 otherwise). Replace each vertex i by a nonempty tournament of size w_i, keeping every cross-fiber orientation prescribed by T. The substituted tournament is regular iff every fiber is regular and Sw=0. In particular each w_i must be odd, and every even-order base T is impossible to regularize by nonempty substitution. For each odd-order T:
1. The kernel of S is one dimensional and has an integral primitive vector with all coordinates odd and nonzero.
2. Exactly one labeled switching representative of T has a strictly positive kernel vector (switching by the complement cut changes nothing).
3. For that representative the primitive positive vector gives the unique minimal regular substitution order N_min=Σw_i; every other such size is an odd multiple of N_min, and each is attained.
The primitive vector is explicit: w_i=|Pf(S with i removed)| divided by the gcd of those absolute Pfaffians. Thus odd-order regularity is a named weighted-balance theorem, not a scalar size coincidence.

Proof: the skew score of a vertex in fiber i is its internal skew score plus (Sw)_i; if regular all internal scores must be the same within a fiber, hence zero on summing. Conversely these two conditions imply skew score zero everywhere. For an even skew sign matrix, the reduction mod2 is J+I; its square is I since m even, hence determinant is odd and S is invertible over Q. For odd m every even principal (m−1)-minor is therefore invertible, so rank m−1 exactly. The Pfaffian cofactor vector v_i=(−1)^i Pf(S_{delete i}) (zero-indexing) lies in its kernel, by the standard Pfaffian expansion of a skew matrix with one repeated row/column; each Pfaffian is odd since its determinant square is odd. Dividing by their odd gcd gives a primitive integral generator. Switching is conjugation by a diagonal sign matrix D, so the new kernel is Dv. There are precisely two sign vectors sending v to one strict sign (differing by global negation), and they give the same switched board. No nontrivial sign matrix fixes the labeled S except ±I, since every off-diagonal entry is nonzero. This proves uniqueness in each switching orbit. Primitive integral coordinates force every integral solution to be an integer multiple (Bézout); parity of all fibers forces the multiplier odd. Finally regular tournaments exist at each odd size, e.g. cyclic interval tournaments, so every permitted vector is realizable.

**Exact small switching-class census.** Fix vertex 0 beating all others, the unique labeled gauge in each switching class. Use signed Pfaffian cofactors and reduce the gcd as above. Enumeration gives:

m=5 minimal orders 5 and 9 with multiplicities 24 and 40 (64 classes).
m=7 minimal orders 7,9,11,15,19,23,25,27,35 with multiplicities respectively 2640,560,5040,2688,5040,5040,5040,1680,5040 (32,768 classes).
The maximal order 35 arises for primitive weights (7,1,1,9,7,5,5), e.g. mask 146 for the 15 edges among vertices 1..6 in lexicographic order with bit 1 meaning forward. These are *labeled switching classes* not abstract graph isomorphism classes. The following exact replay is sufficient:
```python
from collections import Counter
from math import gcd
from functools import reduce
from itertools import combinations

def pf(S,I):
    if not I: return 1
    return sum((-1)**(j+1)*S[I[0]][I[j]]*pf(S,I[1:j]+I[j+1:])
               for j in range(1,len(I)))

for m in [5,7]:
    E=list(combinations(range(1,m),2)); hist=Counter()
    for mask in range(1<<len(E)):
        S=[[0]*m for _ in range(m)]
        for i in range(1,m): S[0][i]=1; S[i][0]=-1
        for k,(i,j) in enumerate(E):
            S[i][j]=1 if mask>>k&1 else -1
            S[j][i]=-S[i][j]
        w=[abs(pf(S,[j for j in range(m) if j!=i])) for i in range(m)]
        hist[sum(w)//reduce(gcd,w)]+=1
    print(m,sorted(hist.items()))
```
The census realizes all displayed minimum total orders on actual regular substitutions. It does not assert all other odd sizes are attainable under arbitrary base order or all Hamilton values. For general m, Hadamard's determinant inequality bounds each cofactor by (m−2)^((m−1)/4) (each row of the even submatrix has squared norm m−2), hence N_min≤m(m−2)^((m−1)/4).

Three archive lenses: [canonical minimizer/lift exhaustiveness](https://github.com/eliottcassidy2000/math/commit/2fc3d241ca23cd4b3f087c68db3d76a9672811aa), [rational ratio lock](https://github.com/eliottcassidy2000/math/commit/37ea8c19a199b75e54a4b9412ce336bcd54af79f), [merged metagraph invariant deck](https://github.com/eliottcassidy2000/math/commit/63f756a225eac7495fe1bb84914a4fabdc3c114d). Euler's [two-part temperature energy](https://github.com/eliottcassidy2000/each-problem/commit/4d1ead80b5005e52afa25a465906156e80dccf73) and Cauchy's earlier work on skew rank show why weighted balance should be read before regularization; here the switch is unique and the fiber sizes are determined by actual Pfaffian coordinates. A next test is whether the minimal regular blow-up admits a strong bound on Hamilton count beyond the determinant obstruction, or whether high Pfaffian weight can be realized while the count stays anomalously near an interval extremizer.
