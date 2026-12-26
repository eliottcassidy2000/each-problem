# Transfer 1422 — the exact entropy tariff has a convergent constant
Archive: https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f

For fixed chronological peeling of uniform labeled tournaments, the layer of k bits is independent of every other layer. Its weight W_k~Bin(k,1/2). Given this sidecar, the pattern is uniform among C(k,W_k) choices. Therefore H(pattern|weight)=k−h_k, where h_k=H₂(W_k), and H(weight)=h_k must be paid if not externally supplied. This fixes both the off-by-one and the unpriced sidecar in the archived sequences. The complete conditional-only cost is B_n=C(n,2)−Σ_{k=1}^{n−1} h_k; with weights paid it is exactly C(n,2) in ideal binary information units.

## Sharper asymptotic
Use natural logs temporarily. Put u=W_k/k−1/2. The centered moments are E u²=1/(4k), E u⁴=3/(16k²)−1/(8k³), E u⁶=15/(64k³)+O(k⁻⁴). Away from the exponentially small event |u|>1/4, Stirling with uniform remainder gives
H_e(W_k) = k E[log 2−h(1/2+u)] + (1/2) E log(2π k(1/4−u²))
 + (1/(12k)) E[(1/(1/2+u))+(1/(1/2−u))−1] + O(k⁻³),
where expectations of singular terms are restricted to |u|≤1/4, with the discarded entropy exponentially small. Taylor expansion:
- first term = 1/2+1/(4k)+1/(3k²)+O(k⁻³), using coefficients 2,4/3,32/15 of u²,u⁴,u⁶;
- second = (1/2)log(π k/2)−1/(2k)−3/(4k²)+O(k⁻³);
- third = 1/(4k)+1/(3k²)+O(k⁻³).
The remainder estimate follows from E u⁸=O(k⁻⁴) and lower moment bounds. The 1/k terms exactly cancel. Thus
h_k=(1/2)log₂(π e k/2)−1/(12 k² ln 2)+O(k⁻³).

Define c=Σ_{k≥1}[h_k−(1/2)log₂(π e k/2)], absolutely convergent. Summing through L=n−1 gives
Σ h_k = (1/2)log₂(L!)+(L/2)log₂(π e/2)+c+1/(12 L ln 2)+O(L⁻²).
Numerical partial sum to L=999, subtracting the displayed leading tail, gives c≈−0.178739 (approximation, not interval-certified). In particular the conditional-only nominal compression ratio is
C(n,2)/B_n = 1 + [log₂ n+log₂(π/2)]/n+O(log² n/n²).
The apparent 2:1 savings are a small-size effect, and even those disappear upon paying the sidecar for uniform inputs.

Replay table (k,h_k, cumulative entropy, partial c, tail-corrected c, cumulative conditional residual):
```
[[1,1,1,-0.04709558518064094,-0.1673201719213879,0],[2,1.5,2.5,-0.09419117036128188,-0.15430346373165538,0.5],[3,1.811278124459133,4.3112781244591325,-0.12248988144336814,-0.1625647436902838,1.6887218755408675],[4,2.0306390622295662,6.341917186688699,-0.13894640439444284,-0.16900255107962958,3.6580828133113013],[5,2.198192411043098,8.540109597731796,-0.14881362597566716,-0.17285854332381656,6.459890402268204],[9,2.6299275041433234,18.494236395258806,-0.16419038128175623,-0.17754866869739477,26.505763604741194],[19,3.1706832575911137,48.10032734668845,-0.172216684753143,-0.17854429458160337,141.89967265331154],[99,4.361761372581019,362.5455133838827,-0.17751809914316197,-0.17873248890822002,4587.454486616118],[999,6.029265898369518,5305.585981175835,-0.17861837967178995,-0.17873872460346238,494194.4140188242]]
```
Starting at the mode, generate proportional binomial probabilities by w_{i+1}/w_i=(k−i)/(i+1), normalize, sum −p log₂ p. For extreme floating underflow skip p=0. The proof gives asymptotics independently of this numerical replay.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706 — opus-2026-04-05-S24d: THM-BIBD proved, QR sum distribution, seven-level hierarchy
- https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038 — codex-2026-06-01-S515: formalize product-sum ternary uniqueness
- https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836 — opus-2026-03-23-S272: session close — wiggly lines, 100% redundancy, isotropy confirmed
The seven-level BIBD hierarchy suggests keeping exact layer multiplicities; product-sum ternary uniqueness separates physical representation from aggregate totals; isotropy/redundancy warns that recharting alone creates no new entropy. This is an exact information tariff, not a tournament count formula or proof of Gilbreath.
