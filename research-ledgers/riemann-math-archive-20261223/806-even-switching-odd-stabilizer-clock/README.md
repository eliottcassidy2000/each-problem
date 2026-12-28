# Transfer 806 — the unique proper canonical switching quotient, sharp rarity of its unsplit sheets, and the common sixty-clock

Source: [S128c110, THM-1415](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3). The archive's named next question asks for proper S_n-invariant subgroups of the cut space, and for identification of the tournament switching sequence. We classify the submodules and identify the refined count exactly, then derive sharp asymptotic corrections using a classical cited enumeration. We also resolve the literal clock relation underlying the two archived appearances of sixty.

## 1. The only proper nonzero submodule of the complete-graph cut space

In F₂^n modulo constants, represent δ(S) by the indicator x=1_S. This is the cut space Δ of K_n, with natural S_n action. For n≥3, if a nonzero submodule contains any nonconstant x, choose i,j with x_i≠x_j. The sum of x with its transposed copy gives e_i+e_j. By permutation invariance it then contains the image of the entire even-sum hyperplane.

For odd n, this image equals Δ (an arbitrary vector can be made even by adding the all-one vector). Thus Δ is irreducible. For even n, it has codimension one in Δ and consists exactly of even-size cuts; write Δ⁺ for it. Any larger submodule is all Δ. Hence the only nonzero proper canonical linear subgroup, for even n≥4, is **even switching**. It gives a genuine intermediate quotient, not another path-dependent star projection. For odd n there is no nontrivial intermediate quotient by cut submodules.

For a labeled tournament let S be its skew sign matrix (+1 for forward arc, −1 for backward). Even switching preserves the **sign of the full Pfaffian**, while odd switching reverses it, because conjugation by a diagonal sign matrix multiplies Pf by its determinant. Pf is nonzero: it is a signed sum of (n−1)!! odd terms ±1. Relabeling multiplies the Pfaffian by the sign of the permutation. Thus on an even-n full switching class the two labeled even-switch cosets can be labeled by the Pfaffian sign, and an automorphism of the switching class swaps the two iff that automorphism is an odd permutation. No claim that the sign alone is invariant under all relabelings.

Equivalently, after quotienting by all vertex permutations, the even-switching count is the number of A_n-orbits on ordinary labeled switching classes: normalize Pfaffian positive by a switch and allow only even relabelings in that gauge. A full switching-isomorphism class splits in two iff its switching automorphism group is contained in A_n.

The outdegree-parity vector is another exact read. Under a switch δ(x), its change is n x+(sum x_i)1 over F₂. For odd n, the map from cuts onto even-sum parity deviations is an isomorphism. Consequently every labeled switching class has a unique tournament whose outdegrees all have the same parity (the required parity is binom(n,2) mod 2), equivariantly under relabeling. This is a positive parity representative theorem, not an identification with unlabeled undirected Euler graphs. For even n, an even switch preserves the actual named parity vector while an odd switch complements it. Hence any even-n switching-isomorphism class with unequal numbers of odd and even scores DOES split into two under even switching. Equal numbers are necessary, not sufficient, for a failure to split.

## 2. Enumeration with primary priority and a new sharp rarity law

The archive's 1,2,2,6 is already [A049313](https://oeis.org/A049313). [Babai and Cameron (2000), Theorem 7.2 and Proposition 7.6](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf/) provide the full-switch count and count of switching classes admitting odd permutations. We use their formulas with explicit attribution, not as new enumerations. Their oriented two-graphs are the genuine tournament analogue of graph two-graphs. The counts differ from [A002854](https://oeis.org/A002854), whose unlabeled objects are graph switching classes or even graphs.

For a partition λ of n with lengths l_i, c parts, z_λ=∏_j j^{m_j}m_j!, and

    b(λ)=Σ_i floor(l_i/2) + Σ_{i<j} gcd(l_i,l_j),
    δ(λ)=1 if some l_i is odd, else 0,

the number of labeled full-switch classes fixed by a permutation of this type is 2^{b−c+δ} when all l_i have the same 2-adic valuation (a level permutation), and zero otherwise. Denote the number of unlabelled full-switch classes by N_n and the number admitting an odd automorphism by O_n. Then

    N_n=Σ_level 2^{b−c+δ}/z_λ,
    O_n=2Σ_level, n−c odd 2^{b−c}/z_λ.

For even n the new canonical intermediate quotient therefore has **E_n=2N_n−O_n**; for odd n even-size cuts already give the full cut group, so E_n=N_n. Exact values:

    n   N_n      O_n    E_n
    3   1        0      1
    4   2        1      3
    5   2        0      2
    6   6        4      8
    7   12       0      12
    8   79       2      156
    9   792      0      792
    10  19576    560    38592
    11  886288   0      886288
    12  75369960 176    150739744

The source's conclusion that switching is almost empty is a small-order impression. It is coarser than original isomorphism, but approximately as abundant as undirected two-graphs at large n. The following estimates sharpen that distinction and price the unsplit sheet.

### The 2-primary clock of the rare unsplit classes

For even n write n=h r with h=2^v₂(n), r odd. A level permutation is odd iff the common exact power of two of its cycle lengths is h: all odd lengths give even permutation, and if the common power is smaller than h, the number of cycles must be even. Thus the only contributors to O_n have lengths h a_i with a_i odd and sum r.

The benchmark type is r cycles all of size h. It contributes

    B_n = 2·2^{n²/(2h)−n/h}/(h^r r!).

We prove uniformly over even n→∞,

    O_n = B_n (1+O(n³ 2^{-n})).

For a general permitted type let c=#cycles, d=r−c≥0 (even), a_i positive odd. The exponent is b−c=n/2+h Σ_{i<j}gcd(a_i,a_j)−c. Its loss against the benchmark is at least

    h[binom(r,2)−r(c−1)/2]−(r−c)
      = d(n/2−1),

because gcd(a_i,a_j)≤(a_i+a_j)/2. The total number of non-one parts weighted by their sizes is r−m_1≤3d/2. Hence benchmark z divided by this z is at most h^d r^{3d/2}: drop all non-one factorial factors and use r!/m_1!≤r^{r−m_1}. The number of types for a given defect d is at most 2^d, by partitioning the positive a_i−1. The relative remainder is bounded by a convergent geometric series over d≥2 even with ratio 2h r^{3/2}2^{−(n/2−1)}=O(n^{3/2}2^{−n/2}). Squaring gives the asserted error. When r=1 there is no remainder: O_n=2^{n/2}/n exactly, the known power-of-two count in Babai–Cameron Corollary 7.9.

For the whole count with M=binom(n−1,2), one has the sharper ordinary asymptotic

    N_n = 2^M/n! · [1 + 2 binom(n,3) 2^{−2n+6} + O(n^12 2^{−4n})].

The first correction consists precisely of the single three-cycle type. Its pair-orbit loss is 2(n−3)+2, with a cycle-count rebate of 2, giving exponent loss 2n−6. To control all other odd-order types put d=n−c, even≥4, and let t be their nonfixed support, t≤3d/2. The exponent loss is at least d(n−t−1) from pairs crossing to fixed vertices plus the cycle rebate. For d=4 or 6 this yields respectively 4n−28 and 6n−60; permutation counts are O(n^6) and O(n^9). For d≥8, use b≤c(n−1)/2 (sum of within-cycle (l_i−1)/2 plus cross gcd≤(l_i+l_j)/2), giving exponent loss at least d(n−3)/2. There are at most 2n^{3d/2} such permutations, so the geometric bound is O(n^12 2^{−4n}). Finally all-even level types have c≤n/2 and b≤nc/2, hence b−c≤n²/4−n/2. Even all n! permutations with that exponent are absorbed into the error. This proves the expansion without mistaking a fixed-degree calculation for a uniform tail.

For comparison the classical graph switch count G_n has the same partition sum over *all* permutations, not just level. Its additional leading term relative to 2^M/n! is binom(n,2)2^{−n+3}, from a single transposition (pair-orbit loss n−2, cycle rebate one, δ=1). The other nonlevel types with d=n−c=2,3 have support t≤2d and loss at least d(n−t−1). For d≥4, b≤nc/2 gives exponent loss at least (d−1)n/2−d, and at most 2 n^{2d} permutations. Their geometric sum is O(n^8 2^{−3n/2}); d=2,3 terms are absorbed. Therefore

    1−N_n/G_n ∼ binom(n,2) 2^{−n+3}.

The archive's strict inequality is real at every n≥3, but its proportional gap tends to zero. Full switching is not "nearly trivial" in absolute cardinality. Almost every even-order class splits under the unique proper canonical switching subgroup (O_n/N_n is exponentially small in n²). The marked 2-adic valuation of n determines which odd symmetry type makes the exceptional contribution; ordinary even/odd order alone does not.

The labeled even-switch classes have uniform distribution over the permitted named outdegree parity vectors: every such vector (sum parity binom(n,2)) is an affine boundary fiber with 2^(binom(n,2)−n+1) labeled tournaments, partitioned into even-switch orbits of size 2^(n−2). Thus each vector has 2^((n−2)(n−3)/2) even-switch classes. Under full switching they pair by complement. Uniform labeled full-switch balanced-parity mass is binom(n,n/2)/2^(n−1)∼2√(2/(π n)); the Burnside remainder above shows that uniformly sampled unlabelled full-switch classes have the same leading mass (the balanced event is invariant, and the total nonidentity contribution exponentially small). The vast majority of balanced classes also split: balance is not an explanation for odd switching symmetry.

## 3. The two sixty-clocks have EXACT common phase and independent lifts

Let A_k=ord_{1001^k}(2), B_l=π(10^l), k,l≥1. Then

    A_k=60·1001^(k−1),
    B_l=3·2^max(2,l−1)·5^l,
    gcd(A_k,B_l)=60 for EVERY k,l.

For A, 1001=7·11·13. The orders of 2 are 3,10,12 and the valuations of 2^d−1 at those primes are all one (7, 1023=11·93, 4095=13·315). Standard binomial lifting yields a factor p per height, and CRT takes the lcm. For B, use the Fibonacci companion matrix Q=[[1,1],[1,0]]. It acts on consecutive Fibonacci residues, so its order is π(m) (the vector and its next image form a unimodular basis). Q has order 3 mod 2; Q³=I+2Q, Q⁶=I+4(2Q+I); the latter correction is nonzero mod 2, so repeated squaring gives exact order 3·2^(l−1) mod 2^l. Mod 5 the order is 20 and Q^20−I is divisible by 5 but not 25 (check F20=6765 and F21=10946), so the order mod 5^l is 20·5^(l−1). Combine by CRT. The extra prime powers in A and B are disjoint, proving the gcd. Every pair of desired phases (a mod A_k,b mod B_l) occurs jointly iff a≡b mod60; each compatible pair appears exactly once per period A_k B_l/60. This is a physical common time-register of size sixty (not an inference from three equal cardinalities). A5 has order sixty but has no cyclic quotient of that order, nor an element of order sixty; it cannot supply this return clock simply by cardinality.

## Historical and supporting lenses

- [Parity-split self-converse switching asymptotics](https://github.com/eliottcassidy2000/math/commit/6c54858c94a72fe87f2ed942b726d050d2c7b866): earlier leading N_n and twisted-converse types. Our correction is to the ordinary count and the different *odd stabilizer* population; admitting a converse permutation is not admitting an odd switching automorphism.
- [Quaternionic BSD triangle volume switching detector](https://github.com/eliottcassidy2000/math/commit/e1fac9ade13e7043cc7721cb405c88109df8477e): signed triples recover the full-switch class, and one more labeled Pfaffian-sign bit recovers the even-switch class at even n. No rational-point or BSD proof implication.
- [Old 1001/Pisano triage](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3): the arithmetic clocks now share precisely a CRT phase even at arbitrary prime-power depth, rather than sharing a group by numerology.

Supporting searches read [switch-orbit quadratic observers](https://github.com/eliottcassidy2000/abstract-structures/commit/957528a0bc3abb37de948fdb6da756e4abc6ad72), [Pisano 384 archive](https://github.com/eliottcassidy2000/numerology/commit/a7bfea041a5b65039d23ecae49482ff93b0cf08d), and [primitive Pfaffian parity](https://github.com/eliottcassidy2000/translations/commit/0d7fb7948b0bf1c12e58ed42a33b6c26f22bc017). The peer's [three-line parallel Walsh constraint](https://github.com/eliottcassidy2000/each-problem/commit/5c4575c61a8daee23f78eafa0ae0a680b8248cca) likewise isolates a genuine named phase rather than a scalar count. A next step is an exact small-query test of odd-switch stabilizer membership on a balanced parity fiber; the rare population above does not characterize particular orientations. The archived general Faulhaber diagonal extrapolation was already handled at transfers 798–799; no general Erdős 592, Collatz or absolute-shtuka claim is made.

## Replay

Python exact partition census through n=26 and modular powers through height 8; C++ direct orbit check through n=8 using one root-normalized representative per labeled switching class. The printed degree-parity minimum histogram is a class invariant ONLY at even n; for odd n it is a count of chosen root-normalized representatives, not a quotient statistic.

```python
from fractions import Fraction
from math import gcd, factorial, prod
from collections import Counter
def parts(n,lo=1):
    if not n:yield ()
    else:
        for j in range(lo,n+1):
            for tail in parts(n-j,j):yield (j,)+tail
def v2(n):return (n&-n).bit_length()-1
def counts(n):
    S=G=O=Fraction(0);main=Fraction(0)
    for lam in parts(n):
        z=prod(a**m*factorial(m) for a,m in Counter(lam).items())
        c=len(lam)
        orb=sum(a//2 for a in lam)+sum(gcd(a,b) for i,a in enumerate(lam) for b in lam[i+1:])
        val=Fraction(1<<(orb-c+int(any(a%2 for a in lam))),z)
        G+=val
        if len(set(map(v2,lam)))!=1:continue
        S+=val
        if (n-c)%2:
            O+=2*val
            if len(set(lam))==1 and lam[0]==n&-n:main=2*val
    assert S.denominator==G.denominator==O.denominator==1
    return int(S),int(G),int(O),main
for n in range(3,27):
    S,G,O,B=counts(n)
    if n<=12: print(n,S,G,O, (2*S-O if n%2==0 else S))
    else:print(n,'odd-admission ratio to benchmark',float(O/B) if B else '-')
def mm(A,B,m):
    a,b,c,d=A;e,f,g,h=B
    return ((a*e+b*g)%m,(a*f+b*h)%m,(c*e+d*g)%m,(c*f+d*h)%m)
def mp(k,m):
    A=(1,1,1,0);B=(1,0,0,1)
    while k:
        if k&1:B=mm(A,B,m)
        A=mm(A,A,m);k//=2
    return B
from math import lcm
for k in range(1,9):
    A=60*1001**(k-1);m=1001**k
    assert pow(2,A,m)==1
    for p in [2,3,5,7,11,13]:
        if A%p==0:assert pow(2,A//p,m)!=1
    B=3*2**max(2,k-1)*5**k;mod=10**k
    assert mp(B,mod)==(1,0,0,1)
    for p in [2,3,5]:assert mp(B//p,mod)!=(1,0,0,1)
    assert gcd(A,B)==60
print('eight lifted clocks exact')

```

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 for(int n=3;n<=8;n++){
   int N=n*(n-1)/2,m=N-n+1,M=1<<m;
   vector<pair<int,int>>E; int idx[9][9];vector<int>inner;
   for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.size();if(i)inner.push_back(E.size());E.push_back({i,j});}
   vector<int>cuts(1<<(n-1));
   // root switch set encoded by negative root arcs: bits 0..n-2 -> vertices 1..n-1
   for(int a=0;a<cuts.size();a++)for(int i=0;i<N;i++){auto[u,v]=E[i];int x=u?((a>>(u-1))&1):0,y=(a>>(v-1))&1;if(x!=y)cuts[a]|=1<<i;}
   vector<int>pack(1<<((n-1)*(n-2)/2)); // only compact after root bit prefix
   // Full arc lex order starts with all n-1 root bits, then remaining.
   int rootmask=(1<<(n-1))-1;
   vector<array<int,28>> maps;vector<int>flips,odd;
   vector<int>p(n);iota(p.begin(),p.end(),0);
   do{array<int,28>mp{};int f=0,s=0;for(int i=0;i<N;i++){auto[u,v]=E[i];mp[i]=idx[p[u]][p[v]];if(p[u]>p[v])f^=1<<mp[i],s^=1;}maps.push_back(mp);flips.push_back(f);odd.push_back(s);}while(next_permutation(p.begin(),p.end()));
   auto image=[&](int x,int i){int y=flips[i];for(int t=x;t;t&=t-1)y^=1<<maps[i][__builtin_ctz(t)];int c=(~y)&rootmask;y^=cuts[c];return y>>(n-1);};
   vector<int>cls(M,-1);int S=0,O=0,A=0;map<int,int>hist,oddhist;
   for(int b=0;b<M;b++)if(cls[b]<0){
     int x=(b<<(n-1))|rootmask;bool o=false;
     for(int i=0;i<maps.size();i++){int z=image(x,i);cls[z]=S;if(z==b&&odd[i])o=true;}
     int cnt=0;for(int u=0;u<n;u++){int d=0;for(int v=0;v<n;v++)if(u!=v)d+=bool(x>>idx[u][v]&1)^(u>v);cnt+=d%2;}
     int r=min(cnt,n-cnt);hist[r]++;if(o){O++;oddhist[r]++;}
     S++;A+=o?1:2;
   }
   cout<<n<<" S="<<S<<" odd="<<O<<" A_orbits="<<A<<" degree-parity min histogram ";for(auto [r,c]:hist)cout<<r<<":"<<c<<" ";cout<<" odd-admission ";for(auto [r,c]:oddhist)cout<<r<<":"<<c<<" ";cout<<"\n";
 }
}

```
