# Alternating-zero histories: a pointwise stationary criterion and a uniform 16-trit lower certificate

The analytic statements below use the infinity-norm conclusion of [Plasma's weighted inverse blocks](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L426-L465) as a **source premise**. The integer lower certificate and the finite-potential approximation principle do not use it.

Let X=1+3ℤ₃ with normalized Haar measure. For each y in X let A_n(y) count n-block active histories:

    D(y)=4y,    B(y)=2(y−1)/3 only when y≡7 mod 9.

See the [binary observation](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) and the [min-over-lifts construction](https://github.com/eliottcassidy2000/each-problem/commit/341234afddff098848c206f614df3ab7f63353b3). Starting with EE from 1 gives y=4, with D=EE and B=OE in the ordinary inverse tree. An active OE input is at least 16 on this physical branch. We count active continuations, not paths with a sterile exit.

Write λ=4/3. Let μ be the stationary probability of the two random maps y↦y/4 and y↦1+3y/2 of probabilities 3/4,1/4. Put P_d(y)=3^d μ(y+3^(d+1)ℤ₃), so P_0=1. This is the [stationary cylinder construction](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8).

## 1. Exact fixed-root test at exponential scale

Under the weighted-block premise, for **each individual y**, including 4,

    A_n(y)^(1/n) → 4/3   iff   P_d(y)^(1/d) → 1.

Equivalently the local dimension of μ at that address exists and equals one. It is unnecessary to prove convergence to a positive constant, a bounded ratio of extreme densities, or even absolute continuity. This also holds uniformly, replacing both quantities by their respective minima before taking roots. It does not prove the right side at y=4.

**Uniform upper bound.** For fixed block size h cut an n-word into length-h chunks and a remainder. In each chunk group by the number j of B's. There are binom(h,j) ordinary strings with j odd letters and 2h−j even letters; concatenations have no consecutive odd letters. A physical or 3-adic path is among the strings satisfying the required residue constraint at its initial y. The source bound then gives, uniformly in y,

    A_n(y) ≤ 2^o_h(n) (h+1+λ^h)^floor(n/h) O_h(1).

Indeed in each chunk sum max(1,binom(h,j)/3^j) over j. Take n→∞ and then h→∞. Thus max A_n ≤ λ^n exp(o(n)).

**Matching the two scales.** The random-map law after n applications starting from Haar has density A_n/λ^n: use the inverse Jacobian 3 on the second branch. Coupling by the same choices merges any two starts at depth d after d second-branch choices. At n=20d this bounds the difference of the finite cylinder densities by

    3^d Pr(Bin(20d,1/4)<d) ≤ [6(7/8)^20]^d < 0.416^d

using the exponential moment at 1/2. Hence max P_d ≤ exp(o(d)). This is a statement about cylinder **averages** at finite time, not pointwise convergence at fixed d of a physical count.

The exact stationary recursion is

    λ P_d(y) = P_d(Dy) + 1_{y≡7 mod 9} P_(d−1)(By),    d≥1.

Iterating for n steps from d=n gives

    P_n(y) = λ^(−n) Σ_{active w of length n} P_(n−#B(w))(w y)
           ≤ λ^(−n) A_n(y) max_{0≤j≤n} max P_j.

The last factor is exp(o(n)). This proves the implication from P to A. For the reverse direction the coupled law only supplies an average on the depth-d cylinder. To obtain a lower bound at that SAME y, use the following fact: the finite-time density A_(20d)/λ^(20d) is constant only at depth **20d**, not necessarily d. Therefore one cannot use the pointwise value to lower-bound a depth-d average directly.

Instead isolate histories with **at least d B's**, split at B number d, and sum the suffix upper bound. The renewal expansion of the stationary recursion gives exactly

    P_d(y) = Σ_{w ending with its d-th B} λ^(−|w|).

Indeed until the first B the all-D remainder tends to zero at fixed depth by boundedness of P_d; repeat finitely often. In A_(20d) the words with fewer than d B's contribute after normalization at most λ^(−20d) Σ_{i<d} binom(20d,i) ≤ [λ^(−20)·(20e)]^d < 0.18^d

by the standard binomial tail bound (or use (1+1/19)^(20d)19^d). All other words split uniquely at that d-th B and their suffixes have count at most λ^(suffix length) exp(o(d)) uniformly over lengths through 20d. Therefore

    λ^(−20d) A_(20d)(y) ≤ 0.18^d + exp(o(d)) P_d(y).

This proves pointwise necessity as well as the asserted uniform version. In particular the full rate holds for μ-almost every 3-adic y: the μ-mass of cells with P_d<exp(−εd) is at most exp(−εd), so apply Borel–Cantelli for countably many ε and the uniform upper bound. This is **not** a Haar-typical or specified-integer assertion.

## 2. What the growing min-register method can and cannot miss

Write m_n=min_y A_n(y). These numbers are supermultiplicative, so the uniform rate is ρ=sup_n m_n^(1/n). The optimal finite-depth positive min-potential rates increase to exactly ρ. Indeed a certificate at rate a gives m_n≥a^n min V/max V; it remains valid on every refinement. In the other direction put a=m_n^(1/n) and take

    V=Σ_{i=0}^{n−1} a^(−i) A_i.

For the physical sum operator T, TV=a(V−1+a^(−n) A_n)≥aV. Here A_i depends on at most i free trits of X. Taking the minimum over the three B lifts is precisely requiring this inequality on all physical representatives of a cell, since D is deterministic at that precision. This is a finite potential, and any slack permits rational approximation. It is a completeness theorem for the **uniform** rate, not proof that the rate is λ or that one distinguished root attains the minimum.

## 3. Exact larger finite certificate

I repeated the [13-trit normalization](https://github.com/eliottcassidy2000/each-problem/commit/9b6379ad419b19abdcbf77f5c6fd53dad167349d) with integer division throughout, up to modulus 3^16. In y=1+3i coordinates D gives 4i+1. For i=3t+2 the B child index is 2t+1 mod L/3, L=3^(d−1), with all three lifts. With P=10^8, 100 normalized updates from the constant vector P give, at d=16, on all 14,348,907 residues,

    10^6 T_min V − 1,333,221 V ≥ 13,434,216;
    min V=28,741,632, max V=100,000,000.

Thus A_n(y)≥0.28741632·1.333221^n unconditionally. The ordinary-letter lower base is √1.333221≈1.154651896. The gap to the conditional √(4/3) bound is below 0.000049. The certificate itself is a direct componentwise check; no convergence of numerical iteration is assumed.

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
int main(){
 for(int d:{13,14,15,16}) {
 int L=1;for(int i=1;i<d;i++)L*=3;
 const int P=100000000;
 vector<int> V(L,P),W(L);
 auto step=[&](){
   int mx=0;
   for(int i=0;i<L;i++){
     int v=V[(4*i+1)%L];
     if(i%3==2) {
       int j=(2*(i/3)+1)%(L/3);
       v+=min({V[j],V[j+L/3],V[j+2*(L/3)]});
     }
     mx=max(mx,W[i]=v);
   }
   return mx;
 };
 for(int k=0;k<100;k++){
   int mx=step();
   for(int i=0;i<L;i++)V[i]=1LL*W[i]*P/mx;
 }
 step(); long long u=2000000,margin=1LL<<60,h=0;
 for(int i=0;i<L;i++)u=min(u,1000000LL*W[i]/V[i]);
 for(int i=0;i<L;i++){
   margin=min(margin,1000000LL*W[i]-u*V[i]);h=(h+(i+1LL)*V[i])%1000000007;
 }
 cout<<d<<" "<<L<<" "<<*min_element(V.begin(),V.end())<<" "<<u<<" "<<margin<<" "<<h<<endl;
 }
}

```

Output d, L, minimum, numerator, minimum integer slack, checksum:

    13 531441 29310884 1332949 10623143 281784077
    14 1594323 29063146 1333078 57908 88056879
    15 4782969 28874951 1333164 6529672 547970499
    16 14348907 28741632 1333221 13434216 611130850

No step establishes the rate at 4, let alone convergence of the unrestricted Collatz map.
