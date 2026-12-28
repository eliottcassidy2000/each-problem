# Transfer 782 — Path-regular classification, the exact Hamilton price of permutation order, and a three-prime fixed-core failure

Source boxeph:2026-07-20:S151, [pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66-L77), [actual two-ladders script/census](https://github.com/eliottcassidy2000/math/commit/83af8c6454f6d94e3b46cdf38571bf09b78c7463). The archive asked about the 2/6 and 7/21 ladders, established free action on Hamilton paths, and left path-regular classification and composite anti-order thresholds. The unrestricted size thresholds are proved in [Transfer 781](https://github.com/eliottcassidy2000/each-problem/commit/da25fd1ac494b37b93b4217e27f46a5bdb4aa5a6); here we quantify the Hamilton count, not only the number of sites.

## 1. The path-regular classification is complete

Write H(T) for the count of directed Hamilton paths, G=Aut(T), and Q(T)=H(T)/|G|, the number of free G-orbits. The action is free because an ordered Hamilton path names every vertex. Rédei forces H odd, so both |G| and Q odd. The canonical strong-component factorization is an ordered join; every Hamilton path runs through the components in that unique order, and automorphisms preserve each component. Therefore H, |G|, and Q all multiply.

**Theorem. Q(T)=1 iff every strong component is K1 or C3.**

For a strong T with Q=1, choose a Hamilton cycle by Camion. All its n rotations are Hamilton paths. Since all such paths are in the same G-orbit, the cycle rotation itself must be an automorphism. In particular T is a regular circulant of odd order n, and every Hamilton path closes into a directed cycle (the closing property is invariant under G).

If n≥11, every regular tournament is at least 4-strong. Indeed if a k-site cut breaks strong connectivity, partition the remaining vertices into nonempty A→B, of sizes a,b. Averaging the outdegrees in A and indegrees in B gives b+(a−1)/2≤(n−1)/2 and a+(b−1)/2≤(n−1)/2. Adding yields 3(n−k)≤2n, so k≥n/3. Thomassen's [Hamiltonian-connected tournaments, JCTB 28 (1980)](https://doi.org/10.1016/0095-8956(80)90061-1) proves that 4-strong tournaments are Hamiltonian-connected. Thus choose an arc u→v; there is a Hamilton path from u to v, which cannot close, a contradiction. For n=5,7,9, exhaust the only remaining circulant masks with a chosen generator 1 in the connection set (2,4,8 masks). The endpoint DP below finds a Hamilton path from 0 to an outneighbor for each of the 14 masks. This is a finite exact base, not extrapolation. C3 has three paths and three automorphisms; K1 has one each. Multiplying over components finishes the proof.

Corollaries:
- Every prime Hamilton count h>3, if attained, belongs only to asymmetric tournaments: a nontrivial automorphism group would have order h by divisibility and force Q=1, hence H a power of 3.
- The path-regular isomorphism classes of order n are the ordered compositions of n into 1 and 3. Exactly binom(n−2j,j) have H=|G|=3^j. Thus the class count has OGF 1/(1−z−z³), the ordinary Narayana-cows/shear-two clock of [Transfer 779](https://github.com/eliottcassidy2000/each-problem/commit/453af64c4b377a125695f160b14b878d05cbe116). Its labeled count is n! sum_j binom(n−2j,j)/3^j, i.e. exponential generating function 1/(1−z−z³/3). This independently explains the peer's rigid-stack normalization Z_n; it is not an assertion about all Hamilton orbit counts. A path-regular class is self-converse exactly when the component word is palindromic. For even 2m there are f_m such words; for odd 2m+1 there are f_m+f_(m−1), with f_0=1,f_negative=0.

## 2. A merge lemma gives the exact Hamilton price of any prescribed symmetry

For a supplied partition of the vertices into induced subsets S_i,

    H(T) ≥ product_i H(T[S_i]).

Give every S_i a chosen Hamilton path. Merge the first two ordered lists by repeatedly emitting whichever of their two current heads beats the other; if one list is empty emit the rest of the other. Every consecutive output is an arc: if the next output is from the same list this follows from its path, and otherwise the prior chosen head beat the other current head. Iterate this deterministic merge over the lists; the final Hamilton path retains each original list as a subsequence. Distinct tuples have distinct final paths, giving an actual injection rather than a heuristic independence inequality. This also proves monotonicity of H under induced-subtournament inclusion.

For odd a, define mu(a) as the minimum H of a circulant tournament of order a (mu(1)=1). A cycle of length a in the permutation of an automorphism induces a circulant tournament on that orbit. Thus the exact least H over tournaments fixed by a specified automorphism with odd cycle lengths a_i is product_i mu(a_i). The merge injection proves the lower bound; the ordered join of minimizing circulants (one per orbit) realizes the given permutation and the product exactly. All even cycles are excluded from tournament automorphisms.

For a specified reversing permutation of type (2a_1,...,2a_r,epsilon fixed), the odd halves under its square are two disjoint cyclic a_i-orbits. The least H is exactly product_i mu(a_i)^2. Attainment: choose minimizing circulant blocks in one half of an ordered join and place their converses in reverse order in the other half, with an optional central singleton. A reversing involution swaps corresponding blocks, and an independent rotation on each paired block commutes with it. The product realizes the prescribed reverse cycle lengths. This is a generalization of the peer's pure-blue 2/6 stack; it does not assume that a minimizing circulant is unique.

Even more, for odd d and any number of available vertices, the sharp absolute minimum count admitting an automorphism of order d, or respectively an anti-automorphism of order 2d, is

    MinAutH(d)  = product_{p^e||d} mu(p^e),
    MinAntiH(2d)= product_{p^e||d} mu(p^e)^2.

Proof: if a=bc, restrict a cyclic orbit to the subgroup of order b, splitting into c cyclic b-orbits. The merge gives mu(bc)≥mu(b)^c and likewise ≥mu(c)^b. When both b,c≥2 these bounds imply mu(bc)≥mu(b)mu(c). Also mu(a)≥mu(b) whenever b|a. Assign each maximal prime power of the lcm d to one containing orbit, then factor each assigned product by the inequality. Attainment uses the separate prime-power orbit lengths, exactly the minimum number of sites from Transfer 781 (and arbitrary extra singleton components; for reverse symmetries add them palindromically). Thus both the count and site optima are attained simultaneously. This is not a statement about minimizing among strong or regular boards as a whole.

Exact circulant bank (for each n all 2^((n−1)/2) masks, start-0 DP times n):

|a|mu(a)|max H|number of minimum masks|
|--:|--:|--:|--:|
|3|3|3|2|
|5|15|15|4|
|7|175|189|6|
|9|3159|3357|4|
|11|92411|95095|10|
|13|3669497|3711175|12|
|15|193215375|198464295|8|

Thus order-5 automorphism requires H≥15 at ANY ambient order, order-7 requires H≥175, order-11 requires H≥92411. Anti-orders 6,10,14 cost at least 9,225,30625 paths; order30 needs just 2025 (minimizing separate 3,5 clocks), not mu(15)^2. The analogy to the 7/21 ladder is precise only on the H side, not a claim about geometric degrees of Keller maps. [Transfer 777](https://github.com/eliottcassidy2000/each-problem/commit/85000c0953b2a6bd807dacdb3a304b96c79802a0) already establishes absences 7 and21 at all orders and corrects the Keller odd-degree conjecture.

S151's H=35 asymmetry extends to every ambient order. By the cited strong minimum bound H≥5^((n−1)/3), a strong component with count≤35 has at most seven vertices. Since H=7 is absent, the multiplicative decomposition of H=35 forces one strong component with H=35 and the rest singletons. A nonidentity automorphism has prime divisor 5 or7 by free action. The 52 exact prime-symmetric small boards in the replay (n=5..7) have H sets {15}, {15}, {15,135}, {175,189}; none has35. Thus every H=35 board is asymmetric, not only the archived order-seven witness.

## 3. Three prime clocks: exact unit-pair padding and a counterexample to fixed-core regularity

Peer [two-prime minimum fixed-core analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798430082090969) asks whether its regular fixed-core result extends to three prime clocks. We answer no, with a minimal-size example, and give the exact padding cost for prescribed coprime long half-cycles.

Use the orbit diamonds of Transfer 781. For pairwise coprime odd half-lengths a_i, every inter-long seam assigns a signed defect of size a_j to i or size a_i to j, but only one endpoint; gcd=1 forces (L,R)∈{(±1,0),(0,±1)}. Write s_i=(a_i+1)/2 and D_i for the sum over these long-long seams.

Appending k unit pairs gives a regular reversing type **iff** some such assignment has |D_i|≤s_i+k for every i. Necessity: each unit gives at most 1 additional defect at a long endpoint. Sufficiency: put all long-unit seam defects at the long endpoints, with signs chosen for each long cycle to bring its total within s_i. The allowed adjustments are −k,−k+2,...,k, which work even with parity because s_i≥1. Every unit receives zero from long seams. Balance the unit-unit contributions by assigning each seam to the later unit, with alternating signs so its total has magnitude≤1. This yields an exact threshold min_assignment max_i (|D_i|−s_i)_+.

For three odd distinct primes p<q<r, minimizing this finite ownership problem gives the closed expression

    k* = min(
       max(0, r-q-s_p, q-s_r),
       max(0, r-p-s_q, p-s_r),
       max(0, q-p-s_r, p-s_q)
    ).

Proof: if every vertex owns one seam, p gets at least q and the cost is ≥q−s_p. Otherwise one vertex owns two, one owns one, and one owns zero. The double-owner optimally chooses opposite signs, giving the difference of the other two weights. Among those remaining two choose the larger to own their common seam, which minimizes its single-seam charge. The displayed three options enumerate the double-owner. The option with r double-owner never costs more than q−s_p, so the cycle case cannot improve it. This agrees with all 4^3=64 assignments for each of 364 prime triples in the replay. The first regular order among this long-cycle-plus-unit architecture is 2(p+q+r+k*)+1. When k*<p, it is also the first regular order admitting anti-order 2pqr at all: any extra nonunit part costs at least p, and combining two distinct odd prime parts into their product costs at least 7 extra (indeed >p for p the smallest here), more than k*. Thus smaller proposed partitions can only be of the specified architecture.

**The fixed core need not remain regular at that minimum.** Take (p,q,r)=(11,13,17). Then s=(6,7,9), k*=2, minimum size 87 and anti-order 4862. Name the long cycles P,Q,R, and two units U,V. Use these long-long choices (L,R) in increasing index order:
- P-Q (0,−1), P-R (0,+1), Q-R (+1,0). Result D_P=0,D_Q=6,D_R=11.
- P-U (0,+1), Q-U (0,−1), R-U (−1,0): U gets 11−13=−2, R loses 1.
- P-V (+1,0), Q-V (+1,0), R-V (−1,0): V long defect zero.
- U-V (+1,0).

Total D=(1,7,9,−1,0), satisfying slacks (6,7,9,1,1) exactly. The canonical construction realizes all scores equal 43 and the required anti-order. But the five fixed-core vertices of the squared reversing permutation have internal outdegree list (4,2,0,2,2), not regular. The first two distinct long clocks have their unequal contributions cancel down to −2, paid by an internal unit seam. This is a literal minimum-order counterexample to the regular-fixed-core premise in the three-clock extension. It does not disprove the peer's two-clock result, nor establish a full named-deck collision on 87.

General sufficient guard: if every nonzero signed subset sum of the long weights has magnitude>k and no nonempty signed subset sums to 0, then a unit cannot receive any long-seam charge (its remaining unit-unit defect has magnitude≤k−1, and its slack is1). Under that guard the fixed unit core is regular. At three close primes, the guard may fail even at minimal k, as above; further module classifications require joint signed data, not independent prime-wise reads.

## 4. Three checked archive connections and peer

- [Orbit-weighted exact Hamilton product](https://github.com/eliottcassidy2000/abstract-structures/commit/0f8d1f2f6646d0f85706681a51254afd219dbceb): its contiguous-block expected quotient is a stronger marked setting; the injection in §2 allows literal interleaving and works with arbitrary disjoint blocks.
- [Narayana 60984 reflection kernel](https://github.com/eliottcassidy2000/numerology/commit/fa6440f7612a963bd694cd271427502cbd9fa582): names palindromic paired peak counts. Our palindrome count concerns a different object, 1/3 component words, and the actual free action gives its EGF weights.
- [Path-cover homotopy and blue Lefschetz sign](https://github.com/eliottcassidy2000/translations/commit/0d69f178dc166dd773ad38271c6550a211ee9319): period-three residue and reflection arise from distinct pointed chain complexes there; here the exact strong-component word and the paired symmetry give a period-three recurrence instead of a homotopy identification.
- [Peer's rigid-stack four-bit trim law](https://github.com/eliottcassidy2000/each-problem/commit/fa7fe65b04525d2ec6efba6972400f812333cfba) uses Z_n=Z_(n−1)+Z_(n−3)/3; §1 identifies that very 1/3 composition class intrinsically as the entire H=|Aut| stratum. The independent three-clock counterexample addresses the peer's fixed-core test above. No unrestricted Chan–Pak claim.

## 5. Replay

C++ computes all 254 circulant masks at 3≤n≤15 and the 14 bypass checks. Python checks the 52 small prime-symmetric boards, compares the three-clock formula with all 64 owner/sign assignments at 364 prime triples, and verifies the actual 87-site tournament's degree list, anti-permutation and core scores. All-order conclusions use the proofs, not finite inference.

```cpp
#include <bits/stdc++.h>
using namespace std;
using ull=unsigned long long;
int main(){
 for(int n=3;n<=15;n+=2){
  int m=(n-1)/2; ull mn=ULLONG_MAX,mx=0;int nmin=0,maskmin=0,check=0;
  for(int mask=0;mask<(1<<m);mask++){
   vector<int> S;for(int i=1;i<=m;i++)S.push_back((mask>>(i-1)&1)?i:n-i);
   vector<unsigned> adj(n);
   for(int i=0;i<n;i++)for(int d:S)adj[i]|=1u<<((i+d)%n);
   vector<ull> dp((1<<n)*n,0);
   dp[n]=1; // mask=1, endpoint=0
   int full=(1<<n)-1;
   for(int a=1;a<=full;a+=2){
    for(unsigned ends=a;ends;ends&=ends-1){
     int i=__builtin_ctz(ends); ull v=dp[(size_t)a*n+i];
     if(!v)continue;
     for(unsigned ns=adj[i]&~a;ns;ns&=ns-1){
      int j=__builtin_ctz(ns);dp[(size_t)(a|(1<<j))*n+j]+=v;
     }
    }
   }
   ull H=0,bypass=0;for(int i=0;i<n;i++){
    H+=dp[(size_t)full*n+i];if(adj[0]>>i&1)bypass+=dp[(size_t)full*n+i];
   }
   H*=n;
   if(n<=9 && n>=5 && (mask&1)) {assert(bypass>0);check++;}
   if(H<mn){mn=H;nmin=1;maskmin=mask;}else if(H==mn)nmin++;
   mx=max(mx,H);
  }
  cout<<n<<" min "<<mn<<" max "<<mx<<" min masks "<<nmin<<" witness mask "<<maskmin<<" bypass checks "<<check<<endl;
 }
}
```

```python
from itertools import combinations,product
from math import gcd,lcm
def H(A):
    n=len(A); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if dp[S][i]:
                for j in range(n):
                    if not (S>>j&1) and A[i][j]:dp[S|1<<j][j]+=dp[S][i]
    return sum(dp[-1])
bank=0
for n in range(5,8):
    for p in [5,7]:
        if p>n:continue
        sig=[(i+1)%p if i<p else i for i in range(n)]
        unseen=set(combinations(range(n),2));orbits=[]
        while unseen:
            x,y=min(unseen);orb=[]
            while tuple(sorted((x,y))) in unseen:
                unseen.remove(tuple(sorted((x,y))));orb.append((x,y));x,y=sig[x],sig[y]
            assert (x,y)==orb[0];orbits.append(orb)
        vals=set()
        for bits in product(range(2),repeat=len(orbits)):
            A=[[0]*n for i in range(n)]
            for b,O in zip(bits,orbits):
                for x,y in O:A[x][y]=b;A[y][x]=1-b
            vals.add(H(A));bank+=1
        assert 35 not in vals
        print(n,p,sorted(vals))
print('prime-symmetric small boards',bank)

def three(P):
    s=[(a+1)//2 for a in P]
    ans=10**10
    for bits in product(range(4),repeat=3):
        D=[0]*3
        for (i,j),b in zip(combinations(range(3),2),bits):
            if b<2:D[i]+=P[j]*(2*b-1)
            else:D[j]+=P[i]*(2*(b-2)-1)
        ans=min(ans,max(0,max(abs(d)-v for d,v in zip(D,s))))
    return ans
primes=[3,5,7,11,13,17,19,23,29,31,37,41,43,47]
for P in combinations(primes,3):
    p,q,r=P; S=[(a+1)//2 for a in P]
    F=min(max(0,r-q-S[0],q-S[2]),
          max(0,r-p-S[1],p-S[2]),
          max(0,q-p-S[2],p-S[1]))
    assert F==three(P),(P,F,three(P))
print('three-clock padding formulas',len(list(combinations(primes,3))))
P=[11,13,17,1,1];m=sum(P);n=2*m+1
# pair defects in order: score deviations D=(1,7,9,-1,0)
LR={(0,1):(0,-1),(0,2):(0,1),(0,3):(0,1),(0,4):(1,0),
    (1,2):(1,0),(1,3):(0,-1),(1,4):(1,0),
    (2,3):(-1,0),(2,4):(-1,0),(3,4):(1,0)}
D=[0]*5
for (i,j),(L,R) in LR.items():D[i]+=P[j]*L;D[j]+=P[i]*R
assert D==[1,7,9,-1,0] and three(P[:3])==2
A=[[0]*m for _ in range(m)]; C=[[0]*m for _ in range(m)]
blocks=[];s=0
for a in P:blocks.append(list(range(s,s+a)));s+=a
rootbeats=[]
for i,(a,B) in enumerate(zip(P,blocks)):
    for j,k in product(range(a),repeat=2):
        A[B[j]][B[k]]=int(0<(k-j)%a<=(a-1)//2)
    count=(a+1)//2-D[i] # C row sum + E's root win
    rw=max(0,count-a);rootbeats.append(1-rw);count-=rw
    allowed={0} if count%2 else set()
    for h in range(1,count//2+1):allowed.update([h,a-h])
    for j,k in product(range(a),repeat=2):C[B[j]][B[k]]=int((k-j)%a in allowed)
for (i,j),(L,R) in LR.items():
    u=(1+L-R)//2;v=(1+L+R)//2
    for x,y in product(blocks[i],blocks[j]):
        A[x][y]=u;A[y][x]=1-u;C[x][y]=C[y][x]=v
T=[[0]*n for _ in range(n)]
for x,y in product(range(m),repeat=2):
    T[x][y]=A[x][y];T[m+x][m+y]=A[y][x]
    T[x][m+y]=C[x][y];T[m+y][x]=1-C[x][y]
sig=list(range(n))
for i,B in enumerate(blocks):
    for j,x in enumerate(B):
        T[2*m][x]=rootbeats[i];T[x][2*m]=1-rootbeats[i]
        T[2*m][m+x]=1-rootbeats[i];T[m+x][2*m]=rootbeats[i]
        nxt=B[(j+1)%len(B)]
        sig[x]=m+nxt;sig[m+x]=nxt
assert all(sum(row)==m for row in T)
assert all(T[i][j]+T[j][i]==1 and T[i][j]==T[sig[j]][sig[i]] for i in range(n) for j in range(i+1,n))
U=blocks[-2]+blocks[-1]+[m+i for i in blocks[-2]+blocks[-1]]+[2*m]
print('regular triple-clock n',n,'anti-order',2*lcm(*P),'fixed core scores',[sum(T[i][j] for j in U) for i in U])
```
