# A named dyadic phase family changes the optimal cubic pair

For speeds 1,2,4,…,2^(n−1), let C count the distances to an integer less than 1/14 (endpoints have zero phase measure). We can certify the [adaptive adjacent-pair bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) with a 14-state transfer keeping only degrees 0–3, without approximating the phase histogram.

For t uniform on [0,1), define j_i=floor(14{2^i t}) mod 14. Under doubling, each state splits in half and moves to 2j or 2j+1 mod 14. For any finite sequence of transition bits, the corresponding atom in its starting interval has exactly relative length 2^(-number of bits), since the fractional residue of 14t shifts by doubling. States 0 and 13 are the bad windows. Start each state with weight 1 and initial count 1 if bad, 0 otherwise. If a move adds a bad hit, update factorial moment registers via (C+1)_l=(C)_l+l(C)_(l−1); otherwise copy. Sum over the last states with common denominator 14·2^(n−1). Only four registers per state are needed.

At n=13 the exact integer numerator register (D,D E[C],D E[(C)_2],D E[(C)_3]) is

    57344   106496   277956   843684.

The ratio of the last two is strictly between 3 and 4, so the optimal cubic roots are 1,5,6, not the binomial reference roots 1,3,4. The resulting physical lower bound is **191/1792**. At n=9 the selected pair starts at 4; at n=13 it starts at 5. At n=16 the optimized cubic bound is already zero, so this is not an all-family positive certificate at this fixed distance threshold, nor an arbitrary-speed estimate.

```js
const calc=n=>{let d=Array.from({length:14},(_,i)=>[1n,i===0||i===13?1n:0n,0n,0n]);for(let t=1;t<n;t++){let g=Array.from({length:14},()=>[0n,0n,0n,0n]);for(let i=0;i<14;i++)for(let o=0;o<2;o++){const j=(2*i+o)%14,h=+(j===0||j===13);for(let l=0;l<=3;l++)g[j][l]+=d[i][l]+(h&&l?BigInt(l)*d[i][l-1]:0n)}d=g;}let [D,M,A,B]=d.reduce((a,b)=>a.map((x,i)=>x+b[i]),[0n,0n,0n,0n]);const k=Number(B/A+2n);return {n,D:String(D),M:String(M),A:String(A),B:String(B),k,L:String((D-M)*BigInt(k*(k+1))+A*BigInt(2*k-1)-B)+"/"+String(D*BigInt(k*(k+1)))}};
const x=calc(13);
if(x.D!=="57344"||x.M!=="106496"||x.A!=="277956"||x.B!=="843684"||x.k!==5||x.L!=="183360/1720320") throw Error("ledger");
```

Three archive lenses: [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) suggests reading the binary phase once, [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) keeps the physical boundaries, and [two-state Toda](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) gives a parallel finite transfer. The difference from the binomial reference comes from common phase memory, not a numerical approximation.