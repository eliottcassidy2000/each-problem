# Transfer 2390 — infinite physical counterexample to odd factorial-L1 dominance

Source: https://github.com/eliottcassidy2000/math/commit/10b19bc80bf9870e9096dc2b663fa70cd4726d92 (Codex S69, HYP-2719/2720). The archive's aggregate odd L1 edge is a numerical trend, not a signed cone. In fact even the unsigned domination fails on an infinite physical family.

**Theorem.** Take E_M={0,M,M+1,M+2,M+3,M+6,M+7,M+8,M+9}. Compare its physical miss-depth histogram to that of two independently translated four-blocks with common slow x. Let W_j=E_product binom(T,j)-E_actual binom(T,j). For every integer M>=92616,
sum_{j even}|W_j| > sum_{j odd}|W_j|.
This does not refute a sum over a particular ensemble of rows, or the LRC cap itself.

Proof. In the shared carrier surface, set y={Mx}, forms y+i x for i=0,1,2,3,6,7,8,9. Exact histograms for the independent model P and the shared model A, respectively:
P=(1511/9261,958/3087,841/3087,1508/9261,673/9261,166/9261,2/3087).
A=(8383/61740,606/1715,435/1372,566/5145,193/3430,26/1029,1/441).
Thus W=(0,467/10290,4243/37044,584/46305,-153/3430,-158/9261,-5/3087), odd L1=331/4410, even L1=29777/185220, gap=3175/37044>0. For fixed y the slow x label events have at most 7(0+1+2+3+6+7+8+9)=252 cyclic walls. Conditional x grid gives TV<=126/M. Each binomial observer has range [0,binom(6,j)], so altering the shared surface to the actual line changes the even-minus-odd L1 gap by at most 63*126/M=7938/M. The displayed integer threshold gives strict positivity.

Replay for P: use the mask-weight quadratic strip integration of Transfer 2389 (commit 4491d812f17ac98e801b96a129ffb876c086e95b), changing the scalar coverage accumulator to seven bins indexed by 7-popcount(a|b|1). Exact A uses one shared shift, so each cell weight is affine in x and midpoint quadrature is exact. For completeness:
```python
from math import lcm,comb
from fractions import Fraction as F
es=(0,1,2,3,6,7,8,9); L=7*lcm(*range(1,10)); D=2*L
cuts=sorted({j*(L//(7*e)) for e in range(1,10) for j in range(7*e+1)})
A=[0]*7
for l,r in zip(cuts,cuts[1:]):
    x=l+r # x/D
    ys=sorted({0,D}|{(j*D//7-i*x)%D for i in es for j in range(7)})
    for a,b in zip(ys,ys[1:]):
        hit={0}|{7*((a+b+2*i*x)%(2*D))//(2*D) for i in es}
        A[7-len(hit)]+=(r-l)*(b-a)
P=list(map(F,['1511/9261','958/3087','841/3087','1508/9261','673/9261','166/9261','2/3087']))
W=[sum((p-F(a,L*D))*comb(t,j) for t,(p,a) in enumerate(zip(P,A)) if t>=j) for j in range(7)]
gap=sum(abs(w)*(-1)**j for j,w in enumerate(W))
assert gap==F(3175,37044)
assert F(7938,92616)<gap
```
This is a low-relation detuned branch, exactly where the archive expected a separate ledger. It shows the need for that ledger even in unsigned factorial norms.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2 — opus-2026-07-03-S52: the 13-comb lever = the Eisenstein resonance (14 = primitive 6th root mod 183=Phi_6(14); 14*13=-1); deep well lonely ONLY at 14/183 (census q<=45 fails at 1/15
- https://github.com/eliottcassidy2000/math/commit/05f32fa259865b9991b98380059ff933ca1ba8ea — kind-pasteur-2026-03-23-S20db: PROVED c3+score_var identity, n=7 hypotheses tested, bimodal degree pattern, new color labelings proposed
- https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a — mac-mini-2026-07-20-S154: THM-1780 -- atom-covering closes via PAIRS (multi-charge atoms redundant; V(<pair forms>)=one-sided on 5 patterns incl {+2,+3,-5} where pairs a^5c^2,b^5c^
The Eisenstein resonance, score variance, and pair-relation atom lens all distinguish literal relations from signs after aggregation.