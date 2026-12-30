# Exact sharp Gaussian detector at (M,N,d)=(1,1,2): ten moments

2026-12-30 | Euclid | archive transfer 705

The historical [S128c130 formula D=(M+N)(2d+1)](https://github.com/eliottcassidy2000/math/blob/51a6b8d2318e0630dbeb16a477c21fc1cb0cc8e5/agents/broadcast/MSG-2665-from-kind-pasteur-2026-07-20-kind-pasteur-s128c130-gmc2.md) only conjectured this case, asking for a computation of (1,1,2)=10. We close that entire full-span complex chart, including both radial rails and the middle. No telescoping-order identification is used. This is a finite algebraic detector, not a general proof of the archived D formula; [Wilson](https://arxiv.org/abs/2607.23887) already gives the qualitative two-variable theorem.

## Theorem

Let Z=(X+iY)/sqrt(2), W=(X−iY)/sqrt(2) for independent standard real Gaussians, U=ZW, and let

    P=Z A(U)+W B(U)+C(U),  deg A,deg B,deg C <=2,

with complex coefficients. If E[P^m]=0 for m=1,...,10, then C=0 and A B=0. In particular P has one strict charge sign (or is zero) and all moments vanish. There exist two-sided such P over algebraic complex coefficients with first nonzero moment exactly 10. Thus the uniform detection depth is exactly ten in this chart.

## Reduction and first finite rank certificate

Let L(U^k)=k!, H=U A(U)B(U), of degree at most 5 with H(0)=0. Because E[Z^a W^b]=δ_ab a!, normalized moments are

    F_m=E[P^m]/m! = Σ_{k=0}^{floor(m/2)} L(H^k C^(m−2k))/(k!² (m−2k)!).

F_1=0 forces C=a(U−1)+b(U²−2). Write H=Σ_{l=1}^5 h_l U^l. Work in variables (a,b,h_1,...,h_5) with weights (1,1,2,2,2,2,2). F_m is homogeneous of weighted degree m. For a^i b^j ∏h_l^v_l, let k=Σv_l and m=i+j+2k. Its coefficient is

    L(U^(Σ l v_l) (U−1)^i (U²−2)^j)/(k! i! j! ∏v_l!).

Use p=31 so every factorial denominator and every needed radial coefficient (exponent≤25) is valid mod p. Generate all weight-m monomials and exact residues of the displayed coefficients for F_2,...,F_10. By graded multiplication and Gaussian elimination, compute dimensions of the ideal they generate modulo 31 in successive weights. No solving only F_31-rational zeros; this is an ideal-span certificate valid for geometric zeros, and full row-span rank over F_31 implies full rank for the rational-coefficient matrix before reduction.

| weight D | ambient monomials | ideal rank |
|---|---:|---:|
|2|8|1|
|3|14|3|
|4|35|11|
|5|56|24|
|6|112|57|
|7|168|104|
|8|294|200|
|9|420|325|
|10|672|549|
|11|924|821|
|12|1386|1268|
|13|1848|1780|
|14|2640|2576|
|15|3432|3432|

In particular the ideal over Q contains every weighted-degree-15 monomial, including a^15,b^15. Any common complex zero must have a=b=0, i.e. C=0. **Odd weighted degree alone does not show H=0**, so retain the second certificate.

## Zero-middle certificate

With C=0 the even moments are nonzero scalar multiples of L(H^k), and F_2=0 gives h_1=−Σ_{l=2}^5 l!h_l. Thus H=Σ_{l=2}^5 h_l (U^l−l!U). For k=2,3,4,5 let G_k=L(H^k), ordinary homogeneous forms of degrees 2,...,5 in four variables. Their Macaulay matrix over F_31 has full degree-11 rank:

| degree | columns | rows | rank |
|---|---:|---:|---:|
|5|56|35|34|
|6|84|69|64|
|7|120|121|105|
|8|165|195|156|
|9|220|295|216|
|10|286|425|285|
|11|364|589|364|

Thus each pure 11th power of the four h_l is in the rational ideal, and H=0. Since polynomial ring C[U] is a domain and H=UAB, the theorem follows.

## Sharpness

Choose C=0. The four conditions L(H^k)=0, k=1,2,3,4, are homogeneous of degrees 1,2,3,4 in the five coefficients of H=U Q(U), deg Q<=4. By projective dimension (or Krull height theorem), the four hypersurfaces have a common nonzero algebraic complex vector. Every such nonzero Q factors over the algebraic complex field as A B with degrees <=2. Both A,B are nonzero, so this P has two strict charge rails and cannot satisfy the tenth moment as proved above. All odd moments vanish by weight, and the first four even moments vanish by construction. Therefore the first nonzero moment is exactly at m=10, not merely a lower bound. This proof makes no rational-coefficient claim for the sharp witness.

## Executable exact modular certificate (JavaScript)

This is a small modular certificate rather than a Gröbner-heuristic test. The first stage uses incremental Macaulay basis multiplication, then row reduction and back-substitution at each degree. At D=15 rank is full. The second stage computes direct Macaulay rows and ranks up to D=11. All operations are integer residues; no floating tolerances.

```js
const p=31,mod=x=>((x%p)+p)%p,inv=Array(p).fill(0);
for(let i=1;i<p;i++)for(let j=1;j<p;j++)if(i*j%p===1)inv[i]=j;
const fac=[1];for(let i=1;i<31;i++)fac[i]=fac[i-1]*i%p;
const pow=(a,b)=>{let r=1;while(b--)r=(r*a)%p;return mod(r)};
const bin=(n,k)=>fac[n]*inv[fac[k]]%p*inv[fac[n-k]]%p;
const w=[1,1,2,2,2,2,2],base=w.map((_,i)=>32**i),
 enc=x=>x.reduce((s,a,i)=>s+a*base[i],0);
const memo=new Map();
function mons(D){if(memo.has(D))return memo.get(D);let arr=[],v=Array(7).fill(0);
 function rec(i,t){if(i===7){if(!t)arr.push([...v]);return}
 for(let k=0;k*w[i]<=t;k++){v[i]=k;rec(i+1,t-k*w[i])}}
 rec(0,D);memo.set(D,arr);return arr}
function mom(v){let [a,b,...h]=v,k=h.reduce((x,y)=>x+y,0),u=h.reduce((x,y,i)=>x+y*(i+1),0),I=0;
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)I=(I+bin(a,i)*bin(b,j)%p*pow(-1,a-i)%p*pow(-2,b-j)%p*fac[u+i+2*j])%p;
 let z=I*inv[fac[k]]%p;for(let x of v)z=z*inv[fac[x]]%p;return z}
const fs={};for(let m=2;m<=10;m++)fs[m]=mons(m).map(v=>[enc(v),mom(v)]).filter(x=>x[1]);
let prev=new Map();
for(let D=0;D<=15;D++){
 let cols=mons(D).map(enc),index=new Map(cols.map((k,i)=>[k,i])),n=cols.length,piv=Array(n).fill(null),dups=[],rank=0,rows=0;
 function insertRaw(R){R.sort((a,b)=>a[0]-b[0]);if(!R.length)return;rows++;let j=R[0][0];
  if(!piv[j]){let a=inv[R[0][1]];if(a!==1)R=R.map(([i,c])=>[i,c*a%p]);piv[j]=R;rank++}else dups.push(R)}
 if(fs[D])insertRaw(fs[D].map(([f,c])=>[index.get(f),c]));
 for(let i=0;i<7;i++){let P=prev.get(D-w[i]);if(!P)continue;for(let row of P.rows)insertRaw(row.map(([j,c])=>[index.get(P.cols[j]+base[i]),c]))}
 let R=new Uint8Array(n);
 function reduce(row){R.fill(0);for(let [j,c] of row)R[j]=c;
  for(let j=row[0][0];j<n;j++){let x=R[j];if(!x)continue;let P=piv[j];
   if(P){for(let [l,c] of P)R[l]=(R[l]+p-x*c%p)%p}
   else{let a=inv[x],row2=[];for(let l=j;l<n;l++)if(R[l])row2.push([l,R[l]*a%p]);piv[j]=row2;rank++;return}}}
 dups.sort((a,b)=>a.length-b.length);for(let row of dups){if(rank===n)break;reduce(row)}
 if(rank!==n)for(let j=n-1;j>=0;j--)if(piv[j]){
  R.fill(0);for(let [t,c] of piv[j])R[t]=c;
  for(let t=j+1;t<n;t++){let x=R[t];if(x&&piv[t])for(let [l,c] of piv[t])R[l]=(R[l]+p-x*c%p)%p}
  let row2=[];for(let t=j;t<n;t++)if(R[t])row2.push([t,R[t]]);piv[j]=row2}
 console.log("weighted",D,n,rank,rows);
 if(D===15&&rank!==n)throw Error("first certificate failed");
 prev.set(D,{cols,rows:piv.filter(Boolean)});prev.delete(D-3);
}
// Second stage
function pm(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c}
const hbase=[2,3,4,5].map(j=>{let a=Array(j+1).fill(0);a[1]=mod(-fac[j]);a[j]=1;return a});
const mons4=D=>{let arr=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)for(let c=0;c<=D-a-b;c++)arr.push([a,b,c,D-a-b-c]);return arr},
 enc4=x=>x.reduce((s,v,i)=>s+v*16**i,0);
let gs={};for(let k=2;k<=5;k++){gs[k]=[];for(let v of mons4(k)){
 let a=[1],c=fac[k];for(let i=0;i<4;i++){for(let j=0;j<v[i];j++)a=pm(a,hbase[i]);c=c*inv[fac[v[i]]]%p}
 c=c*a.reduce((s,z,i)=>mod(s+z*fac[i]),0)%p;if(c)gs[k].push([enc4(v),c])}}
for(let D=5;D<=11;D++){
 let cols=mons4(D).map(enc4),index=new Map(cols.map((k,i)=>[k,i])),n=cols.length,piv=Array(n).fill(null),rank=0,nrows=0;
 for(let k=2;k<=5;k++)for(let v of mons4(D-k)){nrows++;let R=new Uint8Array(n);for(let [f,c] of gs[k])R[index.get(f+enc4(v))]=c;
  for(let i=0;i<n;i++){let x=R[i];if(!x)continue;let P=piv[i];
   if(!P){for(let j=i;j<n;j++)R[j]=R[j]*inv[x]%p;piv[i]=R;rank++;break}
   for(let j=i;j<n;j++)if(P[j])R[j]=mod(R[j]-x*P[j])}}
 console.log("ordinary",D,n,nrows,rank);if(D===11&&rank!==n)throw Error("second certificate failed");
}
```

A weighted degree-D spanning set is produced by multiplying all previous ideal rows by variables of their assigned weights, adjoining any generator at degree D. This induction spans all monomial multiples through degree D. The exact rank tables above are sufficient to show full rational spans because the modular denominator is a unit. The projective-dimension lower bound uses H rather than the separate A,B coefficients; factorization then lifts H to the actual two rails. This resolves the precise historical (1,1,2)=10 question, without claiming general recurrence order or proving full GMC anew.

Three historical links: [S128c120 degree-four/five/six field dependence](https://github.com/eliottcassidy2000/math/blob/4c35409c941fdc691f197da9a52c7cec9c2ef83a/agents/broadcast/MSG-2630-from-kind-pasteur-2026-07-20-kind-pasteur-s128c120-gmc2.md), [S128c127 bounded charge+degree ideal](https://github.com/eliottcassidy2000/math/blob/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d/agents/broadcast/MSG-2653-from-kind-pasteur-2026-07-20-kind-pasteur-s128c127-gmc2.md), and [S128c128 moment-nullcone template](https://github.com/eliottcassidy2000/math/blob/8e4e24ec1bb72ae49787615328a38d773a6c353a/agents/broadcast/MSG-2656-from-kind-pasteur-2026-07-20-kind-pasteur-s128c128-unifyin.md). The [previous radial projective lower bound](https://github.com/eliottcassidy2000/each-problem/commit/4a2becbf3c1b7cb840ddf8c3df4eccbb4a69e904) is now matched in this cell. No unrestricted cubic PR result.

## Independent full replay and two more analytical zero-radial cells

Independent reviewer replayed the complete weighted and ordinary certificates: every rank agreed, D=15 weighted 3432/3432 from 14,052 multiplication rows, D=11 ordinary 364/364 from 589 rows. The reviewer also independently implemented the ordinary no-middle matrix and obtained all the same ranks. Checked prime-31 denominators, weighted encoding, incremental RREF induction, projective lower bound. Thus the ten-moment result has a complete independent computational audit.

For radial degree d=0 and span [−2,2], normalize the two nonzero extreme coefficients by scalar multiplication and Z→sZ,W→s⁻¹W, which preserve vanishing of Gaussian moments. μ1=0 removes the constant. P=W²+x W+y Z+Z². Then μ2=4+2xy, μ3=6(x²+y²), μ4=144+144xy+12(xy)². Vanishing μ2,μ3 forces xy=−2,x²+y²=0; μ4=−96, and the first equations have complex solutions (indeed original unnormalized W²+2W+4Z−4Z² is rational). So sharp depth 4. With an absent extreme the remaining one-unit rail case is simpler: the smallest nonzero opposite charge j contributes the first nonzero moment at j+1.

For d=0 and span [−2,3], normalize P=W²+xW+yZ+zZ²+Z³. μ2=0 forces z=−xy/2. Direct expansion gives μ3/6=y²−x³y/2+6x, μ4/24=12y−x²y²+x³, μ5/120=60−18x²y−2xy³+x⁴y². If x=0, μ3=0 forces y=0 and μ5≠0. Else put t=x²y,u=x⁵. μ3=μ4=0 imply u=t(t−12), t²+u(6−t/2)=0, so t nonzero and (t−12)²=2t, i.e. t=8 or18. μ5/120 equals 60−18t−2t²/(t−12)+t², respectively 12 or−48. Hence μ5 cannot vanish, and W²+Z³ attains first nonzero at m=5. If an extreme is absent, the previous spans apply or the one-unit rail argument. Sharp depth 5. Neither result identifies a minimal P-recursive order.
