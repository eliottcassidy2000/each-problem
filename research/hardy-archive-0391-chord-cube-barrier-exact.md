# Discrete escape barriers on the chord cube

Source https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c . The archived single-flip local transition can be sharpened to a full finite marked landscape. Use step mask b as in https://github.com/eliottcassidy2000/each-problem/commit/868cfbded194978af8cda98467289a6bbbc6314c. Edge: reverse exactly one chord class. Local peak means no neighbor has greater H (weak), strict iff all lower. Define barrier B(b)=H(b)-max_paths min_path H, paths from b to any global maximizer in the cube. This is an exact minimax loss, not a Hessian.

Complete banks p7,11,13,17,19 yield these peak levels (count of masks, strict status, barrier):
7: 189 (2, strict,0).
11: 95095 (2, strict,0); 93467 (10, weak,440).
13: 3711175 (12,strict,0).
17: 13689269499 (16,strict,0); 13560055389 (16,strict,40747028).
19: 1184212824763 (18,strict,0); 1172695746915 (2,strict,8847145332); 1169262412601 (18,strict,1858237848); 1167653827609 (18,weak,41551214).
Each level's masks are one multiplier orbit, by matching the earlier orbit-bank sizes and counts. For p19 the Paley departure loss is exactly 8847145332 on every edge; it cannot be smaller on any path. A shortest optimum path is masks 377→376→378→362, H values 1172695746915→1163848601583→1164636013301→1184212824763. So the obligatory first downhill step is the entire escape barrier. There are exactly nine maximizing masks at distance3 from Paley and nine at distance6; all 54 shortest three-step paths to the nearest maxima attain the optimal barrier and are strictly increasing after that first loss. The second-step H level is one of 1164636013301,1164476313893,1170808019243, each exactly 18 times.

These are complete finite cube counts, not global all-tournament maxima. They clarify why a continuous Hessian, QR symmetry and independently noisy orbit averages do not decide the actual local trapping behavior. The weak peaks at 11 and 19 have zero immediate loss along some edge, but still a positive barrier, so neutral local moves alone cannot guarantee escape.

Replay from H arrays as above, p13/17 obtained by expanding exact multiplier representatives https://github.com/eliottcassidy2000/each-problem/commit/c66d29708ab837722d5ca88d0f09a7de4ee3dc25:
```js
function barrier(H,start){let m=Math.log2(H.length),N=H.length,M=Math.max(...H),cap=Array(N).fill(-Infinity),seen=new Set();cap[start]=H[start];
while(seen.size<N){let b=-1;for(let i=0;i<N;i++)if(!seen.has(i)&&(b<0||cap[i]>cap[b]))b=i;
if(H[b]===M)return H[start]-cap[b];seen.add(b);for(let j=0;j<m;j++){let x=b^(1<<j);cap[x]=Math.max(cap[x],Math.min(cap[b],H[x]))}}}
function peaks(H){let m=Math.log2(H.length);return H.map((h,i)=>[h,i]).filter(([h,i])=>Array.from({length:m},(_,j)=>H[i^(1<<j)]).every(x=>x<=h))}
```
The max-min update is the widest-path algorithm: once the largest current cap is selected, any alternate path entering from an unsettled vertex cannot have a larger bottleneck; induction proves the optimum. All operations use exact safe integers on these banks. Shortest-path census enumerates distinct triple chord flips; the minimum Hamming distance from Paley to an interval mask is three.

Three older lenses: https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4 local trap vs leading term, https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203 path reversal degree drop, https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95 zero-loss flip census. Compare the finite noise polynomial https://github.com/eliottcassidy2000/each-problem/commit/78475dc3bfb40bc774de25e25fc616bf20f721f3 and the peer's asymptotic https://github.com/eliottcassidy2000/each-problem/commit/859e1349a1b1907a7845884ebab9e7ec3a275968. A finite-state transport with neutral steps is not a proof of Collatz termination either; here the finite barrier is computed because the actual cube is finite.
