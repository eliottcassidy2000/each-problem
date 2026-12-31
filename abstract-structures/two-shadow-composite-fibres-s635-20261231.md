# S635 extension: trace–norm fibres have a sharp prime-power and CRT tariff

Source session: https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b (actual SESSION-LOG and HYP-2211 read). The source verifies that the sum/product pair identifies an unordered pair in a field, and correctly distinguishes the elementary e+π/eπ obstruction from a resolution of either irrationality question.

## Exact modular fibre

Let M>1 be odd, M=∏ p^e, and let s and t be residues modulo M. The unordered-pair fibre of (x+y,xy)=(s,t) has size (R+I)/2, where R=∏ R_{p^e}(Δ), Δ=s²−4t, and I=1 if Δ=0 mod M, 0 otherwise. Indeed the identity x=(s+δ)/2 identifies ordered pairs with δ²=Δ, and swapping x,y sends δ→−δ. Its only possible fixed point for odd M is δ=0.

Write v=min(e,v_p(Δ)). The exact local root count is:
- v=e: R_{p^e}=p^{floor(e/2)};
- v<e odd: 0;
- v=2h<e with nonsquare unit Δ/p^{2h} modulo p: 0;
- v=2h<e with square unit: 2p^h.
For the third and fourth cases write δ=p^h u, use the two simple Hensel roots modulo p^{e−2h}, then lift u freely by h further digits. This formula counts every fibre, not just the worst case.

Set T=∏ p^{floor(e/2)} and k=#{p:e odd}. Then the maximum unordered fibre is
  (T+1)/2 if k=0, and 2^{k−1}T otherwise.
For even e, the largest local root count occurs at Δ=0, since 2p^{e/2−1}<p^{e/2}; for odd e it occurs at v=e−1, with square unit, giving 2p^{(e−1)/2}. The choices are simultaneously realizable by CRT. If k>0 the maximum ordered root count has no fixed point, and the all-zero discriminant cannot beat it since its fibre is (T+1)/2≤2^{k−1}T. In particular, mod 33 one has two possible unordered pairs even for squarefree discriminant, while mod 9 one already has two from local nilpotent thickening.

## Exact precision barrier and remaining sign marks

For a fixed odd p and output precision e, having both shadows mod p^{2e−1} suffices to identify the unordered pair mod p^e. Indeed if δ²≡δ'² mod p^{2e−1}, then v_p(δ−δ')+v_p(δ+δ')≥2e−1, so one factor vanishes mod p^e. Inverting 2 reconstructs the pair up to swap. This is sharp for e≥2: the ordered pairs (0,0) and (p^{e−1},−p^{e−1}) have equal shadows at precision 2e−2 but different unordered reductions mod p^e. For e=1 one ordinary residue digit is necessary and sufficient.

Consequently the stronger precision modulus ∏p^{2e−1} eliminates all local ambiguity but does not correlate the local swaps. If r primes have two distinct local roots mod p^e, there are exactly 2^{r−1} global unordered pairs compatible with the local unordered pairs (one if r=0). Indeed any choices of their independent signs combine by CRT, and only the simultaneous reversal is identified. This ambiguity can persist at arbitrary larger precision by choosing signs independently in the full product of p-adic rings. Exactly r−1 bits suffice and are needed in the worst case: sort each local pair, pick one noncollapsed anchor, and give the relative orientation of each of the others. Equivalently a connected tree of pairwise sign measurements is sufficient, while a disconnected comparison graph leaves a component swap undetected.

## Replay and link to current questions

Enumerated every unordered residue pair at every odd modulus 3..151 (75 moduli); the maximum fibres all agree with the formula. Sample maxima at 3,9,27,33,81,99,121,143 are 1,2,3,2,5,3,6,2. The calculation uses exact residues and is independent of the proof:
```python
from collections import Counter
for M in range(3,152,2):
    c=Counter(((x+y)%M,x*y%M) for x in range(M) for y in range(x,M))
    n=M; k=0; T=1
    for p in range(3,M+1,2):
        if n%p: continue
        e=0
        while n%p==0: n//=p; e+=1
        k+=e%2; T*=p**(e//2)
    assert max(c.values()) == (2**(k-1)*T if k else (T+1)//2)
```

This identifies two separate information losses: local nilpotent precision and CRT sign correlation. It is connected to the archived named-endpoint LRC residue clocks and the current {3,11} Euler wheel (which reads local fibres but cannot infer a global prime); it is not a statement about π/e or unrestricted primality. Archive lenses: https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 (two-read interpolation); https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f (finite residue kernel); https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f (prime order).
