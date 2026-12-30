# Order 31: the first 2-adic skew-characteristic lift separating the binary-code collision

Question from [Shannon's doubling-orbit classification](https://github.com/eliottcassidy2000/each-problem/commit/a2935ac692931a6cedd17cf61f0f1ec1faa65640): the eight cyclic boards at order 31 have the same complete binary weight enumerator; which 2-adic lift detects the six non-DRT boards?

**Answer: modulus 128 is the first power of two distinguishing their entire skew characteristic polynomial.** The first distinguishing coefficient is x^27 (the four-Pfaffian sum), 100905 for Paley and 90985 for all six other boards. Difference −9920=−64·155 has valuation exactly six. In the integral seed q2=D2/16 the difference is −620, valuation two. Thus the seed itself distinguishes mod8, whereas the actual characteristic polynomial needs mod128.

All six non-DRT boards form a single orbit under multiplying residues by a unit (direct finite check). A representative connection set is the union of the first orbits from each of three opposite pairs:
```
[1,2,4,8,16], [15,30,29,27,23]
[3,6,12,24,17], [7,14,28,25,19]
[5,10,20,9,18], [11,22,13,26,21]
```
Choose first of every pair. With f(0)=0,f(x)=±1 the skew connection signs, set C(d)=sum_i f(i)f(i+d). Its autocorrelation values at nonzero d are 7,−1,−9 each ten times (Paley: −1 thirty times). C(0)=30 for both. Thus delta tr(S^4)=31·[Σ C(d)^2 difference]=31·1280. Since trace(S²) is fixed, Newton's identity gives delta c2=−delta tr(S^4)/4=−9920. The [independently reviewed all-order seed theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f7e702f1e687512afb816749a9f3e3abbcd1b425) now proves ALL coefficients agree modulo64: q0,q1 coincide, seed E2 difference divisible64, and all E_j for j≥3 divisible64. No further determinant computation is needed for the first full-polynomial lift.

Independent exact cyclic convolution/Newton trace calculation computed all coefficients and confirmed minimum valuation six across every difference, with the six nongeneric boards all sharing one complete characteristic polynomial. Both Paley/converse agree.

Replay of the shorter autocorrelation proof:
```js
const n=31,S=new Set([1,2,4,8,16,3,6,12,24,17,5,10,20,9,18]);
const f=Array.from({length:n},(_,i)=>i===0?0:S.has(i)?1:-1);
const C=Array.from({length:n},(_,d)=>f.reduce((s,v,i)=>s+v*f[(i+d)%n],0));
const h={};for(const x of C.slice(1))h[x]=(h[x]||0)+1;
if(h[7]!==10||h[-1]!==10||h[-9]!==10)throw Error("correlation");
if(C.reduce((s,v)=>s+v*v,0)!==2210)throw Error("energy");
const masks=new Set();for(let a=1;a<n;a++)masks.add([...S].map(x=>a*x%n).sort((x,y)=>x-y).join(","));
if(masks.size!==6)throw Error("unit orbit");
```
This separates the exact named spectral register from a common binary code, not all tournament classes and not Hamilton extremality.