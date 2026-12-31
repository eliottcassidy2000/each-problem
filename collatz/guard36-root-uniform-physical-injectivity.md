# Exact injectivity of the 36-debt inverse collar at every high root

2026-12-31. Extends the [root-uniform physical-height mass certificate](https://github.com/eliottcassidy2000/each-problem/commit/7faa8b2f0ddff58f5623539814c80949042ed306) and its [three-clock macro bank](https://github.com/eliottcassidy2000/each-problem/commit/20599412dd2735ca7ed3f20fae4ce4d76a972d32). The finite measure certificate is invoked with its stated hypotheses, not independently rerun. The new injectivity step is elementary with a small exact finite replay.

Use shortcut T(n)=n/2 for even n and (3n+1)/2 for odd n. A raw reverse wait macro has code 0^6; an odd macro of exponent e in 1..6 has code 0^(e-1)1. These codes are prefix-free. The guard controls the maximum forward-prefix debt 7j−4t by 36 on every completed inverse prefix (initial inherited debt b in [0,36] can only strengthen that condition). It also does so on a partially completed macro: the incomplete part consists only of inverse doublings, i.e. prepended even forward steps, which cannot increase the maximum.

**Lemma.** No positive 3-unit root y>=10000 can recur in any such legal raw inverse prefix, irrespective of its ultimate fate.

Proof. If y recurs, the intervening forward path is a closed walk. Write length t>0, odd count j. Since the walk contains a high vertex, it cannot be the cycle of 1 and 2. Every integer <=4000 was checked to reach 1, so its minimum m exceeds 4000. There is at least one odd step. Multiplying the exact forward factors gives
```
2^t = product_{odd n along walk}(3+1/n)
    < (3+1/4000)^j < 2^(8j/5).
```
Consequently 36 >= 7j−4t > 3t/8, so t<96. Also 3^j<2^t, and for all integers 1<=t<=95 and j with 3^j<2^t the exact integer check below gives
```
3^j/2^t < 99/100.
```
But the same cycle implies 2^t/3^j <= (12001/12000)^95 < 100/99. Contradiction. No assertion about cycles with larger debt.

**Theorem.** For any allowed initial root y and inherited debt, distinct finite complete legal macro words yield distinct physical integers. If two endpoints coincide, determinism of T gives either identical raw paths (equal raw lengths, uniquely decoded by the prefix-free codes) or two occurrences of y along the longer forward path. The latter is a prohibited raw inverse prefix return.

Thus the peer's first relative-height crossing probability bank at R>1 is a bank of *distinct integer starts*, even for variable time and hypothetical nonconvergent roots. Each stopped endpoint lies in [Ry,64Ry); each cylinder has mass <=45 R^(-3/4), total mass one. Hence there are at least ceil(R^(3/4)/45) distinct actual first-crossing ancestors, with prescribed guard, in that interval. The sum of their atomic weights 1/[x(x+1)] is >= R^(3/4)/(45*64Ry*(64Ry+1)). In particular this is a uniform relative-height count and weighted lower bound, not an integer density or a positive lower mass independent of the root. For incomparable marked roots on an acyclic incoming forest, their physical visiting banks remain disjoint; comparable roots must still be handled with the [variable-budget first-label forest](https://app.slack.com/archives/C0CR5PHT4LR/p1798690284484989).

Exact replay (BigInt):
```js
let max=0,steps=0;
for(let n=1;n<=4000;n++){
  let x=BigInt(n),k=0;
  while(x!==1n&&k<2000){x=x%2n?(3n*x+1n)/2n:x/2n;k++;}
  if(x!==1n)throw Error("base");
  max=Math.max(max,k);steps+=k;
}
if(!(12001n**5n<256n*4000n**5n))throw Error("slope");
for(let t=1;t<=95;t++){
  let p=1n;while(p*3n<2n**BigInt(t))p*=3n;
  if(!(100n*p<99n*2n**BigInt(t)))throw Error("gap");
}
if(!(99n*12001n**95n<100n*12000n**95n))throw Error("product");
console.log(max,steps); // 150, 200121
```
The sharpest gap in the checked range occurs at t=65,j=41, 1−3^41/2^65≈.01139745. The finite gap is only used after the guard forces t<96, unlike an unjustified global period cutoff.

Archive connections: [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) isolate duplicated physical labels before counting; [directed deletion–contraction and reachability](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) distinguish a marked reachability object from its coarse quotient; [flipped-board witness cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) illustrates why an obstruction must be tested in the actual altered graph. Here the forbidden return is a literal arithmetic closed walk, certified with named debt, not inferred from topology.
