# S224: inverse and parity-sensitive asymptotics of converse fibers

[Archived first-birth theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md) gives the minimum-order SCC recursion and the palindrome law. We extend it to an exact inverse from both order-resolved decks, and to sharp polynomial scaling of the proportion of self-converse classes at each fixed attained H. The argument does not assume Chan–Pak completeness.

## 1. Two aggregate series suffice to recover all strong center series

For a positive odd integer h let F_h(z),D_h(z) count respectively ordinary and self-converse isomorphism classes by vertex order, including an empty word only when h=1. Strong components have H multiplicative over their ordered word. Let A_h(z) denote the ordinary strong-component series (including A_1=z for the singleton); Q_h(z) its self-converse strong series (Q_1=z). Work in formal Dirichlet convolution on h, completed in z. Denote by 1 the unit supported at h=1 with coefficient 1. Define the square-and-order lift (SF)_h(z)=F_sqrt(h)(z²) if h is an integer square, else 0.

The inherited sequence and palindrome identities read

    F=(1-A)^(-1),        D=(SF)*(1+Q).

Therefore the inverse is literally

    A=1-F^(-1),          Q=(SF)^(-1)*D-1.

The inverses exist since F_1(0)=1 and all nonunit entries have zero constant term. Coefficients through order n for any h need only coefficients through that order at divisors of h. This is an exact causal reconstruction, with no strong-graph census needed beyond the supplied full F,D data; supplying just one birth or one merged count is not sufficient. In particular a paired ordinary/converse-merged deck can replace (F,D) since D=2M−F. The two inversions distinguish the ordinary component word from its constrained palindrome.

## 2. Exact asymptotic exponent on each order parity

Fix an attained h>1. Let w(h) be the maximum number of nontrivial SCCs in any realization, w(1)=0. By the ordered SCC formula, F_h(n) is eventually polynomial with degree w(h) and positive leading coefficient L_h (L_1=1). This also follows from singleton insertion: a fixed ordered word of d nontrivial SCCs of total size l contributes binom(n-l+d,d), and for fixed h there are finitely many such words by Camion's bound that any nontrivial strong component has order ≤its H. H=1 occurs only for the transitive classes.

For each parity epsilon∈{0,1}, let q_e^epsilon be the number of self-converse strong classes of count e>1 whose order has parity epsilon. Put q_1^0=q_1^1=1 for the empty and singleton center respectively. Define the finite maximum

    J_epsilon(h) = max { w(d) : d² divides h, d attained,
                        q_(h/d²)^epsilon > 0 }.

If this set is empty, D_h(n)=0 for every n of parity epsilon. Otherwise along that parity

    D_h(n) = K_epsilon(h) n^J + O(n^(J-1)),
    K_epsilon(h)=2^(-J) sum_{d maximizing} L_d q_(h/d²)^epsilon.

For J=0 the error is eventually exactly zero. Indeed each central strong class with size l contributes F_d((n-l)/2) on its matching parity; for e=1 the two choices of center are size zero and one, exactly one appropriate on each parity. Since all coefficients are nonnegative, the maximum degree cannot cancel. This proves the exact formula, including the parity where no self-converse class exists.

If a nonempty candidate uses a nontrivial center, then w(h)≥2w(d)+1 by explicitly adjoining maximal first-half words and their converses. If the center is empty or singleton, w(h)≥2w(d). Thus for uniform ordinary classes at a fixed large order,

    Pr(self-converse | H=h) = O(n^(-ceil(w(h)/2))).

When h is nonsquare, there is no empty or singleton center and the stronger bound is O(n^(-floor(w(h)/2)-1)). When h is squarefree, only d=1 is possible, so the exponent is exactly w(h) on every parity with any self-converse strong center. In particular the merged converse-class count is asymptotic to HALF the ordinary count for every fixed attained h>1; the rate is determined by the named palindrome register, not symmetry of a representative.

For h=3^a, the unique maximal nontrivial SCC count profile is a directed triangles; L_h=1/a!, w=a (each nontrivial factor of 3^a consumes ≥1 exponent). If a=2r≥2, both parities have J=r and

    D_h(n)/F_h(n) ~ (2r)!/(2^r r!) n^(-r).

If a=2r+1, the same formula with numerator (2r+1)! holds on odd orders. On even orders J≤r−1 (or no class for r=0): the only maximal palindrome candidate has a=2r+1 triangle components, whose central triangle is odd order. Thus fixing parity can change the polynomial exponent, not just an O(1) correction.

## 3. Concrete all-order H=9 illustration

S224 gives exactly two self-converse strong order-five classes H=9. The Busch lower bound H(T)≥3^(n/3) for strong T (cf. [S221 compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/README.md)) excludes n≥7. An independent labeled census of the 2^15 six-vertex tournaments has 0 strong H=9 (minimum strong H=15), confirming that no other strong size is involved. The same census at sizes 3,4,5,6 has minimum strong H=3,5,9,15 respectively. Strong H3 is just C3 by Camion's bound.

Consequently exactly

    F_9(z)=2z^5/(1-z)^2 + z^6/(1-z)^3
    D_9(z)=2z^5/(1-z²) + z^6(1+z)/(1-z²)^2.

The first term is a single H9 block with singleton padding; the second is two triangles, with a symmetric middle condition for self-converse words. Coefficients for n≥5 are

    F_9(n) = 2(n-4)+binom(n-4,2),
    D_9(n) = 2·1[n odd] + max(0,floor((n-6)/2)+1).

Examples (ordinary,self-converse) at n=5,6,7,8: (2,2),(5,1),(9,3),(14,2). Hence the earliest hostile pair of mutually nonisomorphic self-converse births evolves into an ensemble with self-converse proportion ~1/n. This is a calculable correction to the birth dichotomy rather than another finite counterexample.

Exact census replay (direct subset DP and reachability):
```python
from itertools import combinations
for n in range(3,7):
    edges=list(combinations(range(n),2)); cnt={}; N=1<<n
    for m in range(1<<len(edges)):
        A=[0]*n
        for k,(i,j) in enumerate(edges):
            if m>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
        reach=rev=1
        for _ in range(n):
            for i in range(n):
                if reach>>i&1:reach|=A[i]
                if A[i]&rev:rev|=1<<i
        if reach!=N-1 or rev!=N-1:continue
        dp=[[0]*n for _ in range(N)]
        for i in range(n):dp[1<<i][i]=1
        for s in range(1,N):
            for i,x in enumerate(dp[s]):
                if not x:continue
                b=A[i]&~s
                while b:
                    bit=b&-b;dp[s|bit][bit.bit_length()-1]+=x;b-=bit
        h=sum(dp[-1]);cnt[h]=cnt.get(h,0)+1
    assert min(cnt)==[3,5,9,15][n-3]
    assert cnt.get(9,0)==(240 if n==5 else 0)
```

## Historical links

- [S90r ranking toolkit](https://github.com/eliottcassidy2000/math/commit/164e6abc193731f5dddff98c1826691dfe0aa57e): a scalar ranking loses named structural anomalies; the inverse pair of class series recovers typed component inventories, not individual graphs.
- [S152 overlap-variance kernels](https://github.com/eliottcassidy2000/math/commit/80a5f765623b39a8558c479fe158031a70a0418b): leading inactive-sector damping has to be kept separate from the actual coupled term; here singleton gaps damp the relative self-converse probability with a provable polynomial exponent.
- [S180 additive-energy extremal](https://github.com/eliottcassidy2000/math/commit/c9a598e66b61fe9be19ebf8f62f094aacfe3dda3): distinguish a true extremizer theorem from correlations; the SCC profile inequality is exact and does not import the conjectural LRC correspondence.
- [S219 smooth top jets](https://github.com/eliottcassidy2000/each-problem/commit/4c9e1c21b1b6f332a391f4628ffae5cab64c6edb): the leading ordinary polynomial supplies exactly the L_d inputs to the palindrome theorem.
