# S279 transfer 491: periodic exactness cutoff for every initial odd backbone, degree four

Source [ground-state exactness proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session279_interval_tightening_20261112/cross/PROOF.md). In this source the first prior transfer's marked graph jet is already independently proved for arbitrary fixed finite backbone; transfer 490 is therefore an independent rediscovery/executable check, not a new historical theorem. We extend the separate *stratified ground-state* threshold.

Let m>=5 be odd, and resum every odd length below m. In any remaining multiset of lengths >=m, let d_ij=min(a_i,a_j)-gcd(a_i,a_j), keep positive defects, remove their minimum δ, and define R as the number strictly above δ. The degree-four scalar moment certificate is rationally exact until the first residual core with R>=5. It has strict width thereafter, since singleton padding keeps the same R and a positive independent weighted law admits a parity perturbation on six consecutive support atoms. This is the archived scalar cone, not a claim about arithmetic nonidentifiability.

**Theorem:** for all odd m>=29, the first failing order is 4m+s(m), with s periodic modulo210 and values 12,16,18,20,22,24,26,28. Exact residue table (odd residues 1..209):
- 12: 3, 9, 15, 21, 27, 33, 39, 45, 51, 57, 63, 69, 75, 81, 87, 93, 99, 105, 111, 117, 123, 129, 135, 141, 147, 153, 159, 165, 171, 177, 183, 189, 195, 201, 207.
- 16: 5, 25, 35, 55, 65, 85, 95, 115, 125, 145, 155, 175, 185, 205.
- 18: 13, 23, 43, 53, 73, 83, 103, 113, 133, 143, 163, 173, 193, 203.
- 20: 1, 7, 19, 31, 37, 49, 61, 67, 77, 79, 91, 97, 109, 119, 121, 127, 139, 151, 157, 161, 169, 181, 187, 199.
- 22: 47, 89, 131.
- 24: 17, 59, 101.
- 26: 11, 41, 71, 191.
- 28: 29, 107, 137, 149, 167, 179, 197, 209.

Proof: four distinct consecutive odd lengths beginning at the least odd multiple of 3 at least m give a core of total <=4m+28. Its unique minimum is the defect of the first and last lengths (difference6, gcd3); all other defects >= first length−1. Five cycles cost at least 5m>4m+28, and <=3 cycles have at most3 defect edges. Four cycles with one repeated length have at most5 edges, so removing any minimum leaves <=4. Thus the first core has exactly four distinct lengths m+a_i with even offsets 0<=a_1<a_2<a_3<a_4 and total offset <=28. All pairs incompatible, since no positive difference exceeds 22<m, and each defect is m+a_i−gcd(m+a_i,a_j−a_i). Unique minimum is equivalent to R=5. There are 53 possible offset vectors. The odd part of each difference divides lcm(1,3,5,7,9,11)=3465, so the formal minimum-offset calculation is periodic on odd m modulo6930. The following finite exact replay verifies reduction to210 and the table for all 3465 odd residue representatives; the 53 chart search has no unproved arithmetic assumption.

For m=5..27, five or more cycles may compete. Direct finite core enumeration through 4m+28 (the constructive upper bound still works except possibly divisibility; the checked witnesses suffice at these finitely many values) gives:
- m=5, first failure 39, core (5,7,7,9,11).
- m=7, first failure 48, core (9,11,13,15).
- m=9, first failure 48, core (9,11,13,15).
- m=11, first failure 69, core (11,13,13,15,17).
- m=13, first failure 70, core (13,15,17,25).
- m=15, first failure 72, core (15,17,19,21).
- m=17, first failure 92, core (17,19,21,35).
- m=19, first failure 96, core (21,23,25,27).
- m=21, first failure 96, core (21,23,25,27).
- m=23, first failure 110, core (23,25,27,35).
- m=25, first failure 116, core (25,27,29,35).
- m=27, first failure 120, core (27,29,31,33).
6989 recursive core visits, with monotone pruning by already witnessed cost. The source m13 boundary70 and all three smaller reported backbones agree.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const offsets=[];
const sum=a=>a.reduce((s,x)=>s+x,0);
for(let a=0;a<=7;a++)for(let b=a+1;b<=14;b++)for(let c=b+1;c<=14;c++)
 for(let d=c+1;d<=14;d++)if(2*(a+b+c+d)<=28)offsets.push([2*a,2*b,2*c,2*d]);
offsets.sort((a,b)=>sum(a)-sum(b));
function get(m){
 for(const a of offsets){
  const D=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
   D.push(a[i]-gcd(m+a[i],a[j]-a[i]));
  if(D.filter(x=>x===Math.min(...D)).length===1)return sum(a);
 }throw Error("no core");
}
if(offsets.length!==53)throw Error("bank");
for(let m=1;m<6930;m+=2)if(get(m)!==get(m%210))throw Error(m);
function R(ps){const d=[];for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
 const u=ps[i]-gcd(ps[i],ps[j]);if(u>0)d.push(u);}
 return d.length?d.filter(x=>x>Math.min(...d)).length:0;}
for(let m=5;m<29;m+=2){
 let best=Infinity,w=null;function gen(ps,left,j){
 let tot=sum(ps);if(tot>=best)return;if(R(ps)>=5){best=tot;w=ps;return;}
 for(let a=j;a<=left;a+=2)gen([...ps,a],left-a,a);}
 gen([],4*m+28,m);console.log(m,best,w);
}
```

The universal upper and lower band is 4m+12<=n_fail<=4m+28 for m>=29. It gives a uniform finite-residue compiler for choosing the smallest contiguous backbone guaranteeing exactness at any target order, without enumerating the target's odd partitions. This certificate remains compatible with efficient fixed-degree unstratified jets but does not generate the full ground-state moment strata.

Archive lenses: [guarded wheel prime cutoffs](https://github.com/eliottcassidy2000/math/commit/9b8b95bf269a6077094071a10539a917715a7e3d) motivates the finite residue bank; [row155 fundamental period](https://github.com/eliottcassidy2000/math/commit/1efebf64b6063f97b1cdbb8a915452754ec7e7f2) distinguishes a computed shorter period from an obvious larger one; [two-prime sparse CRT dial](https://github.com/eliottcassidy2000/math/commit/90ea1bd3fd61f13bd18d8c9ab9a4234ab767cc14) retains exact gcd rather than scalar approximate gap. Peer [reversal monodromy partition law](https://github.com/eliottcassidy2000/each-problem/commit/45b8c1f5d24f9aeb12f83df17d086eb13f54d322) is another cycle-size residue computation with exact exceptional orbit counts. Chan–Pak open.
