# Transfer 610 — S39: one-sided full-window drift doubles the optimized phase budget

Actual [S39 LRCLadderPack.lean](https://github.com/eliottcassidy2000/math/commit/0927f8fa07c336aa260dc1086f66ff361cdac74c) and [its imported module 6](https://github.com/eliottcassidy2000/math/blob/0927f8fa07c336aa260dc1086f66ff361cdac74c/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessCert.lean): SepChain carries δ' = μ/V and demands 1<V(δ−δ'); all levels have uniform inflation, including last. Source reports native_decide on rational premises and green builds. No new Lean replay claimed.

## Optimized directional certificate

Fix a slow-safe closed window I, offsets O at a positive reference V. Let B=union_{o in O} o I mod 1, keeping points and closed arcs; G is the largest complementary gap length. Suppose G≥2h>0. For all t∈I and drift 0≤d≤m, demand ||c+d−ot||≥h. This is equivalent to the entire phase interval [c,c+m] modulo 1 lying inside the h-eroded complement of B. Hence the largest allowed m is **G−2h**, attained by c equal to the chosen gap's left endpoint plus h. This is exact for an arbitrary drift and arbitrary t in the original window, independent of V. In contrast the largest symmetric slack in the source's inflated-norm predicate is only G/2−h (choose the midpoint). No assumption about independence of actual time and drift was needed: this is a deliberately robust condition.

For every level choose these optimal one-sided budgets m_l, last requiring merely G_d≥2h. The final drift from the actual ruler start t_l is +V_l(t−t_l), never negative. Thus the same proof as ladder_walk applies with directional band rather than Lipschitz loss. Transfer 608's exact suffix conditions are necessary and sufficient for the strict full-period, directionally robust schedule with variable fixed phases:
    Σ 1/V_j < D,
    V_l Σ_{j>l}1/V_j < G_l−2h for l<d.
Once true, choose δ_l=(1+ε)Σ_{j>l}1/V_j; select successive first ruler ticks. Any small positive rational ε satisfying the inequalities works. Necessary here means for this precise certificate protocol, not for actual LRC.

## The source example at much smaller reference speeds

I=[7/20,3/8], P={1,2}; offset sets (0,1,2), (0,1,3), (0,1,2,4,7). In 1/280 units the forbidden unions are
    B1={0} ∪ [98,105] ∪ [196,210],
    B2={0} ∪ [14,35] ∪ [98,105],
    B3={0} ∪ [98,105] ∪ [112,175] ∪ [196,210].
Hence G=(98,175,98)/280 and h=1/14. Optimized directional budgets m1=29/140, m2=27/56. Use c1=1/14, c2=25/56, c3=7/40. The optimum final reference speed among increasing positive integer triples for this fixed-window strict robust protocol is **729**, unique tuple (49,351,729); the actual 13 speeds are distinct. This replaces the source's illustrative 100000, not an optimality claim for all witnesses.

At c=728, b≤350 by the last strict suffix inequality. The best possible earlier suffix at this c is 1/350+1/728. Then a>48.148... and a<48.961..., impossible. Decreasing c cannot help. At c=729, b≤351; with b=350 the upper bound on a is still <49 while the lower bound >48, and with b=351 only a=49 works. Exact replay below verifies all pairs. The first-ruler ticks are 253/686,7305/19656,10847/29160. The last has min physical clearance 4224/29160=176/1215>1/14. Absence of source uniform band does not invalidate this different mathematical protocol.

For comparison, optimally choosing phases while retaining symmetric drift gives m1=29/280,m2=27/112. By the analogous two bounding inequalities the min final speed is 2241 (two tuples (45,539,2241),(45,540,2241)). The one-sided improvement therefore reduces the *already optimized* full-period robust compiler by more than a factor 3.

```js
for(const [m,n,last,budget1,budget2,want] of [
 [140n,56n,728,29n,27n,[]],[140n,56n,729,29n,27n,[[49,351]]],
 [280n,112n,2240,29n,27n,[]],[280n,112n,2241,29n,27n,[[45,539],[45,540]]]
]){
 const C=BigInt(last),out=[];
 for(let b=1;n*BigInt(b)<budget2*C;b++)for(let a=1;a<b;a++){
  const A=BigInt(a),B=BigInt(b);
  if(40n*(A*B+A*C+B*C)<A*B*C && m*A*(B+C)<budget1*B*C)out.push([a,b]);
 }
 if(JSON.stringify(out)!==JSON.stringify(want))throw Error("minimum");
}
const D=29160n,t=10847n;
for(const v of [1,2,49,48,47,351,350,348,729,728,727,725,722]){
 const r=BigInt(v)*t%D;if(14n*r<D||14n*(D-r)<D)throw Error("witness");
}
```
Four fixed c sweeps: 413,021 exact pair checks (61,075 + 61,425 + 144,991 + 145,530). No count of arbitrary LRC configurations.

Fresh links: [one-sided inverse drift](https://github.com/eliottcassidy2000/math/commit/331358d79ee540cbfc7f2d690f35b789878b123c), [asymmetric threshold certification](https://github.com/eliottcassidy2000/math/commit/69fd2276e3c3ace3a19bdf11f24846bd06646d90), [asymmetric two-offset hosts](https://github.com/eliottcassidy2000/math/commit/9933ef59e4bff7159869564eaffd6ef373212da5). [KPS's exact near-maximum collar](https://github.com/eliottcassidy2000/each-problem/commit/c658dd5c28afb656fc8d7884ecdcc0301b4ace31) also distinguishes the left and right legal rates; here the sole forward direction lets the whole gap pay for drift. Related [Parmenides' physical projection](https://github.com/eliottcassidy2000/each-problem/commit/a0487a05671a79d267d94d2e453ff90e5f0926b4) can improve the protocol still further by retaining time-phase dependence.
