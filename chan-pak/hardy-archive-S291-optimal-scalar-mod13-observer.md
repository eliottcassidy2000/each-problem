# S291: optimal finite scalar observation code of the twelve paired ports

Source [S291 paired port proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md), [exact difference matrix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json). The archive proved injectivity of integer scalars at m>=3 and coefficient vectors modulo13. Here we price scalar reads themselves, including erasure/error resistance.

Take word e in {0,1}^12. Reading the formal aggregate F_e(m) modulo p differs by the known baseline from sum_i e_i Δ_i(m). For p>=5 the observable is periodic on m modulo p−1. For 2 and 3, m>=1 suffices to avoid the zero-base 0^0 issue; period p−1 thereafter. Since all differences vanish m=1, the 13 bank has only 11 useful length residues 2..12. We use distinct lengths modulo12, a fixed nonadaptive read bank. Repeating physical measurements with independent noise is a different model.

**Exact finite result:** smallest prime allowing recovery from ANY number of scalar length reads is 13. For p=2,3,5,7,11,13 the complete scalar tables have respectively 1,3,115,2944,3136,4096 distinct rows. At 13, minimum fixed-bank sizes for minimum Hamming distance d=1,2,3,4,5 are respectively 5,6,8,9,11. Numbers of minimum banks attaining those distances: 225,8,65,4,1. Full bank has minimum distance 5; no higher distance is possible with distinct length residues. Consequently clean reads need five, one erasure six, one erroneous field symbol eight, one error plus one erasure nine, two errors all eleven. These are exact fixed-bank bounds, not adaptive query lower bounds; errors may change a symbol arbitrarily in F13.

Examples for d=1 (2,3,4,5,7); d=2 (2,3,4,5,10,11); d=3 (2,3,4,5,6,7,8,9); d=4 (2,4,5,6,7,8,10,11,12). These are modulo 12 classes, so any positive physical length of that class gives the same scalar residue (no claim of physical aggregate tournament).

Certificate: every difference e−e' in {-1,0,1}^12 occurs, and conversely. Enumerate 3^12−1 signed words, turn each evaluation into the 11-bit support mask of its nonzero coordinates. There are exactly 758 distinct nonzero masks, zero never occurs. The minimum distance for a bank mask W is min_S popcount(S&W). Exhaust all 2047 nonempty masks W. Distance histogram (d,count) = (0,812),(1,731),(2,372),(3,116),(4,15),(5,1). The direct exact computation below uses the source receipt's D matrix, not any assumption about random code capacity.

```js
const B=[1,2,3,4,6,8,9,12];
// D = paired_difference_matrix in linked receipt.json.
function pow(a,n,p){let x=1;while(n--)x=x*a%p;return x}
function cols(p,ms){return Array.from({length:12},(_,i)=>ms.map(m=>
 (D.reduce((x,r,k)=>x+r[i]*pow(B[k],m,p),0)%p+p)%p))}
for(const p of [2,3,5,7,11,13]){
 const c=cols(p,Array.from({length:p-1},(_,i)=>i+1)),seen=new Set();
 for(let w=0;w<4096;w++)seen.add(c[0].map((_,j)=>c.reduce((x,a,i)=>x+((w>>i&1)?a[j]:0),0)%p).join(','));
 console.log(p,seen.size);
}
const c=cols(13,Array.from({length:11},(_,i)=>i+2)),sup=new Set();
function visit(i,v,used){
 if(i===12){if(!used)return;let m=v.reduce((x,a,j)=>x+((a%13!==0)?1<<j:0),0);if(!m)throw 'collision';sup.add(m);return}
 for(let s=-1;s<=1;s++)visit(i+1,v.map((a,j)=>a+s*c[i][j]),used||s!==0);
}
visit(0,Array(11).fill(0),false);
const pc=x=>x.toString(2).replace(/0/g,'').length;
let best={},hist={};
for(let w=1;w<2048;w++){
 let d=11;for(let s of sup)d=Math.min(d,pc(s&w));
 hist[d]=(hist[d]||0)+1;
 let n=pc(w);if(!best[d]||n<best[d][0])best[d]=[n,1];else if(n===best[d][0])best[d][1]++;
}
console.log(sup.size,hist,best);
```

Three historical bridges: S215 finite Hamming reliability versus physical boundary, S287 isolated p-adic blind phase, S290 inverse observer error tariff. Hadamard's S5955 conductor selection distinguishes removing redundant reads from restoring information; this finite alphabet has a different sharp rank-distance profile. The 24 coordinates still do not secretly form Golay; the scalar code is 4096 words over F13, and its minimum distance is5 on11 distinct reads, not 8 on24 binary coordinates. No physical sum gadget or Chan–Pak proof.
