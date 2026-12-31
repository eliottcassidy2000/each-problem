# Alternating-zero renewal: pointwise dimension above 0.999999990

See [founder collision law](https://github.com/eliottcassidy2000/each-problem/commit/8d6de79d339d4a281f0f46c49e530f979efc52aa) and [monotone relative detail](https://github.com/eliottcassidy2000/each-problem/commit/f5ccc6af0e8ea747b1dc0d7fbaa34a978bd79d6a). This is the stationary law on X=1+3 Z₃, not a theorem on the frequency of actual positive-integer ancestors. We give the pointwise argument, an exact conditional word rate, and a deeper directed-rounding certificate.

Let G_j(x)=4^(−j)(1+3x/2) for j≥0, with p_j=(1/4)(3/4)^j. Read independent choices ω=(j₁,j₂,…) from outside in. Write Z=π(ω)=G_{j₁}(π(Sω)), S the left shift. In u=(x−1)/3 every map scales distances by 1/3. Let μ be the law of Z, C_n(Z) its first n trits, and Δ_n the entropy of C_n minus that of C_{n−1} in nats.

**Pointwise theorem.** With H the entropy of one wait, a.s. and in L¹,

    −log μ(C_n(Z))/n → I(j₁;Z) = lim Δ_n,
    −log Pr(j₁,…,j_n | Z)/n → H − I(j₁;Z),

where probabilities are evaluated at the actual realized word. In particular the law is exact dimensional with dimension I(j₁;Z)/log 3. The formula allows overlap and does not assume that Z decodes the waiting times.

**Proof.** Write q_m(j)=Pr(j₁=j | C_m(Z)), q_∞(j)=Pr(j₁=j|Z). The posterior converges a.s. by bounded martingale convergence for each label. The countable alphabet needs one integrable bound: for each j stop at the first m with q_m(j)<p_j exp(−t). On each disjoint stopping event the probability of that event together with j₁=j is at most p_j exp(−t) times the event probability. Thus

    Pr(sup_m log(p_{j₁}/q_m(j₁)) > t) ≤ exp(−t)   (t>0).

The negative part is bounded by −log p_{j₁}, integrable. Therefore g_m=log(q_m(j₁)/p_{j₁}) converges almost surely and in L¹ with integrable supremum of absolute values, also covering the limiting g.

The similarity gives exactly
    g_m = −log μ(C_m(Z)) + log μ(C_{m−1}(π(Sω))),
by Bayes, since conditional on the first letter the observed cylinder pulls back to that suffix cylinder. Hence E g_m=Δ_m. Telescoping expresses the n-trit information as Σ_{i<n} g_{n−i}(S^iω). Replace g_{n−i} by g: for n−i≥k the averaged error is bounded in limsup by E sup_{m≥k}|g_m−g| by the ergodic theorem. Each of the last k terms divided by n tends to zero by the integrable envelope and Borel–Cantelli. Now let k tend to infinity. The same limit holds in L¹ by Cesàro convergence of the L¹ errors and the L¹ ergodic theorem (or truncate g). Finally a specified first letter and exact Z recover the exact suffix point. The conditional word probability therefore factors as the product of the successive actual q_∞, by conditional independence of the tail from the given initial letters before observing its point. Birkhoff applied to −log q_∞ proves the second assertion. Only information about hidden words, not a bound on their support size, is claimed.

## Numerical bound with integer verification

Use relative density f_n=3^n μ(C_n), K_m=∫(f_{m+1}−f_m)²/f_m relative to normalized Haar. The renewal maps take f_m to f_{m+1}; the likelihood ratio at the output is a conditional average of the input ratio under its denominator law. Thus K_m is nonincreasing by Jensen. The same argument bounds f_{m+1}/f_m in [27/37,48/37] from the first trit (waiting residue mod 3). Taylor expansion of r log r−r+1 at 1 gives ≤(5/9)(r−1)² there: for r=1−z with 0≤z≤10/37 use 1/2+z/6+z²/(12(1−z))<5/9 for the quotient; above one use 1/2. Thus

    log 3 − Δ_{m+1} ≤ (5/9) K_m.

I get 19240411 ≤ 10^15 K_16 ≤ 19240418. Since log 3 > 1.09 (first three terms of twice the atanh series at 1/2), the pointwise dimension is >0.999999990. This does not conclude dimension one or absolute continuity.

The replay below uses the stationary recurrence obtained by separating the first no-wait term: f_n(x)=(3/4)(f_n(4x)+[x=7 mod 9] f_{n−1}(2(x−1)/3)). Iterate backwards around the single cycle of 4 mod 3^(n+1) on X (v₃(4^(3^i)−1)=i+1 by cubing). Scale by Q=2^48. Every stored value is a lower bound by flooring. The initial deficit <100Q since (48/37)^17<100, and after 256 updates its surviving contribution is <1. Floor errors cost ≤4 in total. The preceding depth error e enters at most every third step with first factor 3/4, costing ≤48e/37. Thus E in the code bounds every new deficit. The two endpoint intervals give the largest and smallest possible absolute difference and the smallest and largest possible denominators. Round each squared quotient outwards. The final level is streamed over 129140163 cells. Products up to (100Q)² fit signed 128 bits; the running sum is also safe from g>Q/1000 and at most 3^17 terms. The final scaled ratios use S<den and 10^15 den<2^127.

```cpp
#include <algorithm>
#include <cassert>
#include <iostream>
#include <vector>
using namespace std;
using I=long long;
using W=__int128_t;
int main(){
 const I Q=1LL<<48; vector<I> prev(1,Q); I e=0,N=1;
 for(int n=1;n<=17;n++){
  N*=3; I M=3*N, inv=(M%4==1?(3*M+1)/4:(M+1)/4);
  I E=(48*e+36)/37+5, x=1,v=0; W S=0,L=0;
  vector<I> out(n<17 ? N : 0);
  for(int j=0;j<256;j++)x=4*x%M;
  for(I j=-256;j<N;j++){
   if(j==0)assert(x==1);
   I extra=x%9==7?prev[(2*(x-1)/3%N-1)/3]:0;
   v=3*(v+extra)/4;
   if(j>=0){
    I a=(x-1)/3,g=prev[a%(N/3)];
    if(n<17)out[a]=v;
    I top=max(v+E-g,g+e-v),bot=max({0LL,g-v-E,v-g-e});
    assert(g>Q/1000 && v<100*Q && top<100*Q);
    S+=(W(top)*top+g-1)/g; L+=W(bot)*bot/(g+e);
   }
   x=x*inv%M;
  }
  W den=W(Q)*N, R=1000000000000000LL;
  assert(S<den);
  cout<<n-1<<" "<<I(L*R/den)<<" "<<I((S*R+den-1)/den)<<" "<<E<<endl;
  e=E;prev.swap(out);
 }
}
```

Last lines (m, lower, upper, new error):
```
13 243418165 243418172 674
14 104384241 104384248 880
15 44808709 44808716 1147
16 19240411 19240418 1493
```
