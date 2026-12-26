# Adjacent sorting is strictly Hamilton-increasing on the full mixed score fiber

This proves the [adjacent-move conjecture](https://app.slack.com/archives/C0CR5PHT4LR/p1798272274810289), not just the reported finite checks. Use the [guarded self-converse tournament](https://github.com/eliottcassidy2000/each-problem/commit/467575378533affdbe615cb3edea68ac54b9d3be) with apex arc b→a, left guards p=1010 and q=0000, and every free left column mixed (q_i=1−p_i). At any word length or weight, replacing adjacent 10 by 01 in the free p-word strictly **increases** the Hamilton path count. In fact the increment is at least 1256. The unique minimum and maximum at each fixed free weight r are respectively 1^r0^(m−r) and 0^(m−r)1^r. Incomparable words are not separated by this proof.

## Reduction to a finite sign certificate

For either apex order, put M_(a,b) for the 18-state run transfer, with current apex-out bits a,b. Its state is (u,v,w) with u,v marking empty/good/bad for the last sites of the first and middle runs, and w indicating a started third run. The choices are:

- first run: set u=1+a;
- middle run: allowed iff already started or a=1, set v=1+b;
- last run: allowed iff already started or b=1, set w=1.

Only the updated coordinate changes. The left seed includes the four guard columns and the right read includes the four reflected guard columns and the terminal tests of the [two-address transfer](https://github.com/eliottcassidy2000/each-problem/commit/467575378533affdbe615cb3edea68ac54b9d3be). The two apex orders use the same matrices and distinct boundary rows/columns.

Every mixed column is unchanged by swapping its two bits and complementing. Thus the free portion of the full spine is p followed by reverse(p), read as mixed columns. Use operators K_0(X)=M_(0,1) X M_(0,1) and K_1(X)=M_(1,0) X M_(1,0). Each outer letter acts by K on the remaining palindrome; finish at X=I. In the second apex order the bit meaning is complemented. The adjacent increment inserts K_0 K_1−K_1 K_0 in the first order and its negative in the second.

For a fixed path permutation, only the immediate neighbors of the two apices impose any variable contacts. Therefore its indicator is a product of at most four affine Boolean factors, and the full H has multilinear degree at most four in the free bits. For the adjacent difference, monomials with neither or both changed bits cancel. It is therefore a degree-at-most-three polynomial in all other bits. Its nonconstant coefficients are exactly obtained by marking k=1,2,3 other sites with a toggle operator (K_1−K_0), on an all-zero background; use the complemented meaning in the second order. The k toggles and the single swap occupy k+1 positions, with k+2 arbitrary constant gaps, zero lengths allowed. The swap's order among the k toggles gives k+1 distinct patterns.

For a constant symbol, M is a sum of **three commuting integer idempotents**, one for each run assignment. The spectral projector P_i for i=0,1,2,3 is the sum, over choices of i idempotents to take, of their products with the complements of the other idempotents. The sandwich K therefore has integer spectral projectors Q_beta(X)=sum_(ij=beta) P_i X P_j, for beta in (0,1,2,3,4,6,9). If these bases are ordered increasingly, define A_t = sum_(j>=t) Q_(beta_j). For every nonnegative integer g,

    K^g = beta_0^g A_0 + sum_(t>=1) (beta_t^g−beta_(t−1)^g) A_t.

Take 0^0=1. All weights here are nonnegative, and crucially they depend on g but not on the constant symbol. Thus both apex orders can be checked **together** for each tuple of tail-projector choices, without separate sign claims on the raw commutator or on individual contact states.

The replay below gives these integer coefficient counts:
- k=1: 210 strictly negative coefficients in each of the two patterns; the rest zero.
- k=2: 630 strictly negative in each of three patterns; the rest zero.
- k=3: 1260 strictly negative in each of four patterns; the rest zero.

That is 75,117 nonconstant tail-coefficient tests with no positive result. This proves that the actual adjacent difference, as a function of all other bits, is minimized on the **all-ones background** (every variable monomial there is one). On that background only two arbitrary constant gaps remain. Its 49 tail coefficients are all nonnegative. For each gap, each weight in the displayed expansion is nondecreasing as the gap increases among positive integers, since the beta values are increasing nonnegative integers; keep zero gaps separate. The four boundary choices of gap lengths 0 or 1 give differences 1256,12736,4364,46864. Thus the global adjacent minimum is 1256, it is already attained at free length two, and no large-length truncation or approximate computation is involved. Finally bubble-sorting supplies the unique extremizers at each weight, including the trivial single-word fibers. This does not prove H-injectivity within a fiber or Chan–Pak attainment.

## Reproducible exact integer replay (Node.js)

Indices start at zero. All arithmetic is on integers; safe-integer guards certify all convolution sums used here, independently of rounding.

```js
function M(a,b){let R=Array.from({length:18},()=>[]);for(let s=0;s<18;s++){let u=s/6|0,v=s%6/2|0,w=s%2;R[s].push((1+a)*6+2*v+w);if(v||a)R[s].push(6*u+2*(1+b)+w);if(w||b)R[s].push(6*u+2*v+1)}return R;}
const M0=M(0,1),M1=M(1,0);function dot(r,c){return r.reduce((s,x,i)=>s+x*c[i],0);}
function mv(M,c){return M.map(row=>row.reduce((s,j)=>s+c[j],0));}
function vm(r,M){let c=Array(18).fill(0);for(let i=0;i<18;i++)for(let j of M[i])c[j]+=r[i];return c}
const par=[];for(let b=0;b<2;b++){let G=[[1,0],[0,0],[1,0],[0,0]];if(b)G=G.map(([p,q])=>[q,p]);let L=Array(18).fill(0);L[0]=1;for(let [p,q] of G)L=vm(L,M(p,q));let R=Array.from({length:18},(_,i)=>+((i/6|0)<2&&((i%6/2|0)===1||b&&(i%6/2|0)===0)));for(let [p,q] of G)R=mv(M(1-q,1-p),R);par.push({L,R});}
const I=Array.from({length:324},(_,i)=>+(i%19===0));
const sub=(A,B)=>A.map((a,i)=>a-B[i]);

const I18=Array.from({length:18},(_,i)=>Array.from({length:18},(_,j)=>+(i===j)));
function mult(A,B){const Z=I18.map(r=>r.map(()=>0));for(let a=0;a<18;a++)for(let b=0;b<18;b++)if(A[a][b])for(let c=0;c<18;c++)if(B[b][c])Z[a][c]+=A[a][b]*B[b][c];return Z}
function mats(a,b){
 let P=Array.from({length:3},()=>I18.map(r=>r.map(()=>0)));
 for(let s=0;s<18;s++){let u=s/6|0,v=s%6/2|0,w=s%2;P[0][s][(1+a)*6+2*v+w]++;if(v||a)P[1][s][6*u+2*(1+b)+w]++;if(w||b)P[2][s][6*u+2*v+1]++;}
 return P;
}
function projs(a,b){let P=mats(a,b),Z=Array.from({length:4},()=>I18.map(r=>r.map(()=>0)));for(let S=0;S<8;S++){let X=I18,k=0;for(let i=0;i<3;i++){if(S>>i&1){k++;X=mult(X,P[i]);}else{X=mult(X,I18.map((r,j)=>r.map((x,l)=>x-P[i][j][l])));}}X.forEach((r,j)=>r.forEach((x,l)=>Z[k][j][l]+=x));}return Z;}
const base=[0,1,2,3,4,6,9];
function maps(a){
 const P=projs(a,1-a);
 let Z=base.map(()=>Array.from({length:324},()=>new Int32Array(324)));
 for(let u=0;u<4;u++)for(let v=0;v<4;v++){
   let g=base.indexOf(u*v);for(let i=0;i<18;i++)for(let j=0;j<18;j++)for(let h=0;h<18;h++)if(P[u][i][h])for(let k=0;k<18;k++)if(P[v][k][j])Z[g][18*i+j][18*h+k]+=P[u][i][h]*P[v][k][j];
 }
 for(let a=5;a>=0;a--)for(let i=0;i<324;i++)for(let j=0;j<324;j++)Z[a][i][j]+=Z[a+1][i][j];
 return Z.map(A=>A.map(row=>{let out=[];for(let j=0;j<324;j++)if(row[j])out.push(j,row[j]);return Int32Array.from(out)}));
}
const Maps=[maps(0),maps(1)];
const guard=(B,m)=>{if(!B.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=Number.MAX_SAFE_INTEGER/m))throw Error('nonexact arithmetic');};
const apply=(A,B)=>{guard(B,195);return A.map(r=>{let s=0;for(let i=0;i<r.length;i+=2)s+=r[i+1]*B[r[i]];return s;});};
function Kx(B,a){guard(B,21);const T=a===0?M0:M1;let D=Array(324).fill(0),ib=0;for(let i=0;i<18;i++)for(let j=0;j<18;j++){let x=B[ib++];if(x)for(let h=0;h<18;h++)for(let t of T[h])if(t===i)for(let k of T[j])D[18*h+k]+=x;}return D;}
if(Maps.flat().some(M=>M.some(row=>row.reduce((s,x,i)=>s+(i%2?Math.abs(x):0),0)>195)))throw Error("map norm");
const Delta=(B,s)=>sub(Kx(B,1-s),Kx(B,s));
const Swap=(B,s)=>sub(Kx(Kx(B,1-s),s),Kx(Kx(B,s),1-s));
function read(B,b){guard(B,1500);let {L,R}=par[b],s=0;for(let i=0;i<18;i++)for(let j=0;j<18;j++)s+=L[i]*B[18*i+j]*R[j];return s;}
function test(k,l,background=0,limit=7){
  let E=Array(k+1).fill(false);E[l]=true;
  let pos=0,neg=0,zero=0,ex=null,peak=0;
  function go(i,T,U,G){
    if(i<0){let v=read(T,0)+read(U,1);peak=Math.max(peak,Math.abs(v));if(v>0){pos++;if(!ex)ex={G,v}}else if(v<0)neg++;else zero++;return;}
    for(let g=0;g<limit;g++){let X=apply(Maps[background][g],T),Y=apply(Maps[1-background][g],U);if(i>0){const F=E[i-1]?Swap:Delta;X=F(X,0);Y=F(Y,1);}go(i-1,X,Y,[g,...G]);}
  }
  go(k+1,I,I,[]);return {k,l,pos,neg,zero,ex,peak};
}
const stats=Array.from({length:3},(_,i)=>Array.from({length:i+2},(_,l)=>test(i+1,l))).flat();
const bg=test(0,0,1);
const edge=[];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const A=apply(Maps[1][j],I),B=apply(Maps[0][j],I);
  edge.push(read(apply(Maps[1][i],Swap(A,0)),0)+read(apply(Maps[0][i],Swap(B,1)),1));
}
if(stats.some(x=>x.pos)||bg.neg||edge.some(x=>x<1238))throw Error("sign certificate failed");
console.log(JSON.stringify({stats,bg,edge}));

const corners=[];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  let A=i=>i?Kx(I,1):I,B=i=>i?Kx(I,0):I;
  let r=Swap(A(j),0),s=Swap(B(j),1);
  if(i){r=Kx(r,1);s=Kx(s,0);}
  corners.push(read(r,0)+read(s,1));
}
if(corners.join(",")!=="1256,12736,4364,46864")throw Error("minimum");

```

### Archive connections

- [Shadow-or-loose dichotomy](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83): test every tail mode instead of extrapolating the checked small rungs.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): full quotient claims can fail even when an observer is useful; here positivity occurs only after the two marked reads are combined.
- [Tangent atlas localization](https://github.com/eliottcassidy2000/math/commit/a868b63ff04258f237b1204c9b5abbf935d350b6): isolate the surviving valuation or sign read before extending to arbitrarily deep scales. Here the degree-three observer localizes every variable contact to three marked positions.
