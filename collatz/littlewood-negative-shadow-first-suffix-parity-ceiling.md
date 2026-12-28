# Entire initial-ascent odd-Mersenne bank: sharpen the Haar ceiling by a literal suffix owner

This extends Kaczynski's [negative-shadow linear-horizon theorem and 47.652% ceiling](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b), and the [direct depth-21 bank](https://github.com/eliottcassidy2000/each-problem/commit/1fd16a083b9725e4010dc5bafc9d7164116c8050). The exact negative-shadow endpoint predicts the parity of the first positive suffix count, or prohibits a suffix entirely. With this retained information the **whole fixed-word contracting initial-ascent bank on odd exponents has Haar coverage <44.0764886%**. This is a finite-cylinder measure result, not an upper natural density bound for an unbounded union, not a claim of counterexamples, and not convergence.

## Native suffix owner
Use the notation and exact negative-shadow injection of the cited theorem. At a checkpoint y_r=3^r2^(e−r)−1 with e odd, a fresh inverse word has initial r-step negative prefix, total prefix excess A0 and ending negative magnitude w. The actual positive state after that prefix is x_r=2^(e+A0)−w. In particular
```
x_r ≡ ((−1)^(1+A0)−w) mod3.
```
If this residue is 0, no further inverse step is possible. If it is 1, the first suffix halving count a must be even, hence its excess a−1 odd. If it is 2, the first suffix count must be odd, hence its excess even. This depends only on the literal negative endpoint and parity of the already-spent excess, NOT on an unknown exponent phase beyond e odd. The direct r=0 prefix is w=1,A0=0, giving residue1.

Let K_s^(0), K_s^(1), K_s^(2) split the negative prefix count by this residue. Compute them by the same terminating inverse tree as before, up to cost20. The resulting counts (dead, even count, odd count) are
[["0","1","0"],["0","0","0"],["0","0","1"],["0","0","0"],["1","0","0"],["0","1","0"],["1","1","0"],["0","1","1"],["2","2","1"],["3","2","2"],["3","3","4"],["4","6","4"],["8","8","6"],["14","9","13"],["13","19","22"],["21","25","24"],["39","27","39"],["49","48","61"],["86","85","80"],["132","124","120"],["193","189","178"]]
Their row sums equal the established K_s; several positive masses are now removed completely or restricted by parity. For example the sole prefix costing4 is dead. For s>20 conservatively use K_s≤2^(s−1) without any parity restriction; Euler's sharper large-s estimate is not needed.

## First-passage tail DP
For extra inverse depth h, let A=floor(h log2 3)−h. The first contracting suffix has total excess A, and at every earlier suffix position i<h cumulative excess ≥ceil(i log2 3)−i, as in the cited proof.

Split into a direct lane s=0 and an ascent lane s>0. Initialize after the first suffix step, at cumulative excess b≥1, by summing over s≤b in the chosen lane:
* for s≤20, use K_s^(1) when b−s is odd, and K_s^(2) when it is even; never K_s^(0);
* for s>20 use 2^(s−1), irrespective of b−s.

All later transitions in the suffix DP remain the same prefix sum with the minimum-excess cutoff. At the final step sum the surviving states, because total A fixes the last increment. This is still a conservative overcount; further suffix divisibility gates are not assumed. Each accepted certificate can name at most one odd exponent residue class at period 2·3^(h−1), relative measure 1/3^(h−1).

As the base, use the [exact full ascent h≤12 bank](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d), 73401/177147. The direct portion of that bank is exactly 70742/177147, independently replayed. The direct depth21 bank has measure 1407440554/3486784401. Thus the base plus the newer direct prefixes costs at most
```
1407440554/3486784401 + 2659/177147.
```
This deliberately does not subtract overlap between the early ascent-only part and the newer direct bank.

Use the residue-aware ascent lane for h=13..500, and the residue-aware direct lane for h=22..500. At denominator 3^499 the exact combined upper bound has rounded-up value 440764884197334/10^15. The original geometric large-h estimate (valid when discarding all these extra constraints) costs at most 240(19/20)^501 <1.659·10^−9. Therefore the total is strictly below 440764886/10^9. The finite arithmetic and comparison are exact.

## Reproducible certificate (JavaScript, BigInt)
```javascript
const K=Array.from({length:21},()=>[0n,0n,0n]);
function neg(w,A){
 for(let d=0;d<=20-A;d++){
  if(w===1n&&d===0)continue;
  const z=2n**BigInt(d+1)*w+1n;
  if(z%3n)continue;
  const y=z/3n,s=A+d;
  if(y<=1n||y%2n!==1n)throw Error("shadow");
  const residue=Number(((s%2===0?2n:1n)-y%3n+3n)%3n);
  K[s][residue]++;
  neg(y,s);
 }
}
neg(1n,0);K[0][1]=1n;
let totals=K.map(a=>Number(a.reduce((x,y)=>x+y,0n)));
if(totals.join()!=="1,0,1,0,1,1,2,2,5,7,10,14,22,36,54,70,105,158,251,376,560")
 throw Error("prefix table");
const H=500,p3=Array.from({length:H+1},(_,i)=>3n**BigInt(i)),den=p3[H-1];
let num=1407440554n*p3[H-21]+2659n*p3[H-12];
for(let h=13;h<=H;h++){
 const A=p3[h].toString(2).length-1-h;
 for(let lane=0;lane<2;lane++){
  if(lane===0&&h<=21)continue;
  let dp=Array(A+1).fill(0n);
  for(let b=1;b<=A;b++){
   let val=0n;
   for(let s=0;s<=b;s++){
    if((lane===0&&s!==0)||(lane===1&&s===0))continue;
    if(s<=20)val+=K[s][(b-s)%2===1?1:2];
    else if(lane===1)val+=2n**BigInt(s-1);
   }
   dp[b]=val;
  }
  for(let i=2;i<h;i++){
   const minimum=p3[i].toString(2).length-i;
   let acc=0n,nxt=Array(A+1).fill(0n);
   for(let b=0;b<=A;b++){acc+=dp[b];if(b>=minimum)nxt[b]=acc;}
   dp=nxt;
  }
  num+=dp.reduce((x,y)=>x+y,0n)*p3[H-h];
 }
}
const tn=240n*19n**501n,td=20n**501n;
if(!(8n**27n*4n**17n<3n**27n*19n**17n&&2n**27n>3n**17n))throw Error("geometric");
if(!((num*td+tn*den)*1000000000n<440764886n*den*td))throw Error("upper bound");
console.log("verified", String((num*10n**15n+den-1n)/den));
```
This keeps the named negative shadow, suffix parity and direct-prefix overlap distinct. Connections: [guarded carry query budget](https://github.com/eliottcassidy2000/each-problem/commit/25a6d320a176210b682d12dbd9cc4f2b2e844252), [physical checkpoint horizon](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d), and [first-hit prefix trie](https://github.com/eliottcassidy2000/each-problem/commit/1fd16a083b9725e4010dc5bafc9d7164116c8050). The next potential improvement is reading x_r mod9 (which depends on the exponent's mod6 phase) before conditioning the next suffix gate. A different meeting point or a non-fixed word may still cover every actual exponent.
