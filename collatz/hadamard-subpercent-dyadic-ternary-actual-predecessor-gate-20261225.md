# Ordinary Collatz: sub-percent conditional local profile bound via deeper dyadic and independent ternary gates

2026-12-25. Follow-up to [35-class joint reserve dispatch](https://github.com/eliottcassidy2000/each-problem/commit/18112f7399e83d27e3c26f9044f63f5335302afb) and [Lagrange's two-predecessor ternary filter](https://github.com/eliottcassidy2000/math/commit/9beac1b65ca8054e628073c904c0c842017e9b46).

**Result.** Explicit actual integer common-future gates leave a conditional least-positive-counterexample profile upper density
    15516861622719566676384694514434511845375 /
    2011602187966726743375995239279154580946944
    =0.007713683011253628... < 0.007714
among odd starts. This is below 0.7714%, or 0.3857% of all integers. It is not an unconditional convergence or divergence-density theorem. In particular positive residual profile density is not evidence of any actual counterexample.

## 1. Deeper actual dyadic residue certificates

Take the 12 largest residual masses from the 35-class ledger and increase the split depth from 16 to 22 for the two major classes and to 20 for the other ten. Reverse search depth stays 14. Forward cutoff 100. The same literal affine recursion, including exact old even-seam overlap, was used with only D changed. Row format m,v,D,old_bad2,new_bad2,new_unaccepted:
```
1 2 22 10422 381934 191221
2 2 22 15458 576486 288748
4 2 20 38794 443498 221749
5 2 20 50032 583640 291820
6 2 20 61766 733506 366753
2 4 20 12082 132892 66510
7 2 20 69546 899332 449666
3 4 20 17328 193548 96902
4 4 20 32252 359954 179977
5 4 20 40454 495926 247963
8 2 20 79632 1030460 515230
6 4 20 51594 624538 312269
```
The old denominator was 2^17 and the new one is 2^(D+1). These rows alone improve the previous density upper bound by exactly 24751590/6442450944, yielding
    1177343223137756170655170526462005 /
    124615124604835863084731911901282304
    = 0.009447835701093282...
The earlier replay can be reused simply by substituting the listed D separately for each row, and using weight 2^(D+1-d). No random sampling or apparent finite stopping time is counted.

## 2. Universal ternary predecessor bank, independent of the dyadic filter

The ordinary shortcut inverse choices are E:z->2z (even predecessor), O:z->(2z-1)/3 (odd predecessor, only when z=2 mod3). A reverse word of length h and k odd inverses has affine form
    w=(2^h n-B)/3^k.
Starting at B=0, append E: B'=2B, k unchanged; append O: B'=2B+3^k, k'=k+1. All intermediate divisions are integral iff the final congruence n=2^(-h) B mod3^k holds. To see the reverse implication, multiply any intermediate numerator by its remaining 2-power; the omitted later terms are multiples of that intermediate 3-power, so final divisibility implies intermediate divisibility. Odd inverse values are automatically odd. Positivity holds at all intermediate stages whenever n exceeds the maximum numerator B along the word; B is nondecreasing as the word grows.

Whenever 2^h<3^k, the reverse seed is strictly smaller than n (and positive for sufficiently large n), so that residue cylinder is an actual smaller-seed common-future certificate for a hypothetical least counterexample. It is safe to stop expanding at the first slope crossing: any later valid continuation is contained in the already certified ternary parent cylinder. Also prune if even all the remaining reverse steps odd cannot yield a slope crossing through horizon H. For n=0 mod3 no inverse odd move ever becomes possible; n=2 mod3 is already removed by the previous initial smaller-preimage filter. Keep only n=1 mod3 from this new bank.

Enumerating first-crossing words through H=28 gives 4,253,217 recursive states, 217,370 qualifying certificates before deduplication. Retain the union as an antichain of ternary residue cylinders by deleting any residue with a selected ancestor. Counts by actual ternary depth k are
```
2 1
4 1
6 2
7 8
9 28
11 124
12 602
14 2498
16 12319
18 64759
```
All have k<=18. Thus the exact fraction of *all* residues captured is 51948886/387420489=0.1340891550007826..., all in n=1 mod3. Among the previously filtered n!=2 mod3 classes this removes fraction (3/2)*that = 0.20113373250117395.

For all n>1,226,020,705 (largest recorded B) the positivity test is automatic. The finitely many smaller n do not affect the density conclusion; these are also well below the [published 2^71 verification](https://link.springer.com/article/10.1007/s11227-025-07337-0) recorded by Euclid, not independently rerun here. No unbounded verified-basin assumption is used in the density arithmetic.

## 3. Correct CRT composition

All preceding dyadic gates, including the old second-even-seam parity half and the finite affine compiler, depend on dyadic residues or countable disjoint dyadic refinements with vanishing tail. Each finite dyadic cylinder is uniformly distributed over every finite ternary modulus. The initial ternary filter n!=2 mod3 is exactly q!=0 mod3 in every m rail. Hence the new reverse bank removes the same stated fraction of the dyadic residual AFTER this initial mod3 filter. This is an actual CRT product, not an independence assumption about orbit parity steps.

One overlap matters: the (3,2) ledger already included Lagrange's n=4 mod9 inverse gate (q=2 mod9). Restore exactly one sixth of that class's dyadic residual, 1004790/(6*96*8388608), before applying the entire new ternary bank; the n=4 mod9 cylinder is contained in it. No other ternary gate beyond the original mod3 filter was counted in the preceding 35-class and deep calculations. The old high-m tail is a dyadic superset with the same mod3 filter and can also be multiplied by the ternary complement factor.

Thus the final upper bound is exactly
    [0.009447835701093282... + 1004790/(6*96*8388608)]
       * [1 - 3*51948886/(2*387420489)]
or the rational in the result. This prices the shared class instead of subtracting marginal success percentages.

## Exact ternary replay
```js
const H=28,P2=Array.from({length:H+1},(_,i)=>2n**BigInt(i)),
 P3=Array.from({length:H+1},(_,i)=>3n**BigInt(i)),
 inv=Array.from({length:H+1},(_,h)=>Array.from({length:H+1},(_,k)=>{
  if(k===0)return 0n;let m=P3[k],z=1n,a=(m+1n)/2n;
  for(let j=0;j<h;j++)z=z*a%m;return z;
 }));
let roots=Array.from({length:H+1},()=>new Set),visits=0,certs=0,maxB=0n;
function rec(h,k,B){
 visits++;
 if(P2[h]<P3[k]){
  let r=(B*inv[h][k])%P3[k];
  if(r%3n===1n){roots[k].add(r.toString());if(B>maxB)maxB=B;certs++}
  return;
 }
 if(h===H||P2[H]>=P3[k+H-h])return;
 rec(h+1,k,2n*B);rec(h+1,k+1,2n*B+P3[k]);
}
rec(0,0,0n);let N=0n,den=1n,counts=[];
for(let k=1;k<=H;k++){
 let old=roots[k];for(let r of [...old]){
  let v=BigInt(r);for(let i=1;i<k;i++)if(roots[i].has((v%P3[i]).toString())){old.delete(r);break}
 }
 if(old.size){N=N*P3[k]/den+BigInt(old.size);den=P3[k];counts.push([k,old.size]);}
}
console.log({visits,certs,counts,N:String(N),den:String(den),maxB:String(maxB)});
if(N!==51948886n||den!==387420489n||visits!==4253217)throw Error("ternary census");
```

The ternary bank does not license substitution of independent hypothetical paths for the ordinary orbit. Every certificate is an actual inverse word and has a named arithmetic ray. Archive comparisons: [coupled CRT section boxes](https://github.com/eliottcassidy2000/each-problem/commit/9d30ed4dbb49a5decd23aca9641d97956e64c5df), [uniform guarded ladder prune](https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58), and [named low-reserve seam](https://github.com/eliottcassidy2000/each-problem/commit/ab58832124e58c491b0fc93a51f44260965b47e8) keep the actual congruence, overlap and height test separate. A further density reduction is possible by expanding the finite compiler; a proof requires elimination of every positive residual seed rather than a limit on its density.
