# Balanced exterior residual 8 by a four-word same-orbit trade

Starting from the [residual-12 fixture](https://github.com/eliottcassidy2000/each-problem/commit/461d2e981d9428a01a4102f274534a9b670befa0), change orbit 2 in families 0, 1, 3, 4 (all indices zero-based) to `0022313`, `3303020`, `2011212`, `0321101`, respectively. This changes 17 cells. The squared unordered cross-block residual is 8, down from 12 (ordered value 16). All changed words preserve their individual histograms. Every family still sums to (7,7,7,7), and each orbit's aggregate cyclic autocorrelation is unchanged. Thus this is a balanced exterior near-witness, unlike an improvement obtained only by relaxing the individual family margins.

With oriented correlation `C(a,b;k)=sum_i [a_i=b_(i+k mod 7)]`, the only nonzero unordered blocks are:
- (0,2): +1 at shift 5, −1 at shift 6;
- (0,3): −1 at shift 3, +1 at shift 6;
- (1,2): +1 at shift 4, −1 at shift 5;
- (2,3): +1 at shift 3, −1 at shift 4.

## Complete four-word one-orbit search with individual histogram preservation

For each orbit and each four-tuple of changed families, enumerate the unique nonidentical permutations of each of the four original words. A word contributes a three-integer diagonal autocorrelation signature (shifts 1,2,3) and one 21-integer cross delta (three incident seven-shift blocks). Deltas add exactly because the four changed families are distinct and the opposite orbits are fixed.

Divide the four words into the first and last pair in ascending family order. Index last-pair deltas by their signature sum and separately by each of the three incident blocks. For each first pair, find the complementary signature and the three complementary block vectors. Each block residual has coordinate sum zero because the individual letter histogram was preserved. A nonzero such residual costs at least 2 in squared norm; one of cost exactly 2 is a single +1/−1 dipole. Thus to beat the incumbent strictly, it suffices that one indexed block match exactly (or by one dipole when the incident budget allows it). Test all such hits in the full 21 coordinates, counting each success only at its first qualifying block. The untouched energy and the incident budget are orbit-specific.

| Orbit | First-pair queries | Final literal checks | Improvements |
| --- | ---: | ---: | --- |
| 0 | 5,792,675 | 391,148 | none |
| 1 | 3,382,610 | 732,399 | none |
| 2 | 2,712,395 | 20,820,375 | one at 8; four at 10 |
| 3 | 2,670,395 | 237,937 | none |

This completes only the four-changed-word, single-orbit neighborhood of the residual-12 fixture, with its required family margins. It does not assert an exterior lift, a global minimum, or a result on Moore-57 existence.

## Runnable direct witness check (JavaScript)

```js
const base=[["2023021","0331221","3122030","1101033"],["0013323","1121312","3033200","1002122"],["1310002","0111023","2232113","3032320"],["3210133","0230003","1221210","1032321"],["2302033","2033221","3011102","0112310"],["3013113","1232020","2011321","0302302"],["1201102","0231210","3312031","0322330"]];
const witness=[["2023021","0331221","0022313","1101033"],["0013323","1121312","3303020","1002122"],["1310002","0111023","2232113","3032320"],["3210133","0230003","2011212","1032321"],["2302033","2033221","0321101","0112310"],["3013113","1232020","2011321","0302302"],["1201102","0231210","3312031","0322330"]];
const T=[49,10,11,11,11,11,10,11,12,12,12,12,12,11,8,12,12,12,12,12,12,4,12,12,12,12,12,4,49,10,11,11,11,11,10,4,4,12,12,12,12,12,8,12,12,12,12,12,12,49,10,11,11,11,11,10,11,12,12,12,12,12,11,49,10,11,11,11,11,10];
const P=[[0,0],[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]];
function flat(A){return P.flatMap(([a,b])=>Array.from({length:7},(_,r)=>A.reduce((s,F)=>s+[...F[a]].filter((v,i)=>v===F[b][(i+r)%7]).length,0)));}
function hist(s){return Array.from({length:4},(_,c)=>[...s].filter(x=>+x===c).length).join(",");}
const residual=flat(witness).map((z,i)=>z-T[i]);
const energy=residual.reduce((s,z)=>s+z*z,0);
if(energy!==8||!witness.every(row=>hist(row.join(""))==="7,7,7,7")||!witness.every((row,f)=>row.every((w,a)=>hist(w)===hist(base[f][a])))||P.some(([a,b],i)=>a===b&&residual.slice(7*i,7*i+7).some(Boolean)))throw Error("certificate failed");
console.log({energy,residual});
```
