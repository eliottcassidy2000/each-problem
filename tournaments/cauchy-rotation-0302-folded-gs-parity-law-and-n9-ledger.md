# S8: folded grid-symmetry clock — exact odd/even correspondence and n9 kernel ledger

Source [opus Mar6 S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6) established five n8 SC+SF classes, H max conjecture failure, GS counts37..39. The preceding [rotation301](https://github.com/eliottcassidy2000/each-problem/commit/9aa4124670db69e7c1052c322f9bf7adf27b1a40) independently recovers the census and extends it to n9 (58 classes). We now explain the precise odd/even folded correspondence, calculate the universal marked maximum through four pairs and the n9 GS ledger.

## The folded model

A grid-symmetric fixed-backbone tiling corresponds to a Hamilton path (up to Aut(T)) reversed by an anti-automorphism tau. Necessarily tau is an involution (since its action on the whole path is reversal), and it has at most one fixed vertex. For n=2m it consists of m pairs; for n=2m+1 it consists of m pairs and one fixed vertex c. A path reversed by tau is uniquely described by the first half: an ordering of the m pairs and a choice of one vertex from each. Paths are valid iff every arc within this half is forward and the last vertex points to its mate (even n), or to c (odd n). The reflected half automatically works by anti-invariance. Each pair has exactly one central-eligible vertex, label it +, other −. This description is exact, not a relaxation.

For distinct pairs i,j, two binary bits determine the entire cross-board: a=A(i+,j+), b=A(i+,j−)=A(j+,i−). The transition matrix from pair i to pair j is
K_ij=[[a,b],[1−b,1−a]], K_ji=[[1−a,b],[1−b,a]].
Thus the exact marked symmetric Hamilton count is
F(tau)=sum_{orders i_1..i_m} (1,1) K_(i_1,i_2)...K_(i_(m-1),i_m) (1,0)^t.
In the even case + is selected by the internal pair arc. In the odd case + is selected by the two center arcs; internal pair arcs are irrelevant. Every choice of the m(m−1) cross-board bits is realizable in BOTH cases. Consequently the whole distribution of F on normalized pair charts is identical at orders 2m and 2m+1, exactly, and all possible F values and maximal values agree. The odd case simply has 2^m independent extra pair bits invisible to F.

In the sum/difference basis u=(1,1),v=(1,-1), K becomes [[1,a-b],[a+b-1,0]]. Exactly one of the off-diagonal entries is ±1, the other zero. So a binary cross-board is a genuinely signed two-state transport, not a scalar triangle count. Reversal exchanges and negates the two off-diagonal entries. This connects the mod2 two-leg/one-center recursive tiling to the S5 transfer clock and the archive's halves/evens/odds correspondence.

## Intrinsic quotient and parity

Let A=Aut(T), G all automorphisms and anti-automorphisms when SC. A has odd order: if it had even order, an involution would swap two vertices, contrary to their directed edge. Thus Sylow-2 subgroups of G have order2; all anti-involutions are conjugate under A (G=A union A tau, and conjugation by tau fixes tau). The number of anti-involutions is |A|/|C_A(tau)|. Each symmetric Hamilton path determines its reversing permutation uniquely. The Aut action on labelled paths is free. Thus
GS(T)= F(tau)/|C_A(tau)|.
The ordinary Hamilton count is odd by Rédei's parity theorem. Acting on Hamilton paths by reverse followed by tau is an involution, whose fixed configurations are the symmetric paths counted by F; hence F odd, and so GS odd. These formulas characterize the exact correction for nonrigid classes, instead of dividing by the wrong group order or simply assuming GS is 3^floor((n−2)/2).

## Whole marked chart distribution through m=4

Evaluate the transition DP on pair subsets, ending with +. Each normalized chart one of 2^(m(m−1)) equally weighted boards. The mean is m!: the expectation of K along a fixed order is the product of independent mean matrices (each entry1/2); the expected summand equals1. Exact results:
- m=1, maximum 1, histogram {"1":1}, first max cross-mask 0.
- m=2, maximum 3, histogram {"1":2,"3":2}, first max cross-mask 0.
- m=3, maximum 9, histogram {"1":6,"3":8,"5":12,"7":24,"9":14}, first max cross-mask 2.
- m=4, maximum 39, histogram {"1":24,"3":40,"5":72,"7":96,"9":152,"11":72,"13":120,"15":200,"17":168,"19":360,"21":184,"23":360,"25":360,"27":264,"29":408,"31":408,"33":416,"35":192,"37":144,"39":56}, first max cross-mask 14.
Hence GS<=39 for EVERY SC tournament of orders 8 and9, not just their kernel; no bound past m4 is assumed. Marked maxima 1,3,9,39 demonstrate where the 3-power pattern breaks, on both parity shores.

## Kernel ledger

Use rotation301's exact representatives; enumerate all anti-involutions by pairing vertices, and the half-transversals by path DP or DFS. Aut count by degree-preserving partial bijections. The n8 rows (H,F for one anti-involution,GS,|Aut|):
- H=641, F=37, GS=37, |Aut|=1, anti-involutions=1, full pair mask=175568039
- H=637, F=39, GS=39, |Aut|=1, anti-involutions=1, full pair mask=200108005
- H=621, F=39, GS=39, |Aut|=3, anti-involutions=3, full pair mask=191690925
- H=657, F=37, GS=37, |Aut|=1, anti-involutions=1, full pair mask=190741173
- H=653, F=37, GS=37, |Aut|=1, anti-involutions=1, full pair mask=249459635
At n9 all 58 kernel classes rigid and each has unique anti-involution. GS histogram exactly
`21:2,23:2,25:4,27:1,29:5,31:8,33:6,35:14,37:14,39:2`.
Two attain marked maximum39. The n9 kernel GS=27 prediction is true at precisely one of 58, not universally. The complete H,GS and representative mask list:
- 3029, 37, 44404693351
- 3105, 35, 64271781749
- 3007, 39, 67879997263
- 3007, 35, 61457931211
- 2749, 35, 65715955507
- 2577, 31, 48418574257
- 2879, 31, 50566057905
- 1729, 29, 48946666809
- 2569, 29, 51094150457
- 2847, 33, 48552775605
- 3083, 37, 50700259253
- 2319, 25, 63870643547
- 1151, 25, 63887420763
- 2271, 21, 64116943207
- 1035, 21, 64385378663
- 2991, 37, 49218563495
- 3059, 37, 50959850965
- 3023, 37, 46250252743
- 2731, 33, 63702225767
- 3043, 35, 46648251859
- 2625, 37, 65732925259
- 2715, 29, 63861666663
- 2995, 35, 67871635727
- 3051, 37, 48938744135
- 3075, 35, 51077897571
- 2807, 35, 67745147813
- 2765, 35, 66125756717
- 3031, 35, 68273240365
- 2101, 31, 61708950961
- 2821, 31, 63856434609
- 2855, 35, 62254599993
- 3081, 37, 48711070599
- 2853, 33, 48409535383
- 3047, 37, 46962765101
- 2629, 37, 63861013405
- 3005, 35, 46413571415
- 3051, 33, 67900528919
- 2995, 39, 64142814517
- 2831, 33, 61814527339
- 3019, 37, 67997459257
- 2793, 37, 44409079699
- 3049, 37, 46556563347
- 2045, 33, 44937172251
- 2725, 35, 45078913997
- 3051, 29, 46815627123
- 2333, 25, 63719334765
- 1107, 25, 63719859053
- 3031, 35, 62254605625
- 3027, 37, 65626878781
- 2593, 31, 51132018459
- 2467, 27, 48967499113
- 1065, 23, 44805705095
- 2309, 23, 44806229383
- 2595, 35, 51082005457
- 2447, 29, 65627529059
- 2807, 31, 51081178521
- 2547, 31, 51081170841
- 2853, 31, 51097948057

Reproducible quotient ledger:
```js
function gsLedger(n,b){
let E=n*(n-1)/2,pi=Array.from({length:n},()=>Array(n)),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pi[i][j]=pi[j][i]=2**q++;
const A=(i,j)=>i===j?0:i<j?Math.floor(b/pi[i][j])%2:1-Math.floor(b/pi[i][j])%2;
const d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>A(i,j)).reduce((a,b)=>a+b,0));
let p=Array(n).fill(-1),aut=0,taken=0;
function autrec(k){if(k===n){aut++;return}for(let i=0;i<n;i++)if(!(taken>>i&1)&&d[i]===d[k]&&Array.from({length:k},(_,j)=>A(j,k)===A(p[j],i)).every(Boolean)){p[k]=i;taken|=1<<i;autrec(k+1);taken^=1<<i}}
autrec(0);let anti=0,total=0,m=(n>>1),t=Array(n).fill(-1);
function pairs(){let i=t.indexOf(-1);if(i<0){for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)if(A(j,k)===A(t[j],t[k]))return;anti++;
 let shores=[];let fixed=t.findIndex((v,j)=>v===j);for(let j=0;j<n;j++)if(j<t[j])shores.push([j,t[j]]);
 let count=0;function walk(mask,last){if(mask===(1<<m)-1){if(fixed<0?A(last,t[last]):A(last,fixed))count++;return}for(let j=0;j<m;j++)if(!(mask>>j&1))for(let v of shores[j])if(last<0||A(last,v))walk(mask|1<<j,v)}
 walk(0,-1);total+=count;return}
 for(let j=i+1;j<n;j++)if(t[j]<0){t[i]=j;t[j]=i;pairs();t[i]=t[j]=-1}}
 if(n%2){for(let i=0;i<n;i++){t[i]=i;pairs();t[i]=-1}}else pairs();
 return {aut,anti,total,GS:total/aut}
}
```
For whole-chart histogram, enumerate 2^(m(m−1)) cross bits, initialize dp[1<<i][2i+sign]=1, extend across unused pairs via K_ij, sum final DP entries with plus sign. All histogram masses above are exact. Cross-roots S8 GS-count anomaly, S274 pair centralizer, S299 signed transfer, and the odd/even lifted path seed S276. Peer [blueself clock score defect](https://github.com/eliottcassidy2000/each-problem/blob/f7d0b45b8e81c2bd2276c3255f8441dab8b35afa/research-index/math-transfer-0119-0121-blueself-clock-score-defect.md) distinguishes endpoint-free score defects; here the odd center adds independent pair bits that provably cannot affect this folded observer. No universal Hamilton optimum or Chan–Pak coverage claim.
