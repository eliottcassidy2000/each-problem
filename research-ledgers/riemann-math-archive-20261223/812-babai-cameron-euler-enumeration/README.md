# Transfer 812 — an all-order enumeration formula for Babai–Cameron Remark 7.4

Source [S128c116/THM-1465](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2). The archive leaves the even-order count as brute force. Read the primary [Babai–Cameron, EJC 7 (2000), #R38, Remark 7.4 and Corollary 7.7](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf/#page=20): the odd-order result and the n=2 mod4 case were already consequences of their work. The genuinely remaining n=0 mod4 enumeration has the following uniform **three-normalizer formula**. It uses the elementary-abelian version of the Webb conjecture, established for example in [Słomińska, Fundamenta Mathematicae 169 (2001)](https://www.impan.pl/shop/publication/transaction/download/product/88252#page=1), i.e. after the question in the 2000 article. We give an exact computable partition-and-rank formula, not a classification of all resulting isomorphism types or a claim of priority over unknown subsequent work.

## 1. An Euler correction removes the marked-involution overcount

Let X_n be the labelled switching classes on n sites, with S_n acting. Denote the required number of unlabelled classes whose stabilizer has even order by B(n). Babai–Cameron's Lemma 3.1 identifies these exactly with the classes admitting an automorphism fixing no member. Their group characterization gives two properties of every stabilizer G: its Sylow 2-subgroups are cyclic or dihedral, and act freely on the underlying vertices. In particular every nontrivial elementary abelian 2-subgroup has rank 1 or 2 and is semiregular. Odd n has none.

For an even-order stabilizer G, the quotient of the order complex of its nontrivial elementary abelian 2-subgroups by G-conjugation is contractible by Słomińska's theorem (the finite case is included in the compact Lie statement). Since ranks are at most two, this is a finite graph, possibly with multiple edges as a quotient. Conjugation preserves subgroup rank, so there are no inversions of its edges. Its Euler characteristic is 1. Consequently, if a(G) and b(G) count G-conjugacy classes of order-two and Klein four subgroups, and c(G) counts G-conjugacy classes of flags C2<V4, then

**a(G)+b(G)−c(G)=1 if |G| is even, and 0 otherwise.**

This is the needed cancellation, not an assumption that involutions in G are all conjugate. Summing over all S_n-orbits of X_n, count simultaneous relabelling orbits of (class, subgroup) or (class, flag). There is exactly one conjugacy type in S_n of a semiregular elementary abelian group of each allowed rank, because its vertex orbits are all regular copies of the same group. Likewise all rank-1-in-rank-2 flags are conjugate in S_n: the automorphism group of the Klein four group acts transitively on its three lines.

For V=F2^d acting by simultaneous translations on its r=n/2^d regular copies, let X_n^V be its fixed switching classes. For a subgroup A≤GL(d,2) define M(d,A;n) to be the number of orbits on X_n^V of the group V^r ⋊ (S_r×A). If 2^d does not divide n, set this count to zero. For d=1, A={1}; for d=2, take A=GL(2,2) for unmarked subgroup and A=Stab_GL(2,2)(line) for flag (order2). These are precisely the corresponding normalizers. To see this, a normalizing permutation permutes the V-orbits and applies one common automorphism of V, with an arbitrary translation in each orbit, and conversely every such map normalizes V. Thus

**B(n)=M(1,1;n)+M(2,GL(2,2);n)−M(2,line stabilizer;n).**

Only the first term survives at n≡2 mod4, consistent with the already-known Corollary 7.7. For n divisible by four, the last two terms give the indispensable fusion correction. This reduces the original enumeration to three explicit Burnside sums. No orbit classification of all tournaments is needed.

## 2. Exact compressed evaluation by partitions and binary ranks

Identify a labelled switching class with the tournament representative in which vertex 0 beats every other vertex (switch neighbors so the row at 0 is forward; uniqueness follows because cuts not changing that row are trivial). Let x_ij for 1≤i<j<n be its flip bits relative to the increasing orientation, x_0i=0. Dimension D=binom(n−1,2). For a permutation g, let h=g^−1. The unnormalized new flip at ordered a<b is
`p_ab = x_{min(h(a),h(b)),max(h(a),h(b))} + [h(a)>h(b)] (mod2)`.
Normalizing the row at zero changes x_ij to p_ij+p_0i+p_0j. Therefore the fixed-point condition for g is an explicit affine linear system over F2. Append the systems for one or two translation generators of V and g. Let f(V,g) be 0 if inconsistent, otherwise 2^(D−rank), with rank of the coefficient matrix (equivalently the augmented rank when consistent). This counts X_n^{<V,g>} exactly.

Compress the Burnside average over the normalizer: write r=n/|V| and λ⊢r for the cycle lengths of the block permutation. Put z_λ=∏_j j^{m_j}m_j!, c=length(λ). Fix common automorphism α∈A. Along each block cycle of length s, conjugating by translations on the individual blocks makes the first s−1 translation offsets zero and leaves one net offset v in V. For every prescribed net offset, exactly |V|^{s−1} original offset sequences give it: the last offset occurs with unit coefficient and the preceding ones are free. Conjugation is by a member centralizing V so preserves f(V,g). Denote this representative by g_(λ,α,v), v∈V^c. The exact formula is

`M(d,A;n) = (1/|A|) Σ_{α∈A} Σ_{λ⊢r} [ 1/(z_λ |V|^{c}) · Σ_{v∈V^{c}} f(V,g_(λ,α,v)) ].`

The block-cycle term is just the proportion of permutations of type λ, with independent uniform net offsets. This is an explicit finite partition/rank computation of the desired sequence for arbitrary n, much smaller than enumerating the 2^D switching classes. It does not assume that a Sylow conjugacy class equals a full stabilizer conjugacy class.

## 3. Values, and independent literal orbit replay

Columns: n, marked involution classes, marked Klein-four classes, marked flags, unmarked bad classes.

| n | M1 | M2 | flag | B(n) |
|---:|---:|---:|---:|---:|
|2|1|0|0|1|
|4|2|1|1|2|
|6|4|0|0|4|
|8|31|6|10|27|
|10|560|0|0|560|
|12|47,184|240|688|46,736|
|14|13,638,720|0|0|13,638,720|
|16|13,962,822,600|234,240|700,160|13,962,356,680|
|18|50,834,408,956,672|0|0|50,834,408,956,672|

All odd n give zero. The n=8 correction is −4, so 31 marked involution classes are emphatically not 31 distinct bad classes.

Independently enumerate the entire labelled-class cube through n=8, generating its relabeling orbits by adjacent transpositions, and check every fixed-point-free involution on each orbit representative. This gives n=4: 8/8 labelled classes bad (2 types), n=6: 640/1024 (4 types), n=8: **355,840/2,097,152 (27 of 79 types)**. At n8 the 27 types have respectively 1,3,5,21 actual involutions in multiplicities 20,5,1,1. These are raw involution numbers, not their conjugacy counts in the Euler identity.

## Niche archive lenses and peer comparison

- [Dihedral clock and quaternion double-cover weights](https://github.com/eliottcassidy2000/abstract-structures/commit/c02ae7198a4a2827a95220b022364c7174a53774) explains why the raw order-four or involution incidence weights cannot be collapsed without conjugacy/fusion data. The orbit graph's Euler correction does precisely that.
- [1120 Klein lift and bilinear valuation census](https://github.com/eliottcassidy2000/numerology/commit/b05e5ea2dbdf4fcd3d8d6af08664c8ac0c9e3f6a) is a different incidence-weighted object. Here the flag count retains overlaps of order-two witnesses inside a Klein four rather than equating shared numerical frequencies.
- [Rooted group mask](https://github.com/eliottcassidy2000/translations/commit/1032ef69d5571aa93f2c506a0fb9d437a8b38d89) removes a group-coordinate without discarding the actual named subset. The root-zero bit chart plays this role in the affine-rank evaluator.
- The [peer's near-anti diameter obstruction](https://github.com/eliottcassidy2000/math/commit/5ea8a98ce32cebf168fd60655bc159afc76b8578) likewise separates marked witnesses from unmarked classes. Here the higher flag correction is exact, but it pertains to ordinary switching-class stabilizers, not converse-adjacent flip witness cosets.

## Replay A: compact partition/rank sum

```python
from itertools import combinations,product,permutations
from collections import Counter
from math import factorial
from fractions import Fraction
def parts(n,l=1):
 if n==0:yield ()
 else:
  for j in range(l,n+1):
   for p in parts(n-j,j):yield (j,)+p
def zpart(p):
 z=1
 for j,k in Counter(p).items():z*=j**k*factorial(k)
 return z
def setup(n):
 edges=list(combinations(range(1,n),2));D=len(edges)
 pos={e:1<<j for j,e in enumerate(edges)}
 const=1<<D
 def rows(g):
  inv=[0]*n
  for i,j in enumerate(g):inv[j]=i
  def term(a,b):
   i,j=inv[a],inv[b]
   return pos.get(tuple(sorted((i,j))),0) ^ (const if i>j else 0)
  t=[0]+[term(0,i) for i in range(1,n)]
  return [pos[i,j]^term(i,j)^t[i]^t[j] for i,j in edges]
 def basis(rs,bs=None):
  bs={} if bs is None else bs.copy()
  for v in rs:
   while v:
    k=(v&(const-1)).bit_length()-1
    if k<0:return None
    if k not in bs:bs[k]=v;break
    v^=bs[k]
  return bs
 return D,rows,basis
def marked(n,size,flag=False):
 if n%size:return 0
 r=n//size;D,rows,basis=setup(n)
 gens=[tuple((i//size)*size+((i%size)^j) for i in range(n)) for j in (1,2) if j<size]
 base=basis([x for g in gens for x in rows(g)])
 assert base is not None
 if size==2:autos=[(0,1)]
 else:autos=[(0,)+p for p in permutations((1,2,3)) if not flag or p[0]==1]
 ans=Fraction()
 tested=0
 for lam in parts(r):
  subtotal=0
  for a in autos:
   for net in product(range(size),repeat=len(lam)):
    g=[0]*n;start=0
    for s,v in zip(lam,net):
     for j in range(s):
      i=start+j;dest=start+(j+1)%s
      for u in range(size):
       g[i*size+u]=dest*size+(a[u]^(v if j==s-1 else 0))
     start+=s
    b=basis(rows(g),base);tested+=1
    if b is not None:subtotal+=2**(D-len(b))
  ans+=Fraction(subtotal,len(autos)*zpart(lam)*size**len(lam))
 assert ans.denominator==1,(n,size,flag,ans)
 return int(ans),tested
for n in range(2,19,2):
 a,ta=marked(n,2)
 if n%4==0:b,tb=marked(n,4);c,tc=marked(n,4,True)
 else:b=c=tb=tc=0
 print(n,a,b,c,a+b-c,"rank-bank",ta+tb+tc,flush=True)

```

## Replay B: independent literal orbit enumeration

```cpp
#include <bits/stdc++.h>
using namespace std;
int n,D;int ix[8][8];vector<pair<int,int>> E;
int srcbit(int mask,int a,int b){return ((a&&b)?((mask>>ix[a][b])&1):0)^(a>b);}
int act(int mask,const vector<int>&p){
 int inv[8];for(int i=0;i<n;i++)inv[p[i]]=i;
 int r=0;for(int j=0;j<D;j++){auto [a,b]=E[j];int v=srcbit(mask,inv[a],inv[b])^srcbit(mask,inv[0],inv[a])^srcbit(mask,inv[0],inv[b]);r|=v<<j;}return r;
}
int main(){
 for(n=2;n<=8;n++){
  E.clear(); memset(ix,-1,sizeof ix);
  for(int i=1;i<n;i++)for(int j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.size();E.emplace_back(i,j);}D=E.size();int S=1<<D;
  vector<array<array<int,256>,3>> tab(n-1);vector<int> constant(n-1);
  for(int t=0;t<n-1;t++){vector<int>p(n);iota(p.begin(),p.end(),0);swap(p[t],p[t+1]);constant[t]=act(0,p);
   for(int a=0;a<3;a++)for(int b=0;b<256;b++)tab[t][a][b]=act((b<<(8*a))&(S-1),p)^constant[t];}
  vector<vector<int>> invs;vector<int>p(n);iota(p.begin(),p.end(),0);
  do{bool yes=true;for(int i=0;i<n;i++)if(p[i]==i||p[p[i]]!=i){yes=false;break;}if(yes)invs.push_back(p);}while(next_permutation(p.begin(),p.end()));
  vector<unsigned char> seen(S);vector<int>q;int tot=0,bad=0,lab=0;map<int,int> hist;
  for(int x=0;x<S;x++)if(!seen[x]){
   ++tot;q.clear();q.push_back(x);seen[x]=1;
   for(size_t j=0;j<q.size();j++){int v=q[j];for(int t=0;t<n-1;t++){int y=constant[t]^tab[t][0][v&255]^tab[t][1][(v>>8)&255]^tab[t][2][(v>>16)&255];if(!seen[y]){seen[y]=1;q.push_back(y);}}}
   int invcnt=0;for(auto &g:invs)if(act(x,g)==x)invcnt++;
   if(invcnt){bad++;lab+=q.size();hist[invcnt]++;}
  }
  cout<<n<<" labelled "<<S<<" types "<<tot<<" bad "<<bad<<" bad labelled "<<lab<<" hist ";for(auto [k,v]:hist)cout<<k<<":"<<v<<" ";cout<<"\n";
 }
}

```
