# Signed Collatz: exact 1/8 wedge, affine closure and Fermat-clock obstruction

The goal is to compare the ordinary positive Collatz map and its negative counterpart without treating finite residue clocks as proofs of global convergence or exact cycle completeness. The negative-integer 3x+1 problem is conjugate by sign change to the positive 3x-1 problem. Use the accelerated odd map

    T_e(x)=(3x+e)/2^k, k=v2(3x+e), e in {+1,-1}.

## Exact dyadic wedge

For odd x in residues 1,3,5,7 mod8, the e=+1 valuation classes are k=2,1,>=3,1 respectively; for e=-1 they are k=1,>=3,1,2. The two maps therefore have different literal contracting 1/8 cells. At k>=2 they contract the positive magnitude, with sole equality at x=1 for e=+1, k=2. The k=1 cells require higher itinerary information.

Fix a word of positive valuations k_1,...,k_r, K=sum k_i, K_j=sum through j. Its affine map is

    x_r=(3^r x+e A)/2^K,
    A=sum_{j=0}^{r-1} 3^(r-1-j) 2^K_j, K_0=0.

The set of odd 2-adic starts realizing this word is exactly one residue modulo 2^(K+1). To prove it, choose any final odd 2-adic y and apply the r inverses (2^k y-e)/3 in reverse order; each inverse is odd with its exact specified valuation. The affine inverse has slope 2^K/3^r, so taking all odd y gives one full cylinder of depth K+1. Conversely every realizing start comes from such a final y.

On the physical positive integers in the cylinder the exact descent condition is

    (2^K-3^r)x > e A.

Thus for e=+1 a contracting multiplier is necessary and the positive threshold A/(2^K-3^r) remains. For e=-1, a contracting multiplier implies descent everywhere, whereas an expanding multiplier gives descent only below A/(3^r-2^K). A finite 1/8 wedge proof needs the actual lifted residue AND this named affine threshold; neither valuation density nor an unlabelled multiplication-table orbit suffices. This is the finite word compiler, not termination for all words.

## Odd modular gate and explicit false Fermat closure

A cycle requires (2^K-3^r)x=e A. For an odd modulus q the number of solutions to the closure congruence is exactly gcd(2^K-3^r,q) if that gcd divides A and zero otherwise. When the multiplier difference is a unit, there is a unique modular center, even if the corresponding rational number is not integral. Fermat prime clocks can retain the literal phase of 2 (its order modulo a prime F_m=2^(2^m)+1 is 2^(m+1)), but checking such closure at all Fermat-prime powers is insufficient to certify an INTEGER cycle.

The valuation word (1,1,2) for e=-1 has K=4, A=19, 3³-2⁴=11 and actual 2-adic rational cycle

    19/11 -> 23/11 -> 29/11 -> 19/11.

The valuations are exactly 1,1,2 since 46,58,76 have those valuations and 11 is odd. All three rational positions are well-defined modulo every Fermat prime power, in fact every modulus coprime to 22 (and in Z_2). Closure passes every such modular clock. The marked denominator 11 is the exact missing integrality gate. This is a counterexample only to the sufficiency of Fermat-prime closure checks, not to Collatz. It distinguishes three-pronged symbolic/rational periodicity from integer orbit periodicity. To certify a fixed word as an integer cycle one must check divisibility by the FULL integer 3^r-2^K (plus positivity and the actual word), not just a chosen finite family of moduli.

## Exact finite negative-cycle census

Known positive accelerated 3x-1 cycles are (1), (5,7), and (17,25,37,55,41,61,91). Their odd clocks have (r,K)=(1,1),(2,3),(7,11), respectively. The founders 5 and 17 are Fermat primes, while the cycle count itself has no established Fermat-prime theorem.

For every positive e=-1 cycle K<r log_2 3. Enumerate every composition of every K in [r,floor(log_2(3^r))] into r positive valuations. Build A by recurrence A'=3A+2^Kprefix. Test exact divisibility of A by 3^r-2^K; test positive odd starting value and the literal word at every step; reduce restored cycles to their primitive period and rotate to minimum. Independent C++ __int128 replay through r=18 yielded exactly the three cycles above, and no others in this finite odd-count range. At r=18 alone all 13,123,110 candidate words were tested. The counts of accepted (not necessarily primitive) words at r=1..18 are

    1,3,1,3,1,3,8,3,1,3,1,3,1,10,1,3,1,3.

These are exactly the periodic repeats and cyclic rotations of the three known primitive words. The finite replay does not bound r of an arbitrary cycle or prove that precisely three exist globally.

Archive lenses: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), and the [regular ternary weighted Banach substitute](https://github.com/eliottcassidy2000/each-problem/commit/c7b3831a110b58b32fe7830b4db7be01f2cb51de). The gain of a modular or weighted clock is real only when its physical integrality and descent thresholds are retained.

## Exact replay source

```cpp
#include <bits/stdc++.h>
using namespace std;using I=__int128_t;using U=uint64_t;
int main(){I p3=1;set<vector<U>> cyc;for(int r=1;r<=18;r++){p3*=3;int L=0;while((I(1)<<(L+1))<p3)L++;long long cnt=0,hit=0;vector<int> ks; auto dfs=[&](auto&& self,int d,int K,I A)->void{if(d==r){cnt++;I den=p3-(I(1)<<K);if(A%den)return;I x=A/den;if(x<=0||x%2==0)return;I z=x;vector<U> a;for(auto k:ks){a.push_back((U)z);I vv=3*z-1;if(vv%(I(1)<<k))return;z=vv>>k;if(z%2==0)return;}if(z!=x)return;hit++;int period=r;for(int l=1;l<r;l++)if(r%l==0){bool ok=1;for(int j=0;j<r;j++)if(a[j]!=a[j%l])ok=0;if(ok){period=l;break;}}a.resize(period);rotate(a.begin(),min_element(a.begin(),a.end()),a.end());cyc.insert(a);return;}for(int k=1;k<=L-K-(r-d-1);k++){ks.push_back(k);self(self,d+1,K+k,3*A+(I(1)<<K));ks.pop_back();}};dfs(dfs,0,0,0);cout<<r<<" "<<L<<" "<<cnt<<" "<<hit<<"\n";}for(auto c:cyc){cout<<"cycle";for(auto n:c)cout<<" "<<n;cout<<"\n";}}
```
