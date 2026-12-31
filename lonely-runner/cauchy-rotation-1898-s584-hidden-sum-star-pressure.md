# Transfer 1898 — S584 shared virtual-sum pressure: exact many-fold star

Actual [S584 source log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57113-L57120) identifies a+b=c+d as two hidden folds through a virtual sum. Here the pressure of the virtual node is computed exactly in a marked Haar model, including an exponential many-fold concentration effect.

Let S,X_1,…,X_r be independent uniform circle phases. Physical pairs are (X_i,S−X_i) (mod 1), so all r pair sums equal the SAME virtual S. Fix 0<h≤1/4 and let d=||S||. Conditionally on S, the two coordinates of one pair are both safe with probability

f(S)=1−4h+(2h−d)_+.

Indeed their forbidden sets are two arcs of length 2h centered at 0 and S, overlap (2h−d)_+ since 2h≤1/2. The r pairs are independent only CONDITIONALLY on the shared S. Put A=1−4h, B=1−2h. Physical all-safe probability is

P_r=∫ f(S)^r dS = A^(r+1) + 2/(r+1)(B^(r+1)−A^(r+1)).

If the virtual sum is itself inserted as an actual speed/phase to be safe, one must remove the exact mass where ||S||<h:

D_r = 2/(r+1)(B^(r+1)−(1−3h)^(r+1)).

Thus augmented all-safe probability is P_r−D_r. Independent virtual-node multiplication by 1−2h is wrong: conditionally on all physical pairs safe, virtual danger probability D_r/P_r>2h strictly, since the likelihood f(S)^r decreases with folded distance and is strictly higher near zero. At fixed h>0 as r→∞,

Pr(virtual safe | all physical safe) ∼ ((1−3h)/(1−2h))^(r+1),

because A/(1−3h)<1. This is literal exponential pressure toward a hidden sum of zero, even though each visible two-coordinate phase has the correct marginal. For r=2 it gives the four-term physical safe bonus of the previous transfer and the exact additional penalty of making the hidden fifth coordinate visible: 4→5 is a change of conditional event, not a new unrelated scalar energy.

**Finite grid exact version.** On Z/N let integer safety mean folded distance≥k≥1, and d0=2k−1 with 2d0≤N. The number of safe x such that s−x is also safe is

F_N(s)=N−2d0+(d0−min(s,N−s))_+.

The danger set is a centered interval of d0 consecutive residues; its overlap with its translate is the stated triangular count. Exact ordered all-safe tuple counts for independent S and r splits are Σ_s F_N(s)^r, and inserting S deletes the terms s of folded distance<k. No independence approximation is made. Checked each fiber for 9,651 (N,k,s) triples:
```js
let checks=0;for(let N=4;N<=48;N++)for(let k=1;2*(2*k-1)<=N;k++)for(let s=0;s<N;s++){
 let count=0;for(let x=0;x<N;x++){let y=(s-x+N)%N;if(Math.min(x,N-x)>=k&&Math.min(y,N-y)>=k)count++}
 let d=2*k-1,f=N-2*d+Math.max(0,d-Math.min(s,N-s));
 if(count!==f)throw Error([N,k,s,count,f]);checks++
}
console.log(checks)
```

Archive lenses: [multiway saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713) keeps the common hidden register rather than pairing independently; [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) motivates the conditional endpoint overlap; [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md) separates incidence from realized phase. The [previous exact relation parity law](https://github.com/eliottcassidy2000/each-problem/commit/927cc8d26a3a9e31c06cfdce505e0232aa57f854) computes the physical four-phase bonus; this result shows why transmitting a virtual fifth phase is costly. Physical integer speed rows need their actual distribution or discrepancy bound; no universal LRC result follows.
