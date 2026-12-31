# Exact integer gap compiler excludes positive nontrivial cycles through 100,000 odd steps

Source [S596](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) tests exponent words e_i<=5,k<=7 and compares the relative gap between powers of 2 and 3. This note gives an unconditional finite certificate for *all* exponent words at far larger fixed k, with no Baker theorem, no bound on an individual exponent, and no dependence on prior computational verification. This is not a new asymptotic cycle exclusion or a global Collatz proof.

Let a be the least odd member of any positive nontrivial accelerated Collatz cycle, with k odd members counted with multiplicity, total halving exponent E. Since each odd-to-odd step has multiplier (3+1/x)/2^{e_i}, multiplying gives
2^E/3^k = product_i(1+1/(3x_i)) >1.
Since x_i>=a, logarithms give
log(2^E/3^k) <= k log(1+1/(3a)) < k/(3a).
For R>1, log R >=1-1/R, so
a < k 2^E/[3(2^E-3^k)].
The RHS decreases as E increases. Because E>=ceil(log2(3^k))=bit_length(3^k), the sharp **integer rational** cap used here is
a <= floor((k 2^{bit_length(3^k)}-1)/(3(2^{bit_length(3^k)}-3^k))).
The -1 in the numerator enforces the strict inequality for an integral a. This turns a two-clock gap into a finite height certificate, rather than the source's unsupported uniform relative-gap claim. In fact fractional parts of k log2 3 are dense by irrationality, so the relative gap at E=ceil(k log2 3) tends arbitrarily close to zero along a subsequence. A nonzero gap at each k is not a positive uniform separation.

The following exact integer loop computes the cap for every k<=100000, with no approximation to logarithms:
```python
p=1
B=0
owner=0
for k in range(1,100001):
    p*=3
    q=1<<p.bit_length()
    b=(k*q-1)//(3*(q-p))
    if b>B:
        B=b;owner=k
assert (B,owner)==(7216115715,79335)
```

**Physical descent compiler.** To rule out cycles meeting this height cap, it suffices to show every odd 3<=n<=B has some genuine iterate strictly below n. Use the ordinary shortcut T(n)=n/2 if even, (3n+1)/2 if odd. On a dyadic prefix residue r mod 2^d, T^d(n)=(A n+C)/2^d with A,C integers constant on the residue. Check the maximum of (A-2^d)n+C over the physical admissible finite arithmetic progression; if negative the entire residue prefix is certified. Else split into its two lifts, update the affine charts by the actual next parity, and recurse. At singleton classes use explicit actual iteration, failing loudly if the clock bound is exhausted. All nodes cover disjoint residue partitions and each pruned leaf proves true strict descent, not a probabilistic or mean-value estimate. Only positive odd n>=3 need checking (any positive even n immediately drops). Inducting on positive n then certifies convergence throughout the checked range, and a nontrivial cycle with least n in that range is impossible. A cycle with n=1 is the trivial one.

Exact replay completed, including an overflow guard:
```
7216115715 nodes 156943911 affineLeaves 9003201 singletons 69468755 singletonSteps 1191018983 maxd 33 maxstop 447 maxvalue 3562942561397226080
```
Here maxstop is maximum explicit singleton completion depth, not necessarily the stopping time of every number; the affine leaves finish at depth<=33. The computation uses dyadic prefix compression and exact __int128 arithmetic with guard before each singleton update, and all prefix coefficients are far below that width. Thus every positive nontrivial Collatz cycle would have **more than 100,000 odd steps**. This bound is a self-contained limited certificate, not a claim that it improves the strongest published bounds. More importantly it separates the finite exponent/height interface from arbitrary divergence. S596's statement that Terras/Korec prove density-one reaching 1 is too strong; the known almost-all descent statements do not imply convergence to 1. The analogous aperture-vs-residue split for the [LRC owner compiler](https://github.com/eliottcassidy2000/each-problem/commit/c3896f91d16e9fa85044adbd4b07e92215cb67ea) is an algorithmic correspondence, not a mathematical equivalence of the two conjectures.

```cpp
#include <bits/stdc++.h>
using namespace std; using I=__int128_t; using U=uint64_t;
U B; unsigned long long nodes=0,leaf=0,singles=0,steps=0;int maxd=0,maxstop=0;I maxvalue=0;
void rec(U r,int d,I c,I a){
 ++nodes;maxd=max(maxd,d);U M=1ULL<<d,lo=r;if(lo<3)lo+=M;if(lo>B)return;U hi=lo+((B-lo)/M)*M;
 I diff=a-I(M), worst=diff*(diff>=0?hi:lo)+c;
 if(worst<0){++leaf;return;}
 if(lo==hi){++singles;I v=(a*lo+c)/M;int t=d;while(v>=lo){if(t>=100000){cerr<<"undecided "<<lo<<" "<<t<<endl;exit(1);}assert(v>0 && v<(I(1)<<120));maxvalue=max(maxvalue,v);v=(v&1)?(3*v+1)/2:v/2;++t;++steps;}maxstop=max(maxstop,t);return;}
 for(int z=0;z<2;z++){
   U s=r+U(z)*M;I y=(a*s+c)/M;assert((a*s+c)%M==0);
   if(y&1)rec(s,d+1,3*c+M,3*a);else rec(s,d+1,c,a);
 }
}
int main(int argc,char**argv){B=stoull(argv[1]);rec(1,1,1,3);assert(maxvalue>=0&&maxvalue<I(1)<<64);cout<<B<<" nodes "<<nodes<<" affineLeaves "<<leaf<<" singletons "<<singles<<" singletonSteps "<<steps<<" maxd "<<maxd<<" maxstop "<<maxstop<<" maxvalue "<<(unsigned long long)maxvalue<<endl;}

```
