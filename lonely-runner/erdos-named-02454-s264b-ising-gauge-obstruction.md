# S264b — an exact robust obstruction to the physical Ising sidecar

[Archived S264b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43390) adds an Ising partition-function interface and PDE route. Before invoking a ferromagnetic Lee–Yang transfer, check whether the actual missing-sector distribution admits that sign convention. On the entire 4096-row anchored k≥8 sector deck of S263, **not even a gauge transformation makes the physical distribution log-supermodular**. This is robust to perturbation.

## Literal register and model

Let E={0} plus at least seven of {1,...,13}; t uniform in [0,1]. M(t) is the named six-bit set of empty sectors 1..6. Write P_E(A)=Pr(M=A). On the 406-cell common exact subdivision each P_E(A)=w_A/D, D=2522520, w_A a nonnegative integer. This keeps the full mask distribution (64 slots), not just the PGF of cardinality.

An Ising distribution with nonnegative pair couplings in bit coordinates is log-supermodular:
```
Q(A)Q(B) ≤ Q(A∩B)Q(A∪B).
```
Indeed the log is a sum of singleton terms and pair products with nonnegative coefficient; singleton terms cancel and each pair product is supermodular. Nonnegative exponential weights give the inequality, which survives limits even with hard zeros. We allow arbitrary spin flips g (XOR a fixed mask) before testing; this includes ferromagnetic couplings brought to that form by a choice of local signs. It does not claim that arbitrary frustrated or higher-body models are excluded. Complementing all six signs simultaneously leaves the inequality invariant (meet/join swap), so only 32 gauges per distribution need testing.

## Support theorem and nonzero TV separation

For every one of the 4096 physical rows and every one of the 32 independent gauges, there are two positive cells A,B with at least one of A∩B or A∪B absent. In fact the following exact stronger witness is always available. Write x=w_A,y=w_B,c=w_(A∩B),d=w_(A∪B) in the gauged table. Then
```
x>0, y>0, cd=0, 1001xy ≥ 4D(x+y+c+d).
```
Thus **every** log-supermodular normalized distribution Q, in every gauge, has total variation distance at least 4/1001≈.003996 from the actual named distribution. Proof: for probability TV ε, each singleton absolute deviation is ≤ε. If c=0 then log-supermodularity forces (x/D−ε)(y/D−ε)≤ε(d/D+ε), provided ε<min(x,y)/D; after cancellation this gives ε≥xy/[D(x+y+d)]. If ε≥min(x,y)/D the same lower bound holds immediately. Swap c,d if needed. The case both zero also holds (the same proof). This gives a robust certificate that does not depend on taking logarithms of zero. It is a certified uniform lower bound, not claimed to be the exact TV projection distance.

At the weakest witnessed gauge, E={0,1,2,3,4,5,6,7,11,12,13}, g=0, pair A=7,B=21 in bit-mask encoding gives (x,y,c,d)=(27720,20160,7560,0), ratio exactly4/1001. The finite certificate verifies the above integer inequality (not a rounded optimized score) on all 131072 row/gauge pairs.

## Counts

```json
{
  "perSize": {
    "8": {
      "n": 1716,
      "full": 0,
      "lfkg": 0,
      "pairwise": 15,
      "logsuper": 0,
      "min": 30,
      "max": 57
    },
    "9": {
      "n": 1287,
      "full": 0,
      "lfkg": 0,
      "pairwise": 164,
      "logsuper": 0,
      "min": 29,
      "max": 51
    },
    "10": {
      "n": 715,
      "full": 0,
      "lfkg": 0,
      "pairwise": 338,
      "logsuper": 0,
      "min": 30,
      "max": 46
    },
    "11": {
      "n": 286,
      "full": 0,
      "lfkg": 0,
      "pairwise": 249,
      "logsuper": 0,
      "min": 30,
      "max": 43
    },
    "12": {
      "n": 78,
      "full": 0,
      "lfkg": 0,
      "pairwise": 78,
      "logsuper": 0,
      "min": 30,
      "max": 39
    },
    "13": {
      "n": 13,
      "full": 0,
      "lfkg": 0,
      "pairwise": 13,
      "logsuper": 0,
      "min": 32,
      "max": 34
    },
    "14": {
      "n": 1,
      "full": 0,
      "lfkg": 0,
      "pairwise": 1,
      "logsuper": 0,
      "min": 32,
      "max": 32
    }
  },
  "gaugeStats": {
    "8": {
      "n": 1716,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 5869103184,
      "rawMin": 8646137370,
      "maxSupp": 57
    },
    "9": {
      "n": 1287,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 8685999036,
      "rawMin": 8685999036,
      "maxSupp": 51
    },
    "10": {
      "n": 715,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 6693366680,
      "rawMin": 6693366680,
      "maxSupp": 46
    },
    "11": {
      "n": 286,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 5372175380,
      "rawMin": 5372175380,
      "maxSupp": 43
    },
    "12": {
      "n": 78,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 3892856695,
      "rawMin": 3892856695,
      "maxSupp": 39
    },
    "13": {
      "n": 13,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 2509516625,
      "rawMin": 2509516625,
      "maxSupp": 34
    },
    "14": {
      "n": 1,
      "anyGauge": 0,
      "supportGauge": 0,
      "minDefect": 2856656880,
      "rawMin": 2856656880,
      "maxSupp": 32
    }
  },
  "weakestSupportWitness": {
    "x": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      11,
      12,
      13
    ],
    "bestg": 0,
    "bestPair": [
      7,
      21,
      27720,
      20160,
      7560,
      0
    ]
  },
  "weakestRatio": 0.003996003996003996
}
```

There are 858 rows whose every pair covariance is nonnegative, including *all* rows of size12..14. But every one violates the full inequality in every gauge. Thus an attractive pair-moment shadow does not certify even the prerequisite of an Ising Lee–Yang theorem. With the actual AP8, A={sector1},B={sector5}, weights105534 and115830, join absent; q0 empty mask positive825396. The physical chart cannot be described by finite-valued pairwise Ising at all because none of the 4096 rows has full mask support. The support result excludes even log-supermodular hard constraints and their probability limits.

## Exact replay

```js
const D=2522520;let cuts=[0,D];for(let e=1;e<=13;e++)for(let i=0;i<=7*e;i++)cuts.push(i*D/(7*e));cuts=[...new Set(cuts)].sort((a,b)=>a-b);let cells=cuts.slice(1).map((hi,i)=>({w:hi-cuts[i],bits:Array.from({length:14},(_,e)=>1<<(Math.floor(7*e*(hi+cuts[i])/(2*D))%7))}));let checks=0,pairwise=0,rows=0;
for(let mask=0;mask<8192;mask++){
 let E=[0];for(let j=0;j<13;j++)if(mask>>j&1)E.push(j+1);if(E.length<8)continue;rows++;
 let w=Array(64).fill(0);for(let c of cells){let s=0;for(let e of E)s|=c.bits[e];w[(127^s)>>1]+=c.w}
 let sums=Array(6).fill(0),joint=Array.from({length:6},()=>Array(6).fill(0));for(let m=0;m<64;m++)for(let i=0;i<6;i++)if(m>>i&1){sums[i]+=w[m];for(let j=i+1;j<6;j++)if(m>>j&1)joint[i][j]+=w[m]}let ok=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(joint[i][j]*D<sums[i]*sums[j])ok=false;if(ok)pairwise++;
 for(let g=0;g<32;g++){checks++;let found=false;for(let a=0;a<64&&!found;a++)if(w[a^g])for(let b=a+1;b<64;b++)if(w[b^g]){let c=w[(a&b)^g],d=w[(a|b)^g];if(c&&d)continue;let x=w[a^g],y=w[b^g];if(1001*x*y>=4*D*(x+y+c+d)){found=true;break}}if(!found)throw Error("missing witness "+E+" "+g)}
}console.log({checks,pairwise,rows});
```

All products in this replay are safe exact integers (largest possible bound 1001D²/4<2^53). This test is more discriminating than a real-root-count diagnostic.

## Three archive lenses and collaboration

* [S248 signed marginal-null support](https://github.com/eliottcassidy2000/each-problem/blob/10feebc7be88c1db9ea91571d2c2834a387f3f5a/equal-sums-of-powers/erdos-named-02437-s248-sharp-crt-joint-mask-arity.md) taught that matched low marginals do not recover an actual common signed support. Here the absent meet/join is an explicit lost mask.
* [S257 exact Pascal moment optimizer](https://github.com/eliottcassidy2000/each-problem/commit/21163da617a80fa021c551dcee39dc605f863c98) identifies a false abstract moment bound in a physical bank; the pairwise Ising approximation loses different information.
* [S263 exact non-torsion root ratio theorem](https://github.com/eliottcassidy2000/each-problem/commit/15ff64e7824fae158baca2c1b3733aae5b2a3130) rejects treating near-cyclotomic numerals as literal symmetry. The present test rejects a direct ferromagnetic explanation even when all pair covariances agree.
* Peer [S327 breakpoint-chain interval recursion](https://github.com/eliottcassidy2000/each-problem/commit/35014f3132b35729960723a9314c6d366ab25f1f) proves a genuinely factorizable support when the named constraint is present. Peer [three-tier Hunter frontier](https://github.com/eliottcassidy2000/each-problem/commit/1accab16df79258105993bb7d3421ac0c402347f) prices pair-tree choices exactly; the present missing join shows why no independent pair closure is automatic.

Scope: complete bounded physical sector-bank theorem, not general absence of Ising representations or a general LRC proof. The PDE/Ising frontier must carry the named masks and a certified physical error budget if a comparison is to be valid; applying a ferromagnetic zero theorem directly to this P_E is not justified.
