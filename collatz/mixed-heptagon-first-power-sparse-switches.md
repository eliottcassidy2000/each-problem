# Mixed heptagon first-power contraction with sparse type switches, not sparse minority

2026-12-30. Combine the [balanced four-odd heptagon bank](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) and [all 64 at-most-three-odd words](https://github.com/eliottcassidy2000/each-problem/commit/c263c1a14fcac79a08a3da7f7cb659275a3dacee). This is different from the [sparse defective-block theorem](https://github.com/eliottcassidy2000/each-problem/commit/baf671a90661723ca40014724bec106f35664754): both types can occupy positive density, including 50/50, provided there are few switches.

Partition a physical inverse history into m successive seven-shortcut blocks. Each block is type B (exactly four odd letters) or L (at most three). Restrict the entire type word to at most m/180 switches. There is no bound on the relative number of L and B blocks. The total affine gain of all legal histories meeting this condition is at most 4(999/1000)^m, uniformly at every root. Consequently the actual shifted reciprocal-height sum over this restricted forest is finite for every y>12.

Proof. The B operator bound ||B^j||<=2(24/25)^j is the cited five-heptagon norm and remainder. For L the preceding proof gives ||L^(2j)||<= (13630/16384)^j, ||L^(2j+1)||<=(166/128)(13630/16384)^j. Therefore ||L^j||<=2(24/25)^j too. A fixed mixed type pattern having r switches has r+1 nonempty constant runs, so its norm is at most 2^(r+1)(24/25)^m. There are exactly 2 binom(m-1,r) patterns with r switches (choose initial type and switch positions). Sum over r<=m/180:
    total <=4(24/25)^m sum_(r<=m/180) binom(m-1,r)2^r
          <=4 [(24/25)(1+2/400) 400^(1/180)]^m
          <4(.999)^m.
Second inequality inserts z=1/400 and uses z^(-m/180) and the binomial generating function. All bounds require no independence. The exact integer certificates are
```js
if(!(13630n*25n**2n < 16384n*24n**2n))throw Error("L even");
if(!(166n*25n <= 2n*128n*24n))throw Error("L odd");
if(!(400n*(24n*201n*1000n)**180n<(25n*200n*999n)**180n))
 throw Error("switch tilt");
```
For both types the affine inequality y-12 <= G_w(x-12) holds at each block and each inverse step strictly raises physical height on roots y>12. Therefore summing the geometric total prices the actual shifted reciprocals by <=4000/(y-12). This does not imply complete coverage of the actual 7/4 first-return forest. In particular arbitrarily alternating low-odd and balanced blocks, and blocks with >4 odds, are not covered. It does show why a density-only defect barrier is not sufficient: a mixed tree with long monochromatic runs can pay many low-odd defects at nearly no entropy charge.

Peer bridge: the earlier sparse-defect theorem permits arbitrary overfull blocks at low density; the current result permits a high density of lower-odd blocks with controlled switching. The two are complementary, and can be mixed with a further defect tariff but neither forces the actual semantic births into the paid sector. Archive lenses are [ordered grammar](https://github.com/eliottcassidy2000/math/commit/0366b53630c12800d92b4ecbd7e70c3172f00d3d), [fixed versus varying LRC perspectives](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), and [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The essential marked object is the transition count of the block-type tape.
