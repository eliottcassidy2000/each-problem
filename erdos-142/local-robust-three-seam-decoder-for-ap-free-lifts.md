# AP-free three-seam tomography has a local, stable decoder

Take three physical seams M,M+h,M+2h with h>0, on the common no-wrap chart: all sites have old residue x≥4h and lie in one of the three lanes x+iM, 0≤i≤2. The first two projections are injective; retain multiplicities at the third. Center the second and third residues by adding h and 2h respectively. For two AP-free physical sets P,P' in this chart let E₁,E₂ be the support discrepancies at the first two centered reads, and E₃ the number of positions whose third multiplicities differ. Then
```
|P△P'| ≤ 306 E₁+288 E₂+8 E₃ .
```
When the first two reads coincide, the actual decoder for the optional transpositions uses only two adjacent third-read cells on each rail. No condition of near-extremality is needed. Consequently even *approximate* agreement of two extra reads to o(s) cells cannot produce a positive entropy rate in a family with the same s-site first support. This is an obstruction to one possible route to a lower bound on same-support multiplicity, not a proof of either signed mean.

## A local sign read for the domino slots

Use the [two-seam forced-flux ledger](https://github.com/eliottcassidy2000/each-problem/commit/a66cdeea30a96429a368ee13a4be8d11323098db). The canonical baseline P₀ uses all forced moves, and stays at every remaining site; it need not be AP-free. The actual lift changes only by optional neighboring transpositions on remaining rail sites. Let a_j∈{0,1} tell whether there is an optional domino starting at index j on a rail (one index step is h). Let D_j be the actual centered third histogram minus the baseline third histogram. A domino replaces outputs at j,j+1 by j−1,j+2, so
```
D_j+D_(j+1)=a_(j−2)−2a_j+a_(j+2).
```
If a_j=0 the sum is nonnegative. If a_j=1 the other two indicators cannot both be 1, because three domino starts j−2,j,j+2 would be a literal AP of old physical sites in lane 0. Thus a_j=1 iff D_j+D_(j+1)<0. In particular discrepancies in at most E of the D cells can change at most 2E domino decisions. This strengthens [ordinary Vandermonde tomography](https://github.com/eliottcassidy2000/each-problem/commit/800ade5d14a889dbcfa4ffc7a43383a6b9ef262e): finite support is sufficient for injectivity but AP-freeness makes the inverse local. Without AP-freeness a long alternating string of domino starts can hide almost all of its change away from boundary cells.

## Stable baseline without knowing that the first reads agree

Write F_j,F'_j for the two prefix fluxes on any one rail, which belong to {−1,0,1}. The difference F−F' changes only where A−B and A'−B' differ, with A,B the binary first and centered second reads. Suppose F_j−F'_j>0 is constant on nine consecutive cuts. At each cut either F=1 or F'=−1. The indices with F=1 are an AP-free set: they are old lane-0 inputs of P. The indices with F'=−1 are also AP-free: shifted by one, they are old lane-2 inputs of P'. But two AP-free subsets cannot cover nine consecutive integers. To check this finite fact, assign one covering color to each position and test the 512 binary words of length 9; all contain a monochromatic 3-AP, as the replay below shows. For a negative flux difference exchange P and P'. Therefore any nonzero flux difference at j requires a change of first-minus-second occupancy discrepancy at one of j+1,…,j+8. Summing over all rails, the number of different flux cells is at most 8(E₁+E₂).

A baseline source lane uses at most its original occupancy and the two incident cuts. Thus the number B₀ of source positions with distinct baseline lane or occupancy is at most E₁+16(E₁+E₂). Changing one such source changes the baseline third histogram in at most two positions. After baseline subtraction, D differs in at most E₃+2B₀ positions. The sign rule therefore gives at most 2(E₃+2B₀) differing domino decisions. Each such decision toggles at most four physical sites in a comparison of lifts; a distinct baseline source costs at most two physical sites. Hence the total is at most 2B₀+8(E₃+2B₀)=18B₀+8E₃, giving the bound.

For an entire bank on the same first support S of size s, compare all lifts to one reference. If their centered second supports and third histograms differ from its reads by o(s) positions, their lane words are at Hamming distance o(s) from the reference. The ternary Hamming-volume bound Σ_(j≤o(s)) binom(s,j)2^j=2^o(s) proves the entropy claim. This says what a search for a large same-support family must change: at least one of the extra seam reads must move macroscopically. It does not bound the number of such macroscopic second or third supports for actual extremizers, or solve the [fixed-length Erdős #142 problem](https://github.com/0thernes/erdos-142-frontier-dossier).

Archive lenses: [rainbow progression leaves](https://github.com/eliottcassidy2000/math/commit/9af02ec8077156eb1944b99daca203e0b9767a4a) makes a monochromatic local word into the obstruction; [switching-group shattering](https://github.com/eliottcassidy2000/math/commit/a71f5277b2bd7e1090b998e70cd3833fcd1096aa) distinguishes independent switch freedom from a fixed observer; [exact three-lane join](https://github.com/eliottcassidy2000/math/commit/8da57d03e498f4e3dc12492eb14312f88bfbe8c4) motivates retaining the physical middle lane.

The replay includes the 512 binary Ramsey checks, 3,357 local read checks, and 69,378 pairs of toy physical boards; the above argument gives the general theorem.

```js
const assert=x=>{if(!x)throw Error('decoder')};
function apfree(S){const s=new Set(S);for(const a of S)for(const b of S)if(a<b&&s.has(2*b-a))return false;return true;}
let ramsey=0;for(let x=0;x<512;x++){const C=[[],[]];for(let i=0;i<9;i++)C[x>>i&1].push(i);if(C.every(apfree))ramsey++;}
assert(ramsey===0);
const M=9,h=1,K=M+3,data=[];let local=0,pairs=0;
for(let code=0;code<4**5;code++){
 const lanes=Array(M).fill(-1),S=[];
 for(let j=0;j<5;j++){const d=code>>2*j&3;if(d){const i=j+4;lanes[i]=d-1;S.push(i+(d-1)*M);}}
 if(!apfree(S))continue;
 const A=Array(K).fill(0),B=A.slice(),C=A.slice();
 lanes.forEach((v,x)=>{if(v>=0){A[x]++;B[x+(1-v)]++;C[x+2*(1-v)]++;}});
 if(B.some(b=>b>1))continue;
 let f=0;const F=A.map((x,i)=>f+=x-B[i]),D=C.slice(),starts=A.slice().fill(0);
 for(let x=0;x<M;x++)if(A[x]){
  const slot=F[x]===1?0:F[x-1]===-1?2:1;
  D[x+2*(1-slot)]--;
  starts[x]=slot===1&&lanes[x]===0?1:0;
 }
 for(let x=0;x<M;x++){assert(Number(D[x]+D[x+1]<0)===starts[x]);local++;}
 data.push({S,A,B,C,F});
}
const diff=(X,Y)=>X.reduce((n,x,i)=>n+(x!==Y[i]),0);
for(let i=0;i<data.length;i++)for(let j=0;j<i;j++){
 const a=data[i],b=data[j],E1=diff(a.A,b.A),E2=diff(a.B,b.B),E3=diff(a.C,b.C),F=diff(a.F,b.F);
 assert(F<=8*(E1+E2));
 const x=new Set(a.S),y=new Set(b.S),d=[...x].filter(u=>!y.has(u)).length+[...y].filter(u=>!x.has(u)).length;
 assert(d<=306*E1+288*E2+8*E3);pairs++;
}
console.log({ramseyChecks:512,boards:data.length,local,pairs});
```
