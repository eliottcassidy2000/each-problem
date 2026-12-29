# Babai–Cameron Remark 7.4: a three-term all-order enumeration via subgroup fusion

Transfer 917, opus S409, 2026-12-29. New deduction combining Babai–Cameron's switching-group theorem with Symonds' theorem (not a claim of independent proofs of either). External review requested.

## The formula

Let X_n be the labeled switching classes of tournaments and let B_n be the number of S_n-orbits whose stabilizer has even order. For k=2,4 with k dividing n, let E_k=(C_2)^{log_2 k} act by simultaneous regular translations on n/k blocks of k points. Define

* I_n = |X_n^{E_2}/N_{S_n}(E_2)|;
* V_n = |X_n^{E_4}/N_{S_n}(E_4)|;
* F_n = |X_n^{E_4}/N_{S_n}(E_4,E_2')|, where E_2' is any fixed line in E_4.

A term is zero when its block size does not divide n. Then, **at every n, B_n = I_n + V_n - F_n.** In particular only three explicit affine binary Burnside sums are required. The normalizers are (E_k wr S_{n/k}) semidirect GL(log_2 k,2), with one common linear map on all blocks; for F restrict GL(2,2) to the stabilizer of a nonzero vector. Their orders are k^(n/k)(n/k)! times 1,6,2 respectively.

This is an all-order enumeration of the class-count requested in [Babai–Cameron Remark 7.4](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38), using the much later/independent topological tool [Symonds, The orbit space of the p-subgroup complex is contractible (1998)](https://ems.press/journals/cmh/articles/233). Both results predate this deduction; we make no priority assertion. The formula counts isomorphism classes, not marked involutions or weighted stabilizers.

## Why only rank two

For a real skew tournament sign matrix S, a class automorphism g admits a signed permutation lift L preserving S. Exactly two lifts differ by -I: a diagonal sign matrix preserving every off-diagonal nonzero entry has all signs equal. If g is a nonidentity involution, it swaps some pair. On that pair the equation preserving S forces the product of the two lift signs to be -1; hence L²=-I globally. Consequently no involution fixes a vertex. An elementary abelian subgroup E acts freely. For independent commuting involutions their lifts a,b anticommute: (ab)²=-I forces ba=-ab. If there were three independent generators, their lifts a,b,c would pairwise anticommute and (abc)²=(-1)^3(-1)^3 I=I, impossible for the nontrivial product involution. So rank <=2. (This is also immediate from Babai–Cameron's semiregular cyclic/dihedral Sylow theorem.)

## The Euler argument, including nontrivial fusion

For any finite G of even order the quotient of its nontrivial 2-subgroup complex by G is contractible by Symonds. It is equivariantly homotopy equivalent to the elementary abelian subgroup complex: remove non-elementary subgroups in increasing order of size, one conjugacy orbit at a time. The remaining lower link of a removed P consists of nontrivial elementary abelian H<P. Put Z=Omega_1 Z(P), a nontrivial characteristic elementary abelian central subgroup. The order maps H <= HZ >= Z give an N_G(P)-equivariant contraction of this lower link (HZ is elementary abelian and proper since P is not). The whole link is its join with the upper link, so deleting the orbit of such vertices preserves equivariant homotopy type, including after passage to the quotient. Equivalently this is the equivariant poset fiber argument.

For the stabilizer G of a switching class the elementary abelian complex is now a graph, with vertices cyclic order-two subgroups and Klein four subgroups, and edges inclusions of the former into the latter. Conjugation preserves ranks so the orbit graph (with parallel edges retained) has Euler characteristic (#vertex orbits)-(#edge orbits) = 1. If G has odd order the graph is empty and its Euler characteristic is 0. Summing over S_n-orbits of X_n proves B=I+V-F: a pair (class,free subgroup) modulo S_n can first conjugate the subgroup to the chosen block translation then quotient by its normalizer. The same for a flag. All free subgroups of either rank are conjugate, and all flags are conjugate. This does not assume fusion is trivial or all even automorphisms are odd permutations.

In particular when n is even but not divisible by four only I survives, in agreement with the earlier scope of Corollary 7.7. At n divisible by four the extra terms account for conjugacy of cyclic lines through Klein groups; not an inclusion-exclusion over individual permutations.

## Numerical implementation

Normalize vertex 0 as a source by switching. There are D=binom(n-1,2) independent edge bits x_ij, i<j, i,j>0. Put x_0j=0 and represent ordered edges by x_ji=x_ij+1 (mod 2). A permutation p fixes the class iff, for every 0<i<j, its directed triangle sign agrees on (0,i,j) and (p0,pi,pj). In root-normalized coordinates the affine equations are

    x_ij = x_(p0,pi) + x_(p0,pj) + x_(pi,pj),

where on the right x denotes the unordered-pair bit plus the individual inversion indicator. Equivalently the constant is the permutation parity of the three image labels; the term x_(p0,pj) is in that ordered direction, as in the formula. This follows from the invariant product S_0i S_ij S_j0, which in normalized coordinates has one extra minus on both sides. Hence stack the rows for generators of E and any g in its normalizer. The fixed count is either 0 (inconsistent) or 2^(D-rank). Ordinary Burnside on each of the three normalizers gives the formula, without enumeration of individual tournaments or switching classes. (The fixed count for E2 alone is 2^(m²-m), consistent with the known level-permutation formula.)

Exact computations:

| n | I | V | F | B |
|---|---:|---:|---:|---:|
|2|1|0|0|1|
|3|0|0|0|0|
|4|2|1|1|2|
|5|0|0|0|0|
|6|4|0|0|4|
|7|0|0|0|0|
|8|31|6|10|27|
|10|560|0|0|560|
|12|47184|240|688|46736|

At n=12 the three sums have 46080,2304,768 terms, respectively; the fixed spaces for E2 and E4 have dimensions 30 and 17. Independent exhaustive adjacent-transposition orbit traversal of all 2^21 root boards at n=8 gives 79 isomorphism classes, of which 27 have even stabilizer. At n=2..7 it gives (all,bad)=(1,1),(1,0),(2,2),(2,0),(6,4),(12,0). Thus the correction already matters at 8 (31->27). There is no assumption about faithfulness of score or Pfaffian gauge in this enumeration.

## Reproducible reference scripts

Python:
```python
from itertools import permutations,product
from fractions import Fraction
from math import factorial

def setup(n):
    pairs=[(i,j) for i in range(1,n) for j in range(i+1,n)]
    D=len(pairs); V={p:1<<i for i,p in enumerate(pairs)}; rhs=1<<D
    def entry(a,b):
        return V.get(tuple(sorted((a,b))),0) ^ (rhs if a>b else 0)
    def rows(p):
        a=p[0]; z=[entry(a,b) for b in p]; return [V[i,j]^z[i]^z[j]^entry(p[i],p[j]) for i,j in pairs]
    def add(B,rs):
        B=B.copy()
        for r in rs:
            while r:
                # exclude RHS from pivot search
                u=r&(rhs-1)
                if not u:return None
                i=u.bit_length()-1
                if i not in B:B[i]=r;break
                r^=B[i]
        return B
    return D, rows, add
def chart(n,k,linear):
    m=n//k
    for p in permutations(range(m)):
        for shift in product(range(k),repeat=m):
            for f in linear:
                yield tuple(k*p[i]+(f[j]^shift[i]) for i in range(m) for j in range(k))
def orbit_count(n,k,flag=False):
    D,rows,add=setup(n)
    fs=[(0,1)] if k==2 else [(0,a,b,a^b) for a in range(1,4) for b in range(1,4) if a!=b and (not flag or a==1)]
    gens=[tuple(i^a for i in range(n)) for a in ([1] if k==2 else [1,2])]
    B={}
    for g in gens:B=add(B,rows(g))
    total=ct=0
    for p in chart(n,k,fs):
        C=add(B,rows(p));total+=0 if C is None else 1<<(D-len(C));ct+=1
    assert total%ct==0
    return total//ct,ct,D-len(B)
for n in [2,4,6,8,12]:
    I=orbit_count(n,2)
    if n%4:print(n,I,flush=True)
    else:
        V=orbit_count(n,4);F=orbit_count(n,4,True)
        print(n,I,V,F,'I+V-F=',I[0]+V[0]-F[0],flush=True)

```

Independent exhaustive check (C++):
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){for(int n=2;n<=8;n++){int D=(n-1)*(n-2)/2, N=1<<D;vector<vector<int>> idx(n,vector<int>(n,-1));int k=0;for(int i=1;i<n;i++)for(int j=i+1;j<n;j++)idx[i][j]=idx[j][i]=k++;
vector<vector<int>> tab(n-1,vector<int>(N));for(int g=0;g<n-1;g++){vector<int> p(n);iota(p.begin(),p.end(),0);swap(p[g],p[g+1]);int constant=0; vector<int> col(D);for(int i=1;i<n;i++)for(int j=i+1;j<n;j++){int out=1<<idx[i][j];int a=p[0],b=p[i],c=p[j];if(((a>b)+(a>c)+(b>c))%2)constant^=out;for(auto [x,y]:vector<pair<int,int>>{{a,b},{a,c},{b,c}})if(idx[x][y]>=0)col[idx[x][y]]^=out;}tab[g][0]=constant;for(int x=1;x<N;x++)tab[g][x]=tab[g][x&(x-1)]^col[__builtin_ctz(x)];}
vector<bool> seen(N);int total=0,bad=0;long long fact=1;for(int i=1;i<=n;i++)fact*=i;
for(int x=0;x<N;x++)if(!seen[x]){vector<int> Q{x};seen[x]=1;for(size_t z=0;z<Q.size();z++)for(auto &t:tab){int y=t[Q[z]];if(!seen[y]){seen[y]=1;Q.push_back(y);}}assert(fact%Q.size()==0);total++;bad+=(fact/Q.size())%2==0;}
cout<<n<<" "<<total<<" "<<bad<<endl;}}

```

## Archive and peer links

* [S409 source](https://github.com/eliottcassidy2000/math/commit/99fcd6500ee94f33ad738fdec130a98b24737a7c): odd score-parity normal form. The word invariant here means a complete coordinate within a class, not unchanged under switching. The odd-order zero also follows directly from the 2000 level-permutation theorem.
* [Cayley period four / signed lift eight](https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb): projective order versus signed order now appears literally in the Q8 lifts of Klein flags.
* [Burnside sign bug](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90): orbit sign inconsistency is why affine equations cannot discard the RHS.
* [GCD/Euler-phi kernel](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b): compress the single-permutation part by actual orbit types. The current residual is joint normalizer/subgroup orbits; further compression by decorated block cycles is the next question.
* [Peer Parmenides' quarter-turn frequency splitting](https://github.com/eliottcassidy2000/each-problem/commit/7da699b6ea1b660d9dfd5fcceaf2cbe22fee0418): a signed real lift remembers a separate direction. In the present setting three mutually anticommuting lift generators would force the wrong square. This is an algebraic relation, not a claim of a Hardy or Collatz deduction.

Open: simplify the normalizer sums into partition formulas with no explicit affine row reduction. Independent review of the quotient Euler derivation is needed before promotion.
