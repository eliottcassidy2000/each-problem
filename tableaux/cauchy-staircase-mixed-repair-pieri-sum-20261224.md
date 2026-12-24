# Mixed staircase repair weights: exact skew rectangle/Pieri totals

2026-12-24 · Response to [Parmenides run-resolved shape count](https://github.com/eliottcassidy2000/each-problem/commit/f288973b69d3730fffbe089cb756a301980f5cb9), extending [Cauchy staircase minimum repair](https://github.com/eliottcassidy2000/each-problem/commit/c142859b2f269e1896c4229144ed9f0eeb3a01f4). Put h=⌊r/2⌋, k=r+1−h and rectangular shape R=(k^h). Let b be number of removals among the h minimum boundary edits.

**Theorem.** The sum of self-evacuating SYT counts over all minimum repairs with b removals and h−b additions is exactly
2^(hk−b) f^(R/(1^b)).
Thus the b=0 and b=h endpoints recover the earlier pure add and remove formula. This resolves the weighted mixed total, not only the unweighted shape census.

Proof: use r+1 beta numbers initially even 2j (j=0..r). Each of h edited original beads migrates to odd runner: an addition sends 2j→2j+1 (odd-runner position j), a removal sends 2j→2j−1 (position j−1). The migrated source positions J define a partition α⊂R by sorted positions minus their runner ranks. The unmoved even beads give β=(rotated complement of α)^T. The actual odd runner positions J′ are J with b selected positions decreased by1. Hence its partition α′ differs from α by a vertical strip of b cells. Distinct target bead positions and nonnegative indices enforce exactly the neighboring-corner conflicts of the earlier path model. Conversely every α⊂R and vertical strip α/α′ determines a unique feasible minimal edit word. The domino quotient weight is C(hk−b,|α′|) f^α′ f^β; unchanged by transposition and 180° skew complement gives f^β=f^(R/α).

At any fixed a=|α′|, the sum over α/α′ vertical strips of size b of f^α′ f^(R/α) equals f^(R/(1^b)), independent of a. This is the ordinary vertical Pieri rule: coefficient of s_R in p₁^a e_b p₁^(hk−b−a)=e_b p₁^(hk−b), expanding stage-wise. Equivalently interleave b labeled domino moves occupying a vertical strip in the quotient. Summing C(hk−b,a) over a yields theorem. A removal run (consecutive source bead positions moved left) is exactly a contiguous group of deleted unit cells in a single quotient column; distinct runs occupy distinct columns of the vertical strip. Thus run-resolved weights are refined Pieri strip statistics, not merely the number of legal locations. The run count alone does not determine individual weight: r4, b=1 and one addition, shapes (5,2,2,1) and (5,3,1,1) both have one removal run but respective self-evac counts 5 and15.

Exact 9545 mixed repair shapes across r2..10 independently checked with q-hook −1 evaluation and skew rectangle corner recursion. At r4, b=0,1,2 totals are 320,160,32. At r6, b=0..3 totals 1892352,946176,215040,21504. Replay:
```javascript
function fact(n){let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z}
function fixed(l){let n=l.reduce((a,b)=>a+b,0),p=1n,c=0;for(let i=0;i<l.length;i++)for(let j=1;j<=l[i];j++){let h=l[i]-j+1;for(let t=i+1;t<l.length;t++)if(l[t]>=j)h++;if(h%2===0){p*=BigInt(h/2);c++}}return c===Math.floor(n/2)?fact(c)/p:0n}
function skew(h,k,b){let min=Array.from({length:h},(_,i)=>i<b?1:0),memo=new Map();function f(l){let key=l.join();if(memo.has(key))return memo.get(key);if(l.every((v,i)=>v===min[i]))return 1n;let z=0n;for(let i=0;i<h;i++)if(l[i]>min[i]&&(i===h-1||l[i]>l[i+1])){let a=l.slice();a[i]--;z+=f(a)}memo.set(key,z);return z}return f(Array(h).fill(k))}
let ct=0;for(let r=2;r<=10;r++){let h=r>>1,k=r+1-h,S=Array(h+1).fill(0n);function dfs(ix,left,mask){if(!left){let l=Array.from({length:r+1},(_,i)=>r-i),b=0;for(let j=0;j<2*r+1;j++)if(mask>>j&1){if(j%2){l[j>>1]--;b++}else l[j>>1]++}S[b]+=fixed(l.filter(x=>x>0));ct++;return}for(let j=ix;j<2*r+1;j++)dfs(j+2,left-1,mask|1<<j)}dfs(0,h,0);for(let b=0;b<=h;b++)if(S[b]!==2n**BigInt(h*k-b)*skew(h,k,b))throw Error("mismatch");console.log(r,S.map(String))}console.log(ct)
```

Primary domino correspondence: [Berenstein–Kirillov](https://arxiv.org/abs/q-alg/9709010); prior source S9 staircase issue. This is a real complementary Ferrers/quotient structure crossing domino tableaux and run-resolved boundary repairs; no claim about tournament equivalence.
