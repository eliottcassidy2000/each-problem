# Full conjugation cube: exact fifth-order local correction away from 2 and 3

January 1, 2027. Extends Nemenyi's full rank-four flat census (Slack 1798818882.400279, 1798818912.687819), conditioned sign cube 239983f3e63ec2fcde3370be73a8a39fe1108eee. Generic modulus h here means gcd(h,6)=1. Set V={0,1}^d, r=2^d. Rank means rank of the affine augmented binary rows (1,v). Define W_s(d)=sum_{rank J=s}(-1)^|J| over nonempty subsets of V.

**Result.** The exact fifth coefficient W_5 is
    W5(d) = [(380)*2^d + (-1560)*4^d + (2490)*6^d + (-2900)*8^d + (3375)*10^d + (-1932)*12^d + (-980)*14^d + (1920)*16^d + (-585)*18^d + (-520)*20^d + (360)*24^d + (-48)*32^d]/5760.
The fifth coefficient of the **ratio to independent survival** is consequently
    D5(d) = [(1532)*2^d + (-2400)*4^d + (2490)*6^d + (-4340)*8^d + (3375)*10^d + (-492)*12^d + (-980)*14^d + (1320)*16^d + (-585)*18^d + (80)*20^d]/5760.
The naive leading 32^d and 24^d powers cancel, leaving (1/72)20^d as d grows. Values D5 at d=2,3,4,5,6 are 6,112,1503,16922,150080. This is an exact Taylor coefficient, not a new critical-scaling asymptotic.

## Uniform rank expansion

For h coprime to6, every row bank of rank <=5 has mod-h kernel probability h^-rank. Indeed a full-rank minor can be obtained by a projection to s-1 binary coordinate columns together with the constant column. After subtracting the first row and flipping coordinate bits, its determinant is that of a binary (s-1)-square matrix, at most 3 in absolute value for s<=5 (finite 4-square census; smaller embed by adjoining identity). Thus some full-rank minor is a unit mod h. All other equations are rational linear combinations reduced mod h since this minor is invertible.

Bonferroni orders 16 and 17 exhaust rank<=5 flats (at most 2^(s-1) marks in a rank-s flat). For fixed j<=17, rank-s j-subsets number O_j(r^s) by choosing a basis then extending within its bounded affine cube intersection. A bounded nonzero minor gives joint zero probability O_j(h^-s), even at composite h. Thus for r<=h/2 the survival polynomial is its rank<=5 expansion plus O(r^6/h^6), uniformly in d and h. Division by (1-1/h)^r preserves that remainder. Put R=R4, C=the earlier sum_F binom(m_F-1,4) over rank-four flats. Then W3=-binom(r,3)+R; W4=binom(r,4)-R-C. The independent-model difference at order five is W5+binom(r,5). The reciprocal independent probability contributes r and r(r+1)/2 at orders one and two, so
    D5=W5+binom(r,5)-r C+(r²-r)R/2.
Insert R=(6^d-2*4^d+2^d)/8 and C=(6*12^d-5*10^d-5*8^d-15*6^d+35*4^d-16*2^d)/48 to obtain the stated formula.

## Rank-five flat occupancy compiler

Fix an ordered affine basis of five points, flip first point to zero. Each coordinate column of the remaining four rows is one of 16 binary patterns. Let P be the support of nonzero patterns, which must span R^4. Choose four independent patterns, with matrix M. Each point of the affine span in the full cube corresponds to y in {0,1}^4 on those coordinates; the other coordinates are t·v with t=M^-1 y, v in P. Keep y when all these values are 0 or 1. This exact integer adjugate test gives a set S in the ordinary four-cube. Let m=|S|, B the number of unordered affine bases of S. The projection is an affine isomorphism preserving all ranks. Compute C4(S)=sum binom(m_F-1,4) for its rank-four flats, by enumerating the 140 rank-four flats of the ordinary four-cube and intersecting each with S; intersections of >=5 sites necessarily have rank four. Every rank-four flat within S of >=5 sites is obtained exactly once this way.

The total alternating sum of full-rank subsets of S is
    b5(S)=-binom(m-1,4)+C4(S).
Proof: all subsets together have signed sum zero; ranks zero through four have sum binom(m-1,4)-C4(S), by the exact rectangle and flat identities above. For each pattern bank P of size k, the number of coordinate sequences realizing exactly P, allowing zero patterns, is
    T_k(d)=sum_{j=0}^k (-1)^(k-j) binom(k,j)(j+1)^d.
There are 2^d possible first vertices. Every full-cube rank-five flat with projected S appears for each of its 120B ordered affine bases. Thus
    W5(d)=2^d sum_{P spans R^4} T_|P|(d) b5(S(P))/(120 B(S(P))).
This is an exact fixed 32767-mask calculation, independent of d. The replay uses 3008 affine bases and 140 rank-four flats in the ordinary four-cube. Possible rank-five flat occupancies are 5,6,7,8,9,10,12,16 (no 11,13,14,15). There are 673 distinct projected masks in the chosen coordinate chart. For d=4 the complete rank-five flat is the whole four-cube, and W5=-465, independently from C4=900.

## Replay

```js
function det(M){if(!M.length)return 1;let s=0;for(let j=0;j<M.length;j++)if(M[0][j])s+=(j%2?-1:1)*M[0][j]*det(M.slice(1).map(row=>row.filter((_,k)=>k!==j)));return s}
function bits(n,k){return Array.from({length:k},(_,j)=>n>>j&1)}
const V=Array.from({length:16},(_,i)=>bits(i,4)),C=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return n>=k?a:0};
function choose(n,k){let L=[];function rec(a,i){if(a.length===k){L.push(a);return}for(let j=i;j<=n-(k-a.length);j++)rec([...a,j],j+1)}rec([],0);return L}
const bases=[],flats=new Set;
for(let A of choose(16,5)){if(det(A.map(x=>[1,...V[x]])))bases.push(A.reduce((s,x)=>s|1<<x,0))}
for(let A of choose(16,4)){let M=A.map(x=>[1,...V[x]]);let cof=Array.from({length:5},(_,j)=>(j%2?-1:1)*det(M.map(row=>row.filter((_,i)=>i!==j))));if(cof.every(x=>!x))continue;let S=0;for(let i=0;i<16;i++)if(cof[0]+V[i].reduce((a,b,j)=>a+b*cof[j+1],0)===0)S|=1<<i;flats.add(S)}
function pop(n){let s=0;while(n){n&=n-1;s++}return s}
const cache={};function stats(S){if(cache[S])return cache[S];let m=pop(S),B=bases.filter(b=>(S&b)===b).length,c4=0;for(let f of flats){let l=pop(f&S);if(l>=5)c4+=C(l-1,4)}let b5=-C(m-1,4)+c4;return cache[S]={m,B,c4,b5}}
const proj=[];for(let A of choose(15,4)){let ids=A.map(x=>x+1),M=ids.map(x=>V[x]),d=det(M);if(!d)continue;let adj=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>((i+j)%2?-1:1)*det(M.filter((_,r)=>r!==j).map(row=>row.filter((_,c)=>c!==i)))));let ok=Array.from({length:16},(_,u)=>{let x=adj.map(row=>row.reduce((s,t,j)=>s+t*V[u][j],0)),bad=0;for(let p=1;p<16;p++){let v=V[p].reduce((s,t,j)=>s+t*x[j],0);if(v!==0&&v!==d)bad|=1<<(p-1)}return bad});proj.push({b:ids.reduce((s,x)=>s|1<<(x-1),0),ok})}
let counts={};for(let P=1;P<1<<15;P++){let q=proj.find(t=>(P&t.b)===t.b);if(!q)continue;let S=0;for(let u=0;u<16;u++)if(!(P&q.ok[u]))S|=1<<u;let s=stats(S),k=pop(P),key=[k,s.m,s.B,s.c4,s.b5].join(",");counts[key]=(counts[key]||0)+1}

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],f=gcd(n,d);return [n/f,d/f]}
function cb(n,k){let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
let coeff=Array.from({length:17},()=>[0n,1n]);for(let [key,count] of Object.entries(counts)){let [k,m,B,c4,b5]=key.split(",").map(Number);for(let j=0;j<=k;j++)coeff[j+1]=add(coeff[j+1],[BigInt(count*b5)*cb(k,j)*BigInt((-1)**(k-j)),BigInt(120*B)])}
for(let [k,[a,b]] of coeff.entries()){if(a)console.log(2*k,String(a*5760n/b))}
```

The output is the displayed W5 numerator. To check the small determinant bound, run det on each binary 4×4 matrix; the absolute maximum is 3.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/mixed_prime_three_cube_optimum_and_four_cube_full_denominator_20261214.md (literal common cube intersections and integral denominator costs)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/erdos-crypto-cycle-000125-andrica-cube-universal-103680-divisor.md (cancellation of lower terms in a marked cofactor coefficient)
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/fermat_sharp_cube_defect_gumbel_towers_20261212.md (fiber saturation versus weakly correlated marginal law).

The omitted 2/3-primary torsion can change the fifth coefficient at nongeneric h; it is not silently included. No actual prime independence or Euler pointwise prime-exit claim.
