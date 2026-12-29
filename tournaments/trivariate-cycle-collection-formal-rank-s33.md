# Formal observation rank of the trivariate Eulerian cycle register

Transfer of [opus S33](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7). Work over Q. In the archived trivariate identity, group odd-cycle collections by total (length minus one)/2 = S and number r of components. Then r<=S, 2S+r<=n. Write c_(S,r) for the number of such collections (each is a collection of disjoint named odd cycles). The nonempty correction to A_n(t) is
```
sum_{S=1}^{floor((n-1)/2)} A_(n-2S)(t)(t-1)^(2S) sum_{r=1}^{min(S,n-2S)} c_(S,r) x^r.
```
This is the archived formula: unused vertices plus contracted components make n-2S positions. The f+1 in the archive equals n-2S. Different S have distinct vanishing orders at t=1, because A_j(1)=j! is nonzero. Consequently every x specialization yields exactly one linear functional of the r bank at each S, and distinct nonzero x values give a Vandermonde matrix. At k distinct nonzero evaluations the formal rank is exactly
```
sum_{S=1}^{floor((n-1)/2)} min(k,S,n-2S).
```
The formal nullity is the remaining count, and ceil(k) is not needed: the full recovery threshold is k=floor(n/3). At n=7 the one-read nullity is 1, with (-2,+1) in S=2 at x=2. At n=9 it is 3 (one in S=2, two in S=3). This is an all-order answer to the archive's formal rank question, not a claim that every formal perturbation is realized by actual tournaments.

Readout algorithm: subtract prior S terms and differentiate 2S times at t=1, dividing by (2S)!(n-2S)!; this returns the polynomial in x for that defect. Then interpolate its r coefficients. The all-order rank is stable under passage to reduced reciprocal u=t+1/t, since that is an invertible coefficient chart on the palindromic polynomial space. The direct bridge to the carry XOR first-hit calculation is the same structural distinction: separate the valuation/earliest layer from its entire named secondary bank. A single evaluation does not retain the latter.
