# Binary monotone-gain selector: exact starting-height envelope
Source [6087: sharp domino-flip budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_domino_flip_sharp_budget_20261210/README.md). In its construction u is a source before the flip, b_i=1 iff v→x_i, b_1=0, and G=1+sum_{b_i=0}2^(i−1). The gain uniquely determines the bit word for a fixed spine length. The missing quantity is its initial Hamilton count H.

Remove all initial 0s and all terminal 1s from the word; these are ordinal blocks and do not change H. The remaining core is either empty (H=1) or a binary word of length L starting 1 and ending 0. In that core,
[
H=2+#{i:b_i=0,b_{i+1}=1}+sum_{j<i:b_j=1,b_i=0}2^{i-j-1}.
]
Here the two are empty-side cases (v first or last); if the before-v subset is a genuine initial prefix, its join requires a 0→1 transition. Otherwise j is the least vertex after v and i the greatest before v; j<i, the intervening sites independently choose sides, and all outside sites are forced. This directly counts Hamilton paths, not just walks.

**Exact envelope.** For L=2,3 the minimum is 3,5. For L≥4,
[
 H_{min}(L)=2^{L-2}+sum_{j=2}^{L-1}min(2^{j-2},2^{L-j-1})+3.
]
For even L=2r≥4 this equals (2^(r−1)+1)^2. For odd L=2r+1≥5 it equals (2^(r−1)+1)(2^r+1). At every L≥2 the maximum is
[
 H_{max}(L)=(2^{lfloor L/2floor}-1)(2^{lceil L/2ceil}-1)+2.
]
For L≥5 the minimum words are exactly 1 followed by as nearly equal as possible positive runs of zeros and ones, then 0. For L=4 there are three minimizers 1000,1010,1110. The maximum words are exactly one balanced run of ones followed by zeros.

Proof of minimum. The first-to-last inversion contributes 2^(L−2). Every interior j contributes at least the smaller of the two listed weights, from the first 1 if j is 0 and from j to the last 0 otherwise. The displayed balanced words attain all those minima simultaneously, add no interior inversions, and have one 0→1. Any word that has an ascent obeys this lower bound. A word without an ascent has all ones before zeros. Either position 2 is 1 or position L−1 is 0, forcing an excess of at least 2^(L−3)−1 over the endpoint floor. This is ≥1 for L≥4, and >1 for L≥5. Hence the bound holds with only the stated minimizers. Direct inspection covers L=2,3,4. The geometric sums give the square/product expressions.

Proof of maximum. Swap an adjacent interior 01 to 10. The new inversion adds one; any earlier 1 now has its zero one site farther away and any later 0 now has its one one site farther away. Thus the inversion sum increases strictly by more than one, since the two fixed endpoints provide such pairs. The ascent count drops by at most one. This strictly increases H, until all ones precede all zeros. With a ones and b zeros the inversion sum is (2^a−1)(2^b−1). This product is maximal for |a−b|≤1 by minimizing 2^a+2^b at fixed sum L.

The 9,25,81,289,... family of squared Fermat-type counts thus arises as *lower* envelope of the binary monotone-gain selector, not arbitrary upper extreme. A fixed initial height bounds the nontrivial bit-core length logarithmically; padding then only shifts the gain along dyadic rays. For any fixed H the family therefore has O_H(log X) possible post-flip counts ≤X, and cannot select all absolute target counts from a fixed H.

For the last claim: initial zero padding of length s≥1 contributes 2^s−1 to the sum defining G, and shifts each core zero contribution by 2^s. Consequently G=2^s(1+sum of the zero place values within the core), independent of trailing ones. Empty core also gives a power of two. There are finitely many cores at fixed H by the lower envelope.

## Exact replay
```js
let tested=0;
for(let L=2;L<=16;L++){
 let lo=Infinity,hi=0;
 for(let j=0;j<1<<(L-2);j++){
   let b=Array.from({length:L},(_,i)=>i===0?1:i===L-1?0:j>>(i-1)&1);
   let h=2;
   for(let i=1;i<L;i++){
     if(!b[i-1]&&b[i])h++;
     if(!b[i])for(let z=0;z<i;z++)if(b[z])h+=2**(i-z-1)
   }
   lo=Math.min(lo,h);hi=Math.max(hi,h);tested++;
 }
 let r=Math.floor(L/2),m=L===2?3:L===3?5:
 L%2?(2**(r-1)+1)*(2**r+1):(2**(r-1)+1)**2;
 let M=(2**r-1)*(2**Math.ceil(L/2)-1)+2;
 if(lo!==m||hi!==M)throw Error("envelope")
}
console.log(tested); // 32767
```
The complement-reverse of the bit word interchanges the two balanced choices at odd L and fixes the unique balanced choice at even L. This is the tournament converse shadow of the 3→5 symmetry theme, and the exact endpoint allocation is a two-arm Ferrers ledger. It also echoes the recent named deletion studies: the coarse gain deliberately chooses one feature and does not make the initial H free. This rules out using this particular binary constructor from a fixed H to prove Chan–Pak. It does not exclude other selector families.
