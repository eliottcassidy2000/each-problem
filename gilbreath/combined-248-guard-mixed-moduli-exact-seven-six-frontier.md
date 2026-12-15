# Exact mixed-modulus fault frontier for the combined 248-gap guard

The fixed reference-verification cost at distance D≥1 is **ceil(7D/6)** when each query may choose any modulus from 2 through 5. In fact **modulus four alone attains it**. Thus the quinary ceil(6D/5) bank in [Gauss's fault calculation](https://github.com/eliottcassidy2000/math/blob/8c69f7e814bbc78d0e46e9093e98d5ca38f14d72/research/gilbreath-248-combined-guard-quinary-all-fault-budgets.md) is first improved at D=6: seven probes rather than eight. With repetitions allowed, the adaptive price against e wrong replies and s erasures is **ceil(7(e+1)/6)+e+s**, so five lies cost twelve reads before erasures. These are actual-reference checks under the supplied finite envelope, not a verdict decoder on every safe completion or a proof of a bound on the prime array.

Use deficits a,b,c,d,h,f at +16,+17,+40,+41,+42,+98, in units of four. The [projected failure calculation](https://github.com/eliottcassidy2000/math/blob/12fc27b4227dedf90da38d60351ba219e3588aa3/research/gilbreath_248_guard_modulus_six_certifies_without_exact_pins.md) says failure is possible only when f=1, or a=b=1, or c≥5,d=5,h=6. The reference has all deficits zero.

## Seven mod-four probes

Use the following six forms and the seventh a+b+f, all centered and reduced modulo four:
```
2d+f       and 2d+2b+f
2d+b+f     and 2d+3b+f
2d+b+2f    and 2d+b
```
If (b,f)≠(0,0), exactly one pair has even parity: respectively at (1,0), (1,1), or (0,1). Its two replies differ by 2, so exactly one is zero. The other pairs are odd. In this case a+b+f is nonzero. If (b,f)=(0,0) on a failure, then d=5; all six first replies equal 2, so at most the seventh is zero. Thus **every failure is separated by at least six of the seven forms**. Full blocks of seven plus r+1 distinct forms for residual distance r=1,…,5 give ceil(7D/6). These are realizable by positive weighted contiguous probes on [16,98], using weight four for every omitted variable and replacing coefficients by their positive modular representatives.

## Matching mixed-menu witness distribution

Freeze every nuisance outside the six named coordinates to its actual value. Give probability 1/7 to the isolated deep failure W=(0,0,5,5,6,0). The other probability 6/7 selects an outside pattern (a,b,f) uniformly from
```
(1,1,0), (0,0,1), (1,1,1),
```
and chooses c,d,h independently and uniformly from 0,…,5. **All these samples are actual failures in the synthetic envelope with the other marks frozen.** When f=1 the +98 descent does not see any of the earlier five coordinates. When a=b=1 and f=0, the failed depth-235 guard cells end at +32 and +34, before any of c,d,h. The actual-control example W is the deep failure already replayed in the combined-envelope proof. No existential replacement of nuisance labels is used in this distribution.

Every permitted query gives the reference response (zero after centering) with probability at least 1/7 on this distribution:

- If it sends W to zero, W alone pays 1/7.
- Otherwise at least one coefficient at c,d,h is nonzero in its modulus. For prime modulus 2,3,5, or if a mod-four coefficient there is odd, condition on everything except that uniform 0,…,5 coordinate. The coefficient is a unit, and every residue has probability at least 1/6. Multiplying by 6/7 pays 1/7.
- The only other case is modulus four with all three deep coefficients even and at least one equal to 2. The three outside patterns form the nonzero points of a binary two-plane, so at least one third of the time the outside contribution is even. Conditional on that, a uniform 0,…,5 coordinate with coefficient 2 gives either of the two even residues with equal probability. The resulting miss probability is at least (6/7)(1/3)(1/2)=1/7.

This also allows arbitrary coefficients on nuisance coordinates, since their deficits are zero on the witness distribution. Each query therefore separates at most 6/7 of the witness mass. Summing over queries proves the sharp mixed lower bound.

## Adaptive consequence

For any probe menu let b(D) be its optimal fixed reference-distance cost. Take a distance-(e+1) bank and advance to its next row only on the reference answer; reject after e+1 contrary replies, and make no advance on erasure. This costs at most b(e+1)+e+s and is sound. For the lower bound erase the first s reports on the reference path and give it b(e+1)−1 honest replies. Some failure is still within e disagreements on that prefix. For another e probes give that failure's honest answers; those replies cost the reference at most e lies, and the failure needs at most e lies on the prefix. The two inputs still share the transcript. Thus the adaptive budget is as stated.

## Replay

```js
const D=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const U=[[0,0,0,2,0,1],[0,2,0,2,0,1],[0,1,0,2,0,1],
         [0,3,0,2,0,1],[0,1,0,2,0,2],[0,1,0,2,0,0],[1,1,0,0,0,1]];
const F=[],W=[];
for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<7;c++)
for(let d=0;d<6;d++)for(let h=0;h<7;h++)for(let f=0;f<2;f++)
 if(f||a*b||c>=5&&d===5&&h===6)F.push([a,b,c,d,h,f]);
if(F.length!==1476||F.some(v=>U.filter(u=>D(u,v)%4===0).length>1))throw Error("bank");
for(const [a,b,f] of [[1,1,0],[0,0,1],[1,1,1]])
 for(let c=0;c<6;c++)for(let d=0;d<6;d++)for(let h=0;h<6;h++)W.push([[a,b,c,d,h,f],1]);
W.push([[0,0,5,5,6,0],108]); // 108/756=1/7
const mins=[];
for(let q=2;q<=5;q++){
 let z=756;
 for(let i=0;i<q**6;i++){
   let k=i;const u=Array.from({length:6},()=>{const y=k%q;k=(k/q)|0;return y;});
   z=Math.min(z,W.reduce((s,[v,n])=>s+(D(u,v)%q===0?n:0),0));
 }
 mins.push(z);
}
if(mins.join()!=="324,108,108,108")throw Error(mins);
console.log(mins);
```

Archive comparisons: [Fano chart gluing](https://github.com/eliottcassidy2000/math/commit/c15470dce56e12f35148686612a80d67271b4e00) and its least odd-cycle address illustrate a three-direction binary quotient; here the useful second layer lies in the nonfield ring Z/4. [Blind Frobenius decks over F64](https://github.com/eliottcassidy2000/math/commit/e1c95ba673b614ad99e6646f4cbfed00e3256321) distinguish a prescribed visible mark from all hidden completions; here the reference check leaves safe alternatives ambiguous. The [Pell/Wick moment comparison](https://github.com/eliottcassidy2000/math/commit/c7906a7ae4bd748cea14342a891f3128c4c0e451) is a separate example of a weighted identity detecting the effect of pairing, not a source of the present finite witness distribution.
