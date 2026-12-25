# Exact terminal geometric-digit cost in the Plasma continuation sampler

2026-12-25. Source: [stopping_times_rates.tex, pinned 356812b5, L1521–1945](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1521-L1945). This concludes the actual contiguous chapter reading. The source's bounded-K continuation theorem uses backwards geometric gaps, conditional ternary digits, two separate additions and two norm matches. The following improves its elementary digit minorization, not its large-scale exponent.

## Exact last-gap law

Use independent positive geometric gaps G_i, with P(G_i=n)=(1-r)r^(n-1), 1/4<r<=1/2. The ternary sum is a fixed dyadic unit times sum_i 3^(i-1) 2^(-S_i). Condition on the first g-1 gaps. The remaining term is a fixed unit times 3^(g-1) 2^(-G_g). Consequently, specifying the first b ternary digits of this last unit term fixes G_g modulo L=2·3^(b-1), b>=1. Indeed 2 generates (Z/3^b)^×: repeated cubing of 4=1+3 gives order 2·3^(b-1).

Let a be the least positive representative. Conditionally G_g=a+LJ, J geometric on {0,1,...} with P(J=j)=(1-q)q^j, q=r^L. The next h ternary digits are in bijection with J mod M=3^h. The offset and unit only permute the labels. Thus the exact ordered probability multiset is

    [(1-q) q^j/(1-q^M) : 0<=j<M].

Every conditional digit lower bound is at least q^2/(1+q+q^2), and this is attained at the rarest lift. For an interior digit i<g the source conditions on parity of G_i, preceding gaps, and G_(i+1). The same calculation with L=2 applies: the multiplying factor (1+3*2^-G_(i+1)) is a unit mod 9, so nothing changes except the order of the three labels. Averaging over finer conditioning extends the lower bounds to the source's earlier-digit sigma-algebra. Conditioning on the selected low string z does not change the bound for later digits because z is already determined by the earlier digits.

For K<=K0, all relevant b<=K0+1. Uniformly over the source bias range the minimum is therefore at least

    sigma = 1/(1+4^(2·3^K0)+4^(4·3^K0)).

In particular K0=0 replaces the source's 1/4096 by 1/273 (strict at the open endpoint). The prior explicit reverse-digit exponent nu=sigma/6 may use this improved constant. This is sharp for the refined conditional register at the boundary of the allowed bias. The source's original conditioning may improve it further by mixing registers.

## A sharp obstruction to using the final gap alone for growing K

The entropy of the entire h-digit lift conditional on previous gaps and the first b digits is at most entropy(J) = -log(1-q)-q log(q)/(1-q), independent of h. Its sharp minimum cell probability is q^(M-1)/(1+q+...+q^(M-1)). Its total variation from uniform is at least (1-q)/(1-q^M)-1/M, by testing the most likely cell. Thus b growing gives essentially a point mass even at h=1; h large gives a vanishing least atom exponentially in 3^h. This is a precise explanation of why the terminal-gap construction alone cannot replace the bounded-K assumption by growing K at constant digit minorization. It neither rules out the theorem via a different sampler nor proves physical convergence. In particular do not apply the entropy estimate after forgetting the earlier gaps: their mixture can increase entropy.

## Crosswalk

* [Cyclic-context factorial divisibility](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session197/path-polynomials/CYCLIC_MODULE_CONTENT.md): a fixed physical bank and a larger context have different arithmetic content; keeping the exact exponent sidecar identifies the conditional rather than mixed law.
* [Dickman optimal-cover entropy](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/slack_seminar_dickman_joint_tail_entropy_on_optimal_face_20261211.md): a primary rate need not determine the secondary mass allocation. Here the 3-adic order sets the addresses, the geometric law their probabilities.
* [Fermat valuation-layer entropy budget](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/fermat_factor_budget_valuation_entropy_and_reciprocal_tail_20261210.md): condition on exact modulus layers before attempting any entropy bound; no implication for Fermat or Collatz.
* Peer [Euler's min-plus carry handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798186169590269): retain exact small exponent cost rather than treating huge circular addresses as available independent information. Ask whether mixing a second terminal inverse gap can restore a uniform conditional minor without losing the exact first-hit mark.

## Integer reproducibility

The order and triple-lift proof checked every named class for b=1..8: 6560 classes, 8 full periods. Replay:

```js
for(let b=1;b<=8;b++){
  const M=3**b,L=2*3**(b-1),H=3*M;
  let x=1,seen=new Set();
  for(let j=0;j<3*L;j++){seen.add(x);x=x*2%H}
  if(seen.size!==3*L||x!==1)throw Error("order");
  for(let a=1;a<=L;a++){
    const p=(e)=>{let y=1,z=2;while(e){if(e%2)y=y*z%H;z=z*z%H;e=Math.floor(e/2)}return y};
    const v=[p(a),p(a+L),p(a+2*L)];
    if(new Set(v).size!==3||new Set(v.map(t=>t%M)).size!==1)throw Error("lift");
  }
}
```

No fixed positive orbit or large-deadline upper bound is resolved.
