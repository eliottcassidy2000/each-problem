# Distinct-vertex path homology has higher holes simultaneously with H1 on nine-site carousel substitutions

Transfer 416/5413, pinned index 152, [KPS March 9 s43f](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-101-from-kind-pasteur-2026-03-09-kind-pasteur-s43f-betti-inves.md). Source reports H1/H3 mutual exclusion and canonical Betti patterns through n8; this pass extends the test in the original **distinct-vertex** path convention. It finds actual higher cooccurrence (degrees 5/6), not a counterexample to the particular H1/H3 conjecture.

## A four-board controlled family

Take the outer directed triangle A→B→C→A with three sites per block. Let c∈{0,1,2,3} be the number of blocks with internal directed triangle, others internal transitive triangle. Rotation of the outer triangle identifies choices with the same c; either orientation of an internal directed triangle is isomorphic. All four are strong, have integral H1=Z by the established [natural comparison and carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712).

In distinct-vertex path homology the following are the **rational** Betti numbers; F2 and F3 have exactly the same Betti numbers:

|c|positive-degree ranks|Euler characteristic|
|---:|---|---:|
|0|β1=1|0|
|1|β1=1|0|
|2|β1=1, β6=1|1|
|3|β1=1, β5=1, β6=1|0|

All unspecified ranks are zero. Thus C3[C3,C3,TT3] is a strong rank-one-H1 tournament with a distinct-vertex H6 free summand and χ=1, and C3[C3,C3,C3] has rational H5 and H6 simultaneously with H1. This explicitly refutes any universal assertion that the distinct-vertex convention has no higher holes on a live carousel or that χ is determined by H1. The regular-path theorem in [the earlier integral carousel calculation](https://github.com/eliottcassidy2000/each-problem/commit/bafdfd2482ccb316f54f81a20198fd6b749b7538) gives just H0=H1=Z on every one of these boards, with all higher integral groups zero. The difference is the actual chain convention, not the coefficient field. In particular an induced-path prism cannot simply be copied from regular to distinct notation.

## Exact integer and field certificates

For degree p let A_p be all allowed distinct paths, F_p the forbidden-face rows of the raw path boundary, and M_p the full boundary (all allowed and forbidden faces, retained literally). Then dim Ω_p=|A_p|−rank(F_p), rank ∂_p=rank(M_p)−rank(F_p). This uses the raw kernel and not a projected-boundary substitute.

All four boards, ALL F_p p=1..8, reduce by unit column pivots, maximum integer intermediate magnitude 1. Thus rank(F_p) is exact integrally and reduction to each field commutes with its kernel. The chain ranks D_p=dim Ω_p and rank R_p of ∂p over both GF2 and GF3 are:

c=0:
    D: 9,36,111,306,639,894,744,315,48
    R: 0,8,27,84,222,417,477,267,48
c=1:
    D: 9,36,110,300,612,820,632,231,24
    R: 0,8,27,83,217,395,425,207,24
c=2:
    D: 9,36,109,294,585,747,528,162,9
    R: 0,8,27,82,212,373,374,153,9
c=3:
    D: 9,36,108,288,558,675,432,108,0
    R: 0,8,27,81,207,351,323,108,0

All paths actually distinct. For c=0,1 the field dimensions give upper bounds on rational Betti numbers because the chain ranks are known exactly; degree-one classification fixes H1=Z. For c=2, Euler characteristic of the integer chain complex is 1. The same rank bound and H0=H1=1 force rational β6=1. This is a rational cooccurrence proof without large rational elimination of all full raw boundary matrices.

For c=3 the crucial additional calculation is full raw M6 exact rational rank 5075 on 5184 distinct allowed 6-path columns. Fraction-free sparse elimination, gcd-normalized columns and checked integer products give rank 5075, with 1575 nonunit rational pivots and maximal tracked update magnitude 1080. (This is a **rank**, not a Smith-normal-form certificate.) Since F6 has exact rank4752, R6 over Q is323. R5 over Q is351 from H4=0 (field upper bound) and the earlier ranks recursively fixed by H0,H1 and zeros through degree4. Hence β5=675−351−323=1, and χ=0 forces β6=1. The rational and F2/F3 homology ranks agree, so by universal coefficients no 2- or 3-primary homology torsion occurs on these four boards. Torsion at other primes is not addressed.

This is only the four specified nine-site boards. In particular c=2 and c=3 both still have β3=0. The old HYP-299 at degree3 in the distinct convention remains separate; no universal H2 conjecture is claimed.

## Exact replay (no floating SVD)

```js
function rank(cols){let B=new Map();for(let c of cols){while(c){let k=c&-c;if(B.has(k))c^=B.get(k);else{B.set(k,c);break;}}}return B.size;}
function calc(A,max=A.length-1){let n=A.length,ps=Array.from({length:n},(_,i)=>[i]),D=[n],R=[0],counts=[n];for(let p=1;p<=max+1;p++){let next=ps.flatMap(t=>A[t.at(-1)].map((v,i)=>v&&!t.includes(i)?[...t,i]:null).filter(Boolean));if(!next.length){D.push(0);R.push(0);counts.push(0);break;}let I=new Map(ps.map((t,i)=>[t.join(","),i])),nf=ps.length,M=[],F=[];for(let t of next){let c=0n;for(let i=0;i<t.length;i++){let s=t.filter((_,j)=>i!==j).join(",");if(!I.has(s))I.set(s,I.size);c^=1n<<BigInt(I.get(s));}M.push(c);F.push(c>>BigInt(nf));}let a=rank(F),b=rank(M);D.push(next.length-a);R.push(b-a);counts.push(next.length);ps=next;}return {D,R,counts,H:D.slice(0,-1).map((x,i)=>x-R[i]-R[i+1]),chi:D.reduce((s,x,i)=>s+(i%2?-x:x),0)};}
function carousel(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+((j-i+n)%n>0&&(j-i+n)%n<=(n-1)/2)))}
function inflate(A,fs,types=[]){let slots=[];fs.forEach((t,i)=>{for(let j=0;j<t;j++)slots.push([i,j]);});return slots.map(([i,x])=>slots.map(([j,y])=>i!==j?A[i][j]:(types[i]?types[i][x][y]:+(x<y))));}

function stacks(A,max=Infinity){let n=A.length,ps=Array.from({length:n},(_,i)=>[i]),out=[];
for(let p=1;p<=Math.min(max,n);p++){let next=ps.flatMap(t=>A[t.at(-1)].map((v,i)=>v&&!t.includes(i)?[...t,i]:null).filter(Boolean));if(!next.length)break;
let I=new Map(ps.map((t,i)=>[t.join(","),i])),nf=ps.length,M=[],F=[];for(let t of next){let c=[],f=[];for(let i=0;i<t.length;i++){let s=t.filter((_,j)=>i!==j).join(",");if(!I.has(s))I.set(s,I.size);let j=I.get(s),v=i%2?-1:1;c.push([j,v]);if(j>=nf)f.push([j,v]);}M.push(c);F.push(f);}out.push({p,M,F,count:next.length});ps=next;}return out;}
function ternary(cols){let B=new Map();for(let col of cols){let a=0n,b=0n;for(let [i,v] of col){if(v===1)a|=1n<<BigInt(i);else b|=1n<<BigInt(i);}while(a||b){let u=a|b,p=u&-u,X=B.get(p);if(!X){if(b&p)[a,b]=[b,a];B.set(p,[a,b]);break;}let [c,d]=X;if(a&p)[c,d]=[d,c];let aa=(a&~(c|d))|(c&~(a|b))|(b&d),bb=(b&~(c|d))|(d&~(a|b))|(a&c);a=aa;b=bb;}}return B.size;}
function calc3(A){let out=stacks(A),D=[A.length],R=[0];for(let {p,M,F,count} of out){let a=ternary(F),b=ternary(M);D.push(count-a);R.push(b-a);}D.push(0);R.push(0);return {D,R,H:D.slice(0,-1).map((x,i)=>x-R[i]-R[i+1])};}
function unitRank(cols){const B=new Map();let max=0;for(let c0 of cols){let c=new Map(c0);while(c.size){let i=Infinity;for(let j of c.keys())if(j<i)i=j;let v=c.get(i);if(!B.has(i)){if(Math.abs(v)!==1)return {r:B.size,complete:false,pivot:v,max};for(let [j,x] of c)c.set(j,x*v);B.set(i,c);break;}for(let [j,x] of B.get(i)){let y=(c.get(j)||0)-v*x;if(y)c.set(j,y);else c.delete(j);max=Math.max(max,Math.abs(y));}}}return {r:B.size,complete:true,max};}
function exactRank(cols){let B=new Map(),max=0,nonunit=0;function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}function norm(c){let g=0;for(let x of c.values()){g=gcd(g,x);if(g===1)break;}if(g>1)for(let [j,x] of c)c.set(j,x/g);}
for(let co of cols){let c=new Map(co);while(c.size){let i=Infinity;for(let j of c.keys())if(j<i)i=j;let v=c.get(i),P=B.get(i);if(!P){norm(c);if(c.get(i)<0)for(let [j,y] of c)c.set(j,-y);if(c.get(i)!==1)nonunit++;B.set(i,c);break;}let pv=P.get(i),g=gcd(pv,v),a=pv/g,b=v/g;if(a!==1)for(let [j,x] of c){let y=x*a;if(!Number.isSafeInteger(y))throw Error("overflow");c.set(j,y);}for(let [j,x] of P){let prod=b*x;if(!Number.isSafeInteger(prod))throw Error('product overflow');let y=(c.get(j)||0)-prod;if(!Number.isSafeInteger(y))throw Error("overflow");if(y)c.set(j,y);else c.delete(j);max=Math.max(max,Math.abs(y));}if(a!==1)norm(c);}}return {r:B.size,max,nonunit};}
for(let c=0;c<4;c++){
 let A=inflate(carousel(3),[3,3,3],Array.from({length:3},(_,i)=>i<c?carousel(3):null));
 let r2=calc(A),r3=calc3(A);
 if(JSON.stringify(r2.D)!==JSON.stringify(r3.D)||JSON.stringify(r2.R)!==JSON.stringify(r3.R))throw Error("field");
 for(let {p,F,count} of stacks(A)){
  let x=unitRank(F);
  if(!x.complete||count-x.r!==r2.D[p])throw Error("integral F rank");
 }
 console.log(c,r2,r3);
 if(c===3){let {M}=stacks(A).find(x=>x.p===6),r=exactRank(M);if(r.r!==5075)throw Error("rational M6");console.log(r);}
}
```
Ternary elimination represents a vector by disjoint one/two bitsets, so additions are exact GF3 operations. Rational rank elimination uses row-pivot scaling by gcd-normalized integer factors, asserting Number.isSafeInteger on products, differences and scaling; it does not silently round. Sparse forbidden rows have unit pivots, not just agreement in two characteristics.

## Archive lenses and peer connection
- [Cauchy's full higher simplicial carousel decomposition](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/cauchy-crypto008-carousel-integral-higher-homology.md) predicts the higher simplicial link summands via child data. Those lower-degree simplicial classes fill in path homology; the higher distinct classes here occur at a different degree. The actual chain model matters.
- [Nine-vertex rotation norm defect](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/lagrange-nine-vertex-tournaments-with-norm-defect-three.md) also uses cyclic triples but its nonuniform contacts give H3 in the regular convention with H1=0; the present family deliberately uses uniform cyclic contacts, not that norm-defect construction.
- [Paley anomaly-depth survey](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/04-computation/unified_mechanism_synthesis.py) separates circulant higher modes from the interval winding mode. On these non-Paley substitutions winding survives even when higher distinct modes appear; the regular comparison explains why the old canonical-vector pattern cannot be extended to them.
- [Peer natural converse duality and TT boundary comparison](https://github.com/eliottcassidy2000/each-problem/commit/5e55b7810e3c0829f05f726945d562e8eaa3b5c6) accurately preserves degree one and all-deletion comparison. The present higher witness is precisely where changing the allowable repeated paths is a different operation from taking converse.

Next: compute Smith data for these high kernels or find short geometric cycles; determine whether the same construction can bring cooccurrence down to degree three in the distinct convention. The regular H1/Higher exclusion stays proved, and no ordinary tournament H2 counterexample is asserted.
