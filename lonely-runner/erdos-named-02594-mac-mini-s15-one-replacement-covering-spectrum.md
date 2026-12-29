# Transfer 312: exact all-height one-replacement covering spectrum

[Source mac-mini S15](https://github.com/eliottcassidy2000/math/commit/c616cec5de1b22d0c3dcbbfdae4dc9c99485cfbf), index 2594. Source HYP-3548 estimated the gap in {1..11,13,L} by grid/ternary search. We replace that calculation by an exact formula and extend to every single replacement of {1,...,13}. Write M(S)=max_t min_{v in S}||vt||. Call S covering when every q=2..14 divides at least one speed. The later [resonance-killing archive](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-resonance-killing-game-and-the-zeta-duality-of-the-lonely-runner.md) already records 14/183 on {1..12,182}, so the earlier 7/89 numerical floor was not global. Do not use the [superseded July finish map](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/00-navigation/LRC14-FINISH-MAP-2026-07-13.md) as an unrestricted theorem: the [current frontier](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/00-navigation/CURRENT-FRONTIER.md) explicitly retains OPEN status.

## 1. Full result for seven missing-upper-speed families

Let B_d={1,...,13}\{d}, S_d(L)=B_d union {L}, L>13. For 7<=d<=13, covering is equivalent to lcm(d,14)|L; for d<=6 it is equivalent to 14|L. For upper d, put k_d=min_{1<=v<d,gcd(v,d)=1} max{w<=13:w≡v mod d}. The vectors of d,L_min,k_d and M at the minimum are
```
d       7     8      9      10    11      12    13
L_min   14    56     126    70    154     84    182
k_d      8     7       5     7      3      5      1
M_min  1/11  1/9  14/131  1/11  14/157  7/89  14/183
```
For EVERY admissible L in these seven infinite families,
```
M(S_d(L)) = L / (d (L+k_d)).
```

Proof: fix h0=L_min/[d(L_min+k_d)]. The exact superlevel set of B_d on [0,1/2] at height h0 has one interval per coprime center t0=a/d in that half. Its endpoints are t0-(1/d-h0)/l and t0+(1/d-h0)/r, where l=max{v in B_d: va≡1 mod d}, r=max{v in B_d: va≡-1 mod d}. This finite base identity is proved by the exact interval intersection replay below (counts 3,2,3,2,5,2,6). In these intervals the marked active runner gives upper bound 1/d-s|t-t0| on the respective side with s=l or r. No wrap occurs on these short intervals; the endpoint expressions are positive. Because L is divisible by d, ||Lt||<=L|t-t0|. Maximizing the lesser of these two lines gives L/[d(L+s)]<=L/[d(L+k_d)]. Outside the intervals the base is below h0. Choose a center and side attaining k_d and shift by 1/[d(L+k_d)]; the added runner is precisely at the proposed height. Other runners initially at distance >=2/d lose at most 13/[d(L+k_d)]<1/d, since L+k_d>=22. Other initially active runners have either smaller decreasing slope or increasing slope, with no tent apex reached (shift*13 <1/d). Thus this candidate has the claimed clearance. This proves exact monotone-in-L margin and no missed far peak.

## 2. Lower missing-speed families: complete eventual residue formula and minima

For d=1..6, the exact base maximum m, unique center t0 in [0,1/2], and two local slopes alpha (left), beta (right) are
```
d          1        2        3        4        5        6
m         2/15     2/17     2/17     2/19     2/19     2/23
t0        1/15     8/17     6/17     5/19     4/19     4/23
alpha      2       13        6        8       10       12
beta      13        4       11       11        9       11
```
The exact base chart at threshold m-1/200 is one interval with endpoints t0-1/(200 alpha), t0+1/(200 beta), again by the same intersection replay. On the two halves the relevant active speed controls the local bound, and all other initial nonactive distances differ by at least 1/23, so at displacement <=2m/L with L>=1300 they remain above m. Given z={L t0}, if min(z,1-z)>=m, the maximum is m at t0. If z<m then for L>=1300 the exact maximum is
```
max{ (Lm+beta z)/(L+beta), (Lm-alpha z)/(L+alpha) }.
```
For 1-z<m swap alpha and beta and use 1-z in place of z. The nearest safe phase occurs in the right direction after displacement (h-z)/L and in the left after (h+z)/L (for h>z). The active lines give the stated intersections. The optimum near the center is >=m-13m/L>m-1/200, so no other part of the base can compete. This is an exact residue-dependent law at all large heights, not a fixed-grid estimate.

For L<1300 the maximum of every finite board is found at t=j/(a+b) with a,b speeds including a=b: locally a maximum of the minimum of the folded tents either is a tent peak (a=b) or balances opposing affine slopes. Fixed signs cannot produce a flat positive slope. Integer arithmetic tests the whole bank for each possible L=14,28,...,1288 (92 each). The exact minima across all L for d=1..6 are
```
d       1       2      3      4      5      6
L      14      70     14     42     14     98
M      1/8    9/83   2/19   5/53   2/21   9/109
```
Each finite minimum is unique; the large L bound m-13m/L exceeds it, so there is no hidden minimizer. All thirteen single replacement branches have unique combined minimum 14/183, attained at d=13,L=182. This rederives the old specific deep-well example, with a complete exact spectrum for the seven upper-hole families and an eventual residue spectrum for the six lower-hole ones. It does NOT assert that all primitive covering sets are single-replacements.

## 3. Exact replay

Use Q=360360 times the denominator of the threshold (all base speeds divide 360360). All interval numerators are integer. Start I=[[0,Q/2]]; for each v replace every [l,u] by its intersections with [(j+h)Q/v,(j+1-h)Q/v] for j=0..v. Compare with the claimed endpoints multiplied by Q. For lower d use h=m-1/200. The 13 chart checks and 552 finite peaks above were computed with integer comparisons. Reproducible peak core:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function peak(B){
 let best=[0,1];
 for(let a of B)for(let b of B){let D=a+b;for(let j=1;j<=D/2;j++){
  let v=Math.min(...B.map(x=>Math.min(x*j%D,D-x*j%D)));
  if(v*best[1]>best[0]*D){let g=gcd(v,D);best=[v/g,D/g]}
 }}
 return best
}
```

## 4. Cross-topic test

[Resonance-killing game](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-resonance-killing-game-and-the-zeta-duality-of-the-lonely-runner.md) distinguishes killing rational witnesses from killing their neighboring intervals; [frontier representations](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/lonely-runner-n14-frontier-representations-s363.md) explicitly marks omitted divisors; [signed pairwise cut obstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/signed-pairwise-lrc-is-a-cut-and-the-observer-floor-fails-s2.md) explains why each bound must be realized on a common t rather than independently around pairs. The peer's [critical radius mesh](https://github.com/eliottcassidy2000/each-problem/commit/152fcb7d1167eb55cd505c80292d1ac2314c097c) similarly controls gaps by local monotonicity: here the exact opposing affine slope bound makes the gap loss depend on height and on the named active runner. Next test two replaced speeds with nontrivial relative residue; one can no longer take the best single crossing independently. The unrestricted LRC(14) and Hardy's conjecture remain open.
