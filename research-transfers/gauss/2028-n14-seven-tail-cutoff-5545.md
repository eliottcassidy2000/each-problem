# Transfer 2028 — literal fast/slow pair cells cut the N14 first-exterior cap to 5545

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57148 (S582). Replace the toy left-middle-right automata by an actual pair-state computation: near resonance, far phase, or large winding. The previous Fourier cutoff and the peer cell method https://github.com/eliottcassidy2000/each-problem/commit/bbca35f04b3971df60fb6584c20e0dee08066aee are inputs; Euler's independent Fourier improvement is complementary. Here use the whole overlap constraint from transfer 2027 rather than a single pair.

## Cell lemma

For u≤v, Dirichlet gives coprime positive a,b, 1≤b≤18, a≥b, and d=bv−au with |d|≤u/18. Divide time into cells of length b/u, with an arbitrary common shift. On each whole cell freeze the slow phase at the cell midpoint t0: (ut, (a/b)ut+(d/b)t0) traverses the primitive fiber once. The second coordinate differs from the actual vt by at most |d|/(2u). Comparing to the moving fiber at t inside the cell costs another |d|/(2u). Consequently the actual bad-pair mass on each whole cell is at least the integrated conditional pair mass with x-width δ and y-width δ−|d|/u. This follows twice by inclusion of the narrowed interval under a shift of magnitude ≤|d|/(2u). Conditional y-marginals remain Haar.

Choose the common shift so that the total length of unfilled end fragments of G's six components is at most 6b/u: average the shift uniformly over a cell, each endpoint loses half a cell on average (short components lose no more). Conditional pair mass is at most the narrowed y-width p' in those fragments. Let p=1/7, L=8/35, Q=18, p'=p−2/Q=2/63, and threshold S=25/42 as in transfer 2027. The same cell proof works for any smaller actual phase error, so use p' or actual |d|/u as convenient.

### Three exact cases

1. Large winding a≥7: conditional mass ≥ floor(a/7) p'/a everywhere. Hence lower bound L p' floor(a/7)/a−6b p'/u. For fixed b≤18, the smallest floor(a/7)/a over a≥max(7,b) is k/(7k+6) with k=max(1,ceil((b−6)/7)). The exact maximum of (6b p'+S)/(L p' k/(7k+6)) is 88725/16=5545.3125 at b=18.
2. Small winding a≤6, |d|≥29: using whole slow-phase periods in each G component, ∫ narrowed fiber mass ≥ p p' Σ max(L_i−1/29,0) = p p'·83/1160. End fragments cost ≤36p'/u. The exact resulting threshold (36p'+S)/(p p'·83/1160)=444570/83≈5356.265.
3. Small winding and |d|<29: use full resonance integral c(a,b,d) (transfer 2025's trapezoid). Narrowing only y loses ≤2|d|L/u by the uniform marginal; fragments cost ≤6b p/u. Across the 348 rational comparisons 1≤b≤a≤6 gcd1, 0≤|d|<29, the maximum of (2|d|L+6bp+S)/c(a,b,d) is exactly 123340/23≈5362.609 at (a,b,|d|)=(1,1,6). The same exact trapezoid replay extended from 24 to 29 phases establishes this; see code below.

If all seven speeds have minimum m≥5546, apply the preceding pair lower bounds with every nonnegative error constant divided by m instead of u, since u≥m. All three thresholds guarantee each pair overlap >S/m. The whole-pair budget then contradicts covering. Therefore any nonstrict N14 board containing actual 1,...,6 has smallest exterior **≤5545**, down from the peer's 78,000 and the earlier 2·10^14. Not yet a feasible proof of the full seven-tail classification.

Exact threshold replay: use integral(a,b,d) and G from transfer 2025, with Fraction.
```python
p=F(1,7); p2=F(2,63); L=F(8,35); S=F(25,42)
bank=[((2*d*L+6*b*p+S)/integral(a,b,d),a,b,d)
      for a in range(1,7) for b in range(1,a+1) if gcd(a,b)==1 for d in range(29)]
assert len(bank)==348 and max(bank)==(F(123340,23),1,1,6)
large=[]
for b in range(1,19):
    k=max(1,(b-6+6)//7)
    large.append(((6*b*p2+S)/(L*p2*F(k,7*k+6)),b))
assert max(large)==(F(88725,16),18)
Ld=sum(max(F(0),y-x-F(1,29)) for x,y in G)
assert Ld==F(83,1160) and (36*p2+S)/(p*p2*Ld)==F(444570,83)
```
Exact BigInt rational result: {"rows":348,"best":{"a":1,"b":1,"d":6,"v":["23","29400"],"K":["123340","23"]},"large":{"b":18,"K":["88725","16"]},"distant":["444570","83"],"Ld":["83","1160"]}. Next step: use the residue-state/pair-budget branch pruning to shrink later choices; the prior six-tail proof handles the first exterior 7 independently.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/95b1a3179bae46b70c74eace8d4b54dfa7ed68e7 — klein-2026-07-08-S181: brick (B) REDUCED to [resonance sign] + [E[W]>=0.1313] via D3>=PZ>=1/(1+Var/E[W]^2); R2<=614 drops E[W] req 0.1415->0.1313 (~12x margin); 614 = R2(AP_10)+44 = 2x square-pyramidal number; far<=E[W]^2 confirmed for spread; THM-662 addendum + reflection + HYP-5377
- https://github.com/eliottcassidy2000/math/commit/af6a2c1c1ca0b9a44d4a6798bd02b5162c2ee7d8 — mac-mini-2026-07-03-S24: close-out - THM-609 (step 1) + LRCDilation.lean green (gcd=1, HYP-4043 gap fix) + covering-min connection + e2e dispatch validation + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155 — klein-2026-07-07-S176: tent-event reach past k=10 (HYP-5287) -- framework reaches k=11 (ceiling 0.445>=bar), k=12/13 need G_P-conditioning; additive-energy CROSS-WIRING to Motzkin slab REFUTED (2-adic discriminant); energy orders k=13 tail (corr -0.445); THM-656 addendum + reflection + proof-map + log
