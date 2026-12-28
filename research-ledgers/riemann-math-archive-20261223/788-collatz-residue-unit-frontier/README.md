# Transfer 788 — Problem-ledger audit: the strong Collatz residue record has a marked 3-unit frontier

Source [S59u consolidated ledger](https://github.com/eliottcassidy2000/math/blob/eb2d133c448d2f63ed6f706ed3c54833da8f8f38/00-navigation/PROBLEM-LEDGER.md), section D, promotes the harmonic defect as an underworked target. We preserve the consolidation's credits (klein S332, kind-pasteur S128c104, mac-mini S140). The mathematical source is [HYP-2143/2144](https://github.com/eliottcassidy2000/math/commit/420295b08067e03a46efcee31b95f852da3ac0df). Its exact identity is valid; the asserted near-0.2257 sharp bound remains a conjecture. The external [Nikzad–Frinkle–Bagherzadeh preprint, §2 and Example 3.23](https://hexagonmath.org/pdf/2611.00033v1) identifies this as Roosendaal's strong residue conjecture, reports a finite record through 2^32 and proves a substantially stronger uniform bound than the elementary tail argument below (rho<4/3). Thus no priority claim for the existence of a uniform bound or the value 993. The ledger's Jacobian-related claims are not used or endorsed here.

## 1. Exact residue and the leaf reduction

Write S(x)=(3x+1)/2^v2(3x+1) for positive odd x. For a terminating odd n, put L=odd steps until 1, K=sum of halving counts, and

    rho(n)=2^K/(3^L n)
    D(n)=log rho(n)=sum_{odd inputs x>1} log(1+1/(3x)).

This telescopes as in the archive. For an odd 3-unit n, the powers of 2 run through all six units mod 9. There is exactly one k∈{1,…,6} with 2^k n≡1 mod9. Then x=(2^k n−1)/3 is an odd multiple of 3, satisfies S(x)=n, and x>1. It is a **leaf** of the odd predecessor tree (no odd integer maps to a multiple of 3). Conversely every odd 3-unit has infinitely many odd predecessors. Consequently every terminating 3-unit can be strictly improved by a terminating leaf, explicitly with x<64n/3, and

    D(x)-D(n)=log(1+1/(3x))≥log(1+1/(64n−1)).

Here “leaf” refers to the full positive odd inverse tree, not the ordinary shortcut graph which also has even predecessors. This proves the supremum over terminating seeds equals the supremum over leaves divisible by 3. It isolates the correct type of possible maximizer without an arbitrary large search cutoff. In particular, a maximum attained at 993 is structurally possible (993 is a leaf); a maximum at a 3-unit could never be final.

## 2. Exact census of a second marked record

Instead of accumulating floating logarithms, use a table of the exact pair (K,L) for every odd seed <50,000,000. Ascending induction stops on a previously certified pair, verifies every trajectory with overflow and iteration guards, and obtains the new pair by adding the intervening integer counts. For each pair retain only the smallest seed n, and separately the smallest seed coprime to 3. These suffice because 2^K/(3^L n) strictly decreases with n for fixed K,L.

The exact rational comparison of 2,658 distinct pairs gives:

| bank | seed | K | L | D (display only) |
| --- | ---: | ---: | ---: | ---: |
| all odd seeds | 993 | 61 | 32 | 0.22565411273198113 |
| odd 3-unit seeds | 32917703 | 141 | 73 | 0.225534230054178 |

The unit gap is about 0.0001198826778. The comparison is integer cross multiplication, not a floating ranking; 24,999,999 nontrivial odd seeds verified, plus 1. Maximum traversed odd state 158212566283697; largest added prefix 188 odd steps; max K=466, max L=278. The main record replicates only a subset of the external preprint's larger verification; the additional named 3-unit maximum is the useful new register.

There is also a global tie rigidity check without any search-height assumption. If an odd terminating n has rho(n)=rho(993), then

    n=993·2^(K−61)·3^(32−L).

Because n and 993 are odd, K=61. Since 993=331·3, n=331·3^j, L=33−j with 0≤j≤32. These 33 specific integers, some far outside the census, are individually tested by exact integer iteration. Only j=1 satisfies both operation counts. Therefore **the only odd terminating seed with exactly the residue of 993 is 993 itself**, globally. Even powers of two multiplying 993 have the same residue, and these are the only additional positive terminating ties. This does not show that no seed exceeds it.

## 3. Explicit tail and a finite sufficient target

The [peer's finite-control occupation theorem](https://github.com/eliottcassidy2000/each-problem/commit/f2d4970c4f80a15842460c1c13a2856aed50f45c) gives a uniform sublinear bound (and credits the older fixed-shift result). Specialize its fixed-time argument to an explicit dyadic tail, including a finite path's last few steps. Let T be the shortcut map and consider a finite path with distinct positive input states, stopping before or on a repeated state; the endpoint itself need not be an input. Write V_j for number of inputs ≤2^j. The same result applies to an infinite nonrepeating path by taking finite prefixes.

For j≥2 set a_j=max{a≥0:3^a≤2^(j−2)} and B_j=sum_{a>a_j} binom(j,a). A length-j parity word fixes exactly one residue modulo 2^j, by induction on the parity. For any input ≤2^j with at most a_j odd steps in the next j operations, the affine expansion is

    T^j(x) = (3^a/2^j)x + c,  0≤c≤(3/2)^a−1.

The inequality for c follows by inserting each additive 1/2 at an odd shortcut step and bounding subsequent odd multiplication by 3/2; even steps only shrink it. Hence T^j(x)<2^(j−1). All such inputs at least j steps before the end inject into the smaller input bank, by nonrepetition. At most j inputs near the end are not eligible. The high odd-count bank has at most B_j inputs (one per parity residue below 2^j). Therefore

    V_j−V_(j−1) ≤ B_j+j.

This is an exact annulus bound on the whole path, not just an asymptotic occupation bound on a divergent trajectory. Since log(1+1/(3x))<1/(3x), the defect of all input odds exceeding 2^J is bounded by

    τ(J) = (1/3) sum_{j>J} (B_j+j)/2^(j−1)     (J≥1).

For explicit convergence, 3^5<2^8 and t=5/3 give B_j≤ t^(5/4)[(1+t)/t^(5/8)]^j <2(2·0.97)^j; both constant comparisons are checked by raising to the eighth power. Thus beyond N the residual of τ is bounded by

    (4/3)·(97/100)^(N+1)/(1−97/100) + 2(N+2)/(3·2^N).

Summing exact rational binomial terms up to N=1000 gives upper bounds τ(25)<3.091305, τ(300)<0.000094, τ(350)<0.000015372, τ(500)<0.000000073. This elementary, self-contained bound is weaker at accessible scales than the preprint's optimized counting; its value is the explicit all-height tail with no finite delay-record assumption.

Let A(B) be the maximum of D among terminating odd seeds ≤B, and U(B) the maximum among those coprime to 3, including 1 with D=0. For any terminating n>B, its first *odd* iterate y≤B exists and must be coprime to 3, because it is the output of at least one odd accelerated step. Every earlier odd input is >B, so

    sup D ≤ max(A(2^J), U(2^J)+τ(J)).

The new point is replacing the unconditional all-seed cutoff record in the second term by the **unit** record. Without that mark, an error term however small can never certify the equality of the record maximum: A(B) already equals the candidate. If A(2^J)=D(993) and U(2^J)≤D(32917703) for J=300, the inequality would certify Roosendaal's conjecture, since the measured exact unit gap exceeds τ(300). More generally, only a gap greater than the actual uniform tail is needed. Neither premise has been established at 2^300; a gigantic brute-force census is not a practical proof plan. The open target is a certified all-height upper bound for the *unit* branch, or an appropriately localized tail bound below the observed gap. No Collatz convergence follows.

## 4. Supporting archive connections

- [Weighted dyadic reciprocal relation fence](https://github.com/eliottcassidy2000/abstract-structures/commit/0d1ed0e15296c0cb85e21b7b0a1f2677b59cc295): a different tail estimate removes a scale degree by forcing two named magnitudes. Here a fixed j landing injection removes the low-density input bank rather than estimating its entire cardinality separately.
- [2310 reciprocal top-overlap loss](https://github.com/eliottcassidy2000/numerology/commit/fed40844ea211dad15109a5750cd138e22d68378): matching every pair overlap can conceal the top event. The analogous lost mark here is whether the maximizing seed can be an odd output at all.
- [Bounded slack with retained length residue](https://github.com/eliottcassidy2000/translations/commit/dbf83598f946cb31517b6f9d91f33472f421295c): the slope alone misses the three exceptional residue classes; the defect cutoff likewise needs the 3-unit mark. The actual finite leaf lift uses a six-clock mod 9, not the separate cover's length mod 24.
- Peer [finite-window critical Gaussian dip result](https://github.com/eliottcassidy2000/each-problem/commit/03f0aef3ec392f18158839eea4b9500e8ed043f9) measures frequency across seeds; our injection tracks distinct visits within an individual path. Neither can replace the other. A useful next test would be a two-shore dyadic count conditioned on entering a named 3-unit, capable of cutting the tail without charging every possible high parity cylinder.

## 5. Exact replay

Compile and run the C++ table generator, then Python compares its retained records. This does not require floating-point logarithms except to display the final answers.

```cpp
#include <iostream>
#include <vector>
#include <cstdint>
#include <algorithm>
using namespace std;
struct KL { uint16_t k,l; };
int main(){
 const uint64_t N=50000000; const unsigned M=2048;
 vector<KL> D(N/2,{0,0});vector<uint64_t> best(M*M),unit(M*M);
 uint64_t maxval=1;unsigned maxprefix=0,maxk=0,maxl=0;
 for(uint64_t n=3;n<N;n+=2){
   uint64_t x=n;unsigned k=0,l=0;
   while(x!=1 && (x>=N||D[x/2].l==0)){
     if(x>(UINT64_MAX-1)/3||++l>100000){cerr<<"overflow or cap "<<n;return 1;}
     maxval=max(maxval,x);
     x=3*x+1;unsigned v=__builtin_ctzll(x);k+=v;x>>=v;
   }
   maxprefix=max(maxprefix,l);
   k+=D[x/2].k;l+=D[x/2].l;
   if(k>=M||l>=M){cerr<<"pair cap "<<n;return 1;}
   D[n/2]={(uint16_t)k,(uint16_t)l};maxk=max(maxk,k);maxl=max(maxl,l);
   unsigned at=k*M+l;
   if(!best[at])best[at]=n;
   if(n%3 && !unit[at])unit[at]=n;
 }
 cerr<<"N "<<N<<" maxval "<<maxval<<" prefix "<<maxprefix<<" maxK "<<maxk<<" maxL "<<maxl<<"\n";
 for(unsigned k=0;k<M;k++)for(unsigned l=0;l<M;l++){
   unsigned at=k*M+l;if(best[at])cout<<k<<" "<<l<<" "<<best[at]<<" "<<unit[at]<<"\n";
 }
}
```

```python
from fractions import Fraction
p=[tuple(map(int,l.split())) for l in open('r788_pairs.tsv')]
for col in [2,3]:
 b=max((Fraction(2**k,3**l*n[col-2]),n[col-2],k,l) for k,l,*n in p if n[col-2])
 assert b[1:]==((993,61,32) if col==2 else (32917703,141,73))
assert len(p)==2658
```

The separate small Python replay verifies the exact dyadic tail, all 33 potential tying seeds, and 3,333 mod-9 lifts.

```python
from fractions import Fraction as F
from math import comb,log
def orbit(n):
 k=l=0; seen=set()
 while n!=1:
  assert n not in seen and l<100000
  seen.add(n);v=3*n+1;a=(v&-v).bit_length()-1;k+=a;l+=1;n=v>>a
 return k,l
R=F(97,100)
assert 3**5<2**8 and F(5,3)**10<2**8
assert (F(4,3)/R)**8 < F(5,3)**5
# Rational dyadic tail upper with simple geometric remainder. 
def tau(J,N=1000):
 ans=F(0)
 for j in range(J+1,N+1):
  a=0
  while 3**(a+1)<=2**(j-2):a+=1
  ans+=F(sum(comb(j,k) for k in range(a+1,j+1))+j,3*2**(j-1))
 return ans+F(4,3)*R**(N+1)/(1-R)+F(2*(N+2),3*2**N)
for J in [25,300,350,500]:
 t=tau(J); print('J',J,'tau upper',float(t))
assert tau(300)<F(94,10**6)
# Exact collision family. n=331*3^j and L=33-j
rho=F(2**61,3**32*993)
same=[]
for j in range(33):
 n=331*3**j;k,l=orbit(n)
 if (k,l)==(61,33-j):same.append(n)
 # verify direct rational equality
 assert (F(2**k,n*3**l)==rho)==((k,l)==(61,33-j))
assert same==[993]
print('all possible odd exact ties exhausted:',same)
# One of three odd-parent exponents gives a multiple of 3, minimum exponent in 1..6.
for n in range(1,10000,2):
 if n%3:
  ks=[k for k in range(1,7) if pow(2,k,9)*n%9==1]
  assert len(ks)==1
  k=ks[0];x=(2**k*n-1)//3
  assert x%6==3 and (3*x+1)//2**k==n
print('leaf lift checks passed')

```
