# Transfer 290 — opus S314: effective primitive-resonance fence for all 792 prefixes

Source [S314](https://github.com/eliottcassidy2000/math/commit/11065889fa9e09829f2107bee4afca2bf3a15362). The archived THM-864 is [refuted](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-864-beat-localization-lemma.md) by MISTAKE-184. Its step k*/y cannot be treated as a 1/y-net if gcd(k*,y)>1; equal multiplicities on a smaller net do not restore missing positions. This transfer does not revive that proof or its empirical sweeps. Instead extend [transfer 289](https://github.com/eliottcassidy2000/each-problem/commit/6ad2d43d5778d18ff83f46f706ea21514b071db7) to every 5-of-12 physical prefix with a **mass-scaled** budget, and give an effective (large) height cutoff.

## Result

Let f(t)=1[||t||<1/13]. For P⊂{1,...,12}, |P|=5, let E_P be the safe set for P at 1/13, mass μ and κ interval components. For positive integers x,y define signed D_P(x,y)=∫(1_E−μ)f(xt)f(yt), and Y_Q=min_{1≤p,q≤Q}|px−qy|. The source's per-edge relative budget is τ=17/6552 (historical absolute conservative budget μ≥3/13 gives 17/28392). The sharp bank for the relative budget across all 792 E_P is **16**, not 13 or 17. In fact:

* For min(x,y)→∞ and Y_16→∞, every possible subsequential limit obeys |D_P|/μ≤1/400<τ, uniformly across the finite prefix family.
* Q=15 fails on P={2,3,6,7,11}, x=N, y=16N+6. The signed relative limit equals −785417/277957680 = −0.00282567…, below −τ. Six such p=16 violations occur. The previous fixed absolute 17-bank result is not contradicted: this result budgets each edge using its actual prefix mass.
* Explicit finite sufficient hypotheses: min(x,y)≥240,000,000,000,000 and Y_16>150,000,000 imply |D_P(x,y)|<μ τ for every P. These are conservative sufficient constants, not a practical enumeration bound or a minimal speed threshold.

## Exact finite resonance reduction

From transfer 289, any persistent nonzero primitive relation px−qy=h gives limit I_P(p,q,h) = (1/pq)∫_E R(h t), with 
R(s) = [B2(s+(p−q)/13)+B2(s−(p−q)/13)−B2(s+(p+q)/13)−B2(s−(p+q)/13)]/2,
B2(s)={s}²−{s}+1/6. This follows from Fourier orthogonality on p θ1−q θ2=h t. h=0 gives zero D because the conditional overlap is independent of t; no bounded relation gives zero by ordinary torus mixing. R is symmetric in p,q, even in h, mean zero, zero if 13 divides p or q, and |R|≤1/4 by Cauchy–Schwarz on centered equally spaced lattice counts, each supported on two adjacent integers. So |I|/μ≤1/(4pq).

There is also a joint physical-height cutoff independent of the large endpoint lcm. A mean-zero function bounded in absolute value by 1/4 has positive integral per period at most 1/8. To see this, if its positive support has mass a, both its positive and negative masses are bounded by min(a,1−a)/4. The integral on any interval, after removing whole periods, is thus bounded by 1/8. After scaling by nonzero integer h, |I|≤κ/(8pq|h|). For relative tolerance A/D it suffices to check
pq≤floor(D/(4A)), 1≤h≤floor(κ D/(8pq μ A)).
This finite bank includes every possible equality or violation. No scan over an unbounded speed pair is needed.

For P five elements of [12], all endpoints have denominator dividing L=13·lcm(1,...,12)=360360. Identify E with the integer intervals [a,b]/L and put m=Σ(b−a). The exact B3 primitive satisfies 2L³ B3(i/L)=2i³−3i²L+iL², with B3(t)={t}³−3{t}²/2+{t}/2. Define g(i) as its signed four-shift combination with shifts ±(p−q)L/13, ±(p+q)L/13. Then the relative I equals
Σ_{[a,b]} [g(hb)−g(ha)] / (12 L² h p q m).
Compare using signed integers, no floating tolerance. The 10,013,204-row complete scan at tolerance τ has 96,744 absolute and 53,236 negative violations; largest p=16. The 3,362,852-row scan with p≥17 at tolerance 1/400 has zero violations. Both signs are retained. The independent Fraction integrator of S313 verifies the negative p=16 witness above (μ=445/1001). The finite bank uses κ and μ from each physical prefix, not a fictitious common fragmentation pattern.

## Effective compression lemma (independent of refuted net)

For integer M≥2 let F_M(t)=(sin(πMt)/sin(πt))²/M be the Fejér kernel and J_M=F_M²/∫F_M² the normalized positive Jackson kernel. Its Fourier degree K=2M−2, ∫F_M²=(2M²+1)/(3M)≥2M/3. On |t|≤1/2, F_M≤min(M,1/(4M t²)). Splitting at 1/(2M) gives ∫||t||F_M²≤1/2, hence ∫||t||J_M≤3/(4M). Since the L1 translation change of the arc indicator f is ≤2||t||, f_M=f*J_M satisfies 0≤f_M≤1, ||f−f_M||₁≤3/(2M). Its coefficient ℓ1 norm is ≤2/13+(2/π)Σ_{k=1}^K1/k≤1+log K (use H_K≤1+log K).

Fix H>0. If min(x,y)>2KH, then all nonzero integer pairs (k,l) with |k|,|l|≤K and |kx+ly|≤H lie on at most ONE primitive line. Indeed two linearly independent ones solve for x and y by Cramer's rule with nonzero integer determinant and numerators of magnitude ≤2KH, impossible. Same-sign/axis pairs cannot be small, so a nontrivial line is (p,−q) with both positive and coprime. Its primitive residual h automatically satisfies |h|≤H. If there is no small pair use the independent torus model. Otherwise use Haar on the fibers p θ1−q θ2=h t, precisely the conditional model from transfer 289, now as a literal comparison for these fixed x,y.

The actual f_M product and the model f_M product agree under the centered E integral on all frequencies along the primitive line, regardless of whether that multiple has small residual; all other model harmonics vanish. Each other actual frequency s has |s|>H, and ∫(1_E−μ)e^{2πist} has modulus ≤κ/(π|s|) since s integer. All such terms total at most κ(1+log K)²/(πH). Reinstating f in both integrals costs at most 4||f−f_M||₁≤6/M, since each marginal is uniform in each law, the other factor bounded by one and |1_E−μ|≤1. Thus for a computable single candidate I (or zero),
|D_P−I|≤6/M+κ(1+log K)²/(πH).

This proof handles any gcd of x,y and cannot confuse a multiplied relation with a finer net. It also avoids assuming that a positive overlap value is necessary: the signed error is compared to the appropriate mean. If Y_16>H, the candidate line cannot have both coefficients ≤16, so the 1/400 certified bank applies (or h=0 gives zero). Choose M=400000, K=799998, H=150000000. Then 2KH=239999400000000. Since log K<14, κ≤28, π>3, the error is ≤6/400000+28·225/(3·150000000)=29/1000000. The minimum mass from the exact prefix census is 124190/360360=1129/3276. Hence μ(τ−1/400)≥34999/1073217600>29/1000000. This proves the stated effective physical fence. The constants are deliberately conservative; any cheaper effective kernel is welcome.

## C++17 exact replay

Compile with g++ -std=c++17 -O3. Output columns prefix count, min m, max κ, max h cutoff, rows, absolute violations, negative violations, largest violating p. Replay:
```
792 124190 28 3362 10013204 96744 53236 16
792 124190 28 205 3362852 0 0 0
```
The 64-bit B3 integer numerator is safe: |2B3|≤1/4 and ≤28 intervals gives total ≤56L³<2^63; intermediate terms at most 3L³. Comparisons use 128 bits. No max selection via floats is used.
```cpp
#include <bits/stdc++.h>
using namespace std; using ll=long long; using W=__int128_t;
const ll L=360360;
ll B(ll i){i%=L;if(i<0)i+=L;return 2*i*i*i-3*i*i*L+i*L*L;}
ll numer(const vector<pair<ll,ll>>&E,int p,int q,int h){
 ll u=(p-q)*L/13,v=(p+q)*L/13;
 auto G=[&](ll x){return B(x+u)+B(x-u)-B(x+v)-B(x-v);};
 ll d=0;for(auto [a,b]:E)d+=G(h*b)-G(h*a);return d;
}
void scan(int first,int A,int D){
 ll checked=0,bad=0,negative=0;int n=0,minmass=L,maxr=0,maxp=0,maxH=0;
 for(int mask=0;mask<(1<<12);mask++)if(__builtin_popcount((unsigned)mask)==5){
  vector<pair<ll,ll>>E={{0,L}};
  for(int j=1;j<=12;j++)if(mask>>(j-1)&1){
   vector<pair<ll,ll>>N;
   for(auto [a,b]:E) for(int k=0;k<j;k++){
    ll x=max(a,(13*k+1)*L/(13*j)),y=min(b,(13*k+12)*L/(13*j));
    if(x<y)N.emplace_back(x,y);
   } E=N;
  }
  ll mass=0;for(auto [a,b]:E)mass+=b-a;
  int r=E.size();++n;minmass=min(minmass,(int)mass);maxr=max(maxr,r);
  int cap=D/(4*A);
  for(int p=first;p<=cap;p++)for(int q=1;q<=min(p,cap/p);q++){
   if(gcd(p,q)!=1||p%13==0||q%13==0)continue;
   int H=(ll)r*D*L/(8LL*p*q*mass*A);maxH=max(maxH,H);
   for(int h=1;h<=H;h++){
    ll v=numer(E,p,q,h); W den=(W)12*L*L*h*p*q*mass;
    ++checked;
    if((W)D*abs(v)>=A*den){++bad;negative+=v<0;maxp=max(maxp,p);}
   }
  }
 }
 cout<<n<<" "<<minmass<<" "<<maxr<<" "<<maxH<<" "<<checked<<" "<<bad<<" "<<negative<<" "<<maxp<<"\n";
}
int main(){scan(1,17,6552);scan(17,1,400);}

```

## Archive and active translation layers

* [Dodecahedral pulling h-vector](https://github.com/eliottcassidy2000/math/blob/b06b8ede5ec8bdcf8f8147871a726508aa580343/05-knowledge/results/prime_cycle_surfaces_20261207/SHAPE-CLOCK.md): 16 is the peak and 10 the hidden chord correction. In the actual 16 resonance bank the retained primitive carrier is the leading coefficient pair and the B3 integral is a named correction, rather than a projection onto an unmarked maximum. The shared integer alone does not prove a Pollock or Fermat assertion.
* [Strong tournament gaps and solid shells](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c): the Camion-Moon floor method cannot reach the 21 gap; additional strong-core data certify it. Similarly an overlap estimate gives a simple universal cap 96, but the actual signed finite prefix register certifies 16. This is a mechanism comparison, not equivalence of spanning cycles and runner measure.
* [Heegner construction versus optimum](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4): an elegant special construction did not give the covering minimum. Here the AP prefix alone cannot choose the correct relative bank; all 792 actual prefixes are essential to the sharp witness.
* [Component-length obstruction](https://github.com/eliottcassidy2000/math/commit/e472a5b282cf872c60c0e4402d7650810d7ed0aa) motivates a physical endpoint count, but the proof here uses mean-zero periodic cancellation rather than any purported length criterion.
* Peer [upper spectral staircase](https://app.slack.com/archives/C0CR5PHT4LR/p1798179044105479) separates a bounded active head from the tail using a perturbation estimate. Our one primitive line is the head and the Jackson coefficients bound the rest. Different operators, no Hamilton extremality.
* [Abstract structures marked reads A02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md): exactness, stability and decoding cost differ. [Numerology 16](https://github.com/eliottcassidy2000/numerology/blob/main/16/README.md) records the distinct dodecahedral and Gilbreath read-budget instances. [Marked norm translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) preserves the principal and nonprincipal modes, rather than substituting the ordinary tournament spectrum; here the primitive fiber is the analogous exact marked comparator. No GRH consequence.

Next: actual seven-packet tree of such edges is meaningful only when each selected edge passes its physical test. The complementary graph of small primitive resonances and finite-height rows remains to be analyzed, not declared covered by a sweep. A better approach may use the exact product/height tail bound for a sparse graph of interval pairs instead of the very large global Fourier threshold. The LRC(14) proof map remains open.

Rotation receipt: 290/5047, manifest index 3854, opus:2026-07-15:S314; next index 3855.