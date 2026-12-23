# S143 — degree-four root obstruction for magic squares of squares

**Proved by a finite exact all-coefficient certificate.** Let r be any polynomial of degree at most four over a characteristic-zero field. If its nine squared evaluations at t=0,1,...,8 (or at any nine equally spaced distinct arguments) can be rearranged into a 3-by-3 magic square, then r is constant. This holds even allowing repeated values, negative numbers over an appropriate field, or complex roots. It extends [S143's affine-root and cubic-value theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/magic_cycle/THEOREM.md). The unrestricted distinct integer-square conjecture remains open; see [Auel–Singer](https://arxiv.org/abs/2609.09351). No priority claim.

## 1. A degree-8 linear carrier for the entire arrangement space

Solving the eight magic line equations shows that every magic grid over characteristic zero has the form
```
c+u       c-u-v      c+v
c-u+v     c          c+u-v
c-v       c+u+v      c-u
```
and conversely every such grid is magic. Here c is the center. An assignment of the nine slots to the nine input indices is a permutation of nine fixed coefficient pairs of (u,v). The square-grid D4 symmetries act freely on these permutations (regardless of the numerical values once u,v are substituted), giving exactly 9!/8=45,360 canonical permutations. This reduction loses no arrangement, even with repeated entries.

For an assignment, interpolate its u- and v-coordinates separately through the nine integer indices. Call their integer-scaled polynomials A(t), B(t) where we scale both by 8!=40320. An arbitrary polynomial of degree at most eight whose values form this arrangement is exactly c+A(t)u+B(t)v after allowing rescaling u,v. This follows because agreement on nine distinct points forces equality of degree-at-most-eight polynomials. No extra interpolation or placement freedom remains. The constant c is independent and does not affect any positive-degree coefficient.

## 2. Numerical degrees 3 through 6 completely classified

The constraints on coefficients above degree d are linear in (u,v). Compute their rank (0,1,2) in each canonical assignment. Rank2 forces constant; rank1 gives a rational direction; rank0 gives a plane. Enumerating the fixed 45,360 assignments gives:

|d|rank0|rank1|rank2|distinct primitive nonconstant rays|exact degree histogram|
|---:|---:|---:|---:|---:|---|
|3|0|2|45358|2|1:1, 3:1|
|4|0|2|45358|2|1:1, 3:1|
|5|0|48|45312|48|1:1, 3:1, 5:46|
|6|0|96|45264|96|1:1, 3:1, 5:46, 6:48|

All nonconstant rays have distinct values (the nine values of each normalized representative are distinct). Here a ray means its full one-dimensional coefficient space up to nonzero scaling, with free constant term. The degree-four classification is unchanged from cubic: in centered k=t−4 coordinates only L k+C and L(k³−15k)+C. In t coordinates the two primitive nonconstant vectors are (1,0,0,0) and (33,−12,1,0). Thus squared-root polynomials of degree1 or2 already fail: their squares would have even degree2 or4, which is absent.

For each of the 48 degree-six rays normalize the leading coefficient to 1. If it is a square of a monic cubic t³+a t²+b t+d, its upper three coefficients uniquely force a=z5/2, b=(z4−a²)/2, d=(z3−2ab)/2. The lower two nonconstant equations must be z2=b²+2ad and z1=2bd. Test with exact rational BigInt arithmetic. All 48 fail at least one equation. The constant may be freely chosen, so it is not a spurious rejection. This rules out squared cubic roots (and all lower degrees already excluded).

A separate all-362,880-permutation finite-difference calculation gave exactly eight times the rank1 counts (16,16,384,768) and the same 2,2,48,96 coefficient directions. The following is the smaller exact monomial replay, including all 48 degree-six square tests.

```js

const pairs=[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
const choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r},C=Array.from({length:9},(_,k)=>Array.from({length:k+1},(_,j)=>((k-j)%2?-1:1)*choose(k,j)));
let NM=[],fall=[1],fact=1;NM.push([40320]);for(let j=1;j<=8;j++){let r=Array(j+1).fill(0);for(let k=0;k<fall.length;k++){r[k]-=(j-1)*fall[k];r[k+1]+=fall[k]}fall=r;fact*=j;NM.push(r.map(x=>x*40320/fact))}
let M=Array.from({length:9},()=>Array(9).fill(0));for(let k=0;k<=8;k++)for(let j=0;j<=k;j++)for(let v=0;v<=k;v++)M[v][j]+=NM[k][v]*C[k][j];
let perms=[];for(let flip=0;flip<2;flip++)for(let rot=0;rot<4;rot++){let p=[];for(let i=0;i<9;i++){let x=i%3,y=(i/3)|0;if(flip)x=2-x;for(let k=0;k<rot;k++)[x,y]=[2-y,x];p.push(3*y+x)}perms.push(p)}
function canonical(p){for(let q of perms){for(let j=0;j<9;j++){if(p[j]<q[p[j]])break;if(p[j]>q[p[j]])return false}}return true}

function norm(v){let g=v.reduce(gcd,0);if(!g)return v;let s=v.find(x=>x!==0)>0?g:-g;return v.map(x=>x/s)}
const by=Object.fromEntries([3,4,5,6].map(d=>[d,{ranks:[0,0,0],rays:new Map}]));
let p=Array(9),permsN=0,canon=0;
function go(i,used){if(i<9){for(let j=0;j<9;j++)if(!(used>>j&1)){p[i]=j;go(i+1,used|(1<<j))}return}permsN++;if(!canonical(p))return;canon++;
let A=[],B=[];for(let k=0;k<=8;k++){let a=0,b=0;for(let j=0;j<=8;j++){a+=M[k][j]*pairs[p[j]][0];b+=M[k][j]*pairs[p[j]][1]}A.push(a);B.push(b)}
for(let d=3;d<=6;d++){let aa=0,bb=0,r=0;for(let k=d+1;k<=8;k++){if(!A[k]&&!B[k])continue;if(!r){aa=A[k];bb=B[k];r=1}else if(aa*B[k]!==bb*A[k]){r=2;break}}let x=by[d];x.ranks[r]++;if(r===1){let [u,v]=norm([bb,-aa]),c=norm(A.slice(1,d+1).map((a,j)=>a*u+B[j+1]*v));let seq=p.map(j=>u*pairs[j][0]+v*pairs[j][1]);if(new Set(seq).size!==9)throw Error("unexpected repeats");x.rays.set(c.join(","),c)}}}
go(0,0);
function bgcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c}return a}function R(a,b=1n){if(b<0n){a=-a;b=-b}let g=bgcd(a,b);return [a/g,b/g]}let plus=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>plus(x,[-y[0],y[1]]),mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]),half=x=>R(x[0],x[1]*2n);
let stats={},checks=0;for(let d=3;d<=6;d++){let x=by[d],hist={};for(let c of x.rays.values()){let e=c.length;while(e&&!c[e-1])e--;hist[e]=(hist[e]||0)+1;if(d===6&&e===6){let z=[0n,...c.map(BigInt)].map(v=>R(v,BigInt(c[5])));let u=half(z[5]),v=half(sub(z[4],mul(u,u))),w=half(sub(z[3],mul(R(2n),mul(u,v))));let e2=sub(z[2],plus(mul(v,v),mul(R(2n),mul(u,w)))),e1=sub(z[1],mul(R(2n),mul(v,w)));if(!e1[0]&&!e2[0])throw Error("cubic square");checks++}}stats[d]={ranks:x.ranks,rayCount:x.rays.size,hist}}
console.log({permsN,canon,stats,checks,quarticRays:[...by[4].rays.values()]});

```

## 3. Quartic root: square root at infinity and modular common-factor exclusion

A genuine quartic r has square degree eight and nonzero leading coefficient. In a fixed arrangement, suppose one of the two leading coefficients A8,B8 is nonzero; otherwise degree eight is impossible. Swap them if necessary so A8≠0. Normalize the square polynomial's leading coefficient to 1, as permitted by dividing r by its leading coefficient. Its remaining positive-degree coefficients are affine functions of a single parameter s:
```
z_j(s) = A_j/A8 + s (B_j - A_j B8/A8), j=1,...,7,
z_8=1.
```
The constant is free. This affine chart covers ALL leading-nonzero candidates (no division by a parameter-dependent quantity after normalization).

Matching the top four coefficients of a monic quartic square uniquely forces
```
g=t^4+c3 t^3+c2 t^2+c1 t+c0,
c3=z7/2,
c2=(z6-c3²)/2,
c1=(z5-2c3c2)/2,
c0=(z4-2c3c1-c2²)/2.
```
The remaining nonconstant residuals must share a root s:
```
e3=z3−2(c3 c0+c2 c1),
e2=z2−2c2 c0−c1²,
e1=z1−2c1 c0.
```
These are polynomials over Q in s. A characteristic-zero solution, rational or not, would imply a positive-degree common factor of these three polynomials over Q. This is true over any characteristic-zero extension since a unit ideal over Q remains a unit ideal after base change.

**Safe modular exclusion lemma.** Work at a prime l with denominators units. If at least one residual retains its entire rational degree upon reduction modulo l, and their modular gcd is 1, there cannot be a common factor over Q. Indeed clear denominators in the local ring Z_(l) and choose a primitive common factor using Gauss's lemma. In the residual whose leading coefficient is a unit, the leading coefficients of both primitive factors are units, so reduction of the common factor retains its positive degree. The gcd condition contradicts this. Mere modular inconsistency without a degree guard would NOT establish the characteristic-zero result.

To implement the guard without expensive symbolic rational polynomials on all 45,360 assignments, let h be the smallest positive offset from degree 8 where the normalized coefficient z_(8−h) has nonzero slope. If no positive-degree slope remains, use h=8. In the formal expansion of sqrt(1+z7 x+z6 x²+...), every parameter occurrence costs at least h powers of x. Thus the degree in s of a coefficient at x^j is at most floor(j/h); the same bound applies to the residual at x^j, j=5,6,7. A modular residual that reaches this bound provably retains its full degree. The code requires this guard, not merely a nonzero determinant or a finite-field root test.

Results: 48 canonical assignments have both A8=B8=0. Of the remaining 45,312, the prime 1009 eliminates 45,298 by a full-degree guarded gcd=1; prime 1013 eliminates ALL remaining14. The other two primes in the fixed bank were not needed. Thus all nonconstant quartic root polynomials are excluded over characteristic zero. No bounded coefficient search or unverified elimination assumption is involved.

For exactness, the interpolation coefficient matrix has maximum absolute entry 1,794,688 and row absolute sums at most 7,208,960, while its leading row has absolute sum256. Integer rank/slope products and modular operations therefore stay far below the 2^53 exact arithmetic limit. The modular denominator A8 is explicitly checked for invertibility. The small primes here are prime by trial division.

```js

const pairs=[[1,0],[-1,-1],[0,1],[-1,1],[0,0],[1,-1],[0,-1],[1,1],[-1,0]];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
const choose=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r},C=Array.from({length:9},(_,k)=>Array.from({length:k+1},(_,j)=>((k-j)%2?-1:1)*choose(k,j)));
let NM=[],fall=[1],fact=1;NM.push([40320]);for(let j=1;j<=8;j++){let r=Array(j+1).fill(0);for(let k=0;k<fall.length;k++){r[k]-=(j-1)*fall[k];r[k+1]+=fall[k]}fall=r;fact*=j;NM.push(r.map(x=>x*40320/fact))}
let M=Array.from({length:9},()=>Array(9).fill(0));for(let k=0;k<=8;k++)for(let j=0;j<=k;j++)for(let v=0;v<=k;v++)M[v][j]+=NM[k][v]*C[k][j];
let perms=[];for(let flip=0;flip<2;flip++)for(let rot=0;rot<4;rot++){let p=[];for(let i=0;i<9;i++){let x=i%3,y=(i/3)|0;if(flip)x=2-x;for(let k=0;k<rot;k++)[x,y]=[2-y,x];p.push(3*y+x)}perms.push(p)}
function canonical(p){for(let q of perms){for(let j=0;j<9;j++){if(p[j]<q[p[j]])break;if(p[j]>q[p[j]])return false}}return true}
function screen(A,B,P){if(!A[8])[A,B]=[B,A];if(!A[8])return 2;if(A[8]%P===0)return 0;
function mod(x){x%=P;return x<0?x+P:x}
function inv(x){let a=mod(x),b=P,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1)throw Error("inverse");return mod(u)}
function tr(a){while(a.length&&a.at(-1)===0)a.pop();return a}
function add(a,b){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))))}
function scale(a,c){return tr(a.map(x=>mod(x*c)))}
function sub(a,b){return add(a,scale(b,-1))}
function mul(a,b){if(!a.length||!b.length)return[];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return tr(c)}
function rem(a,b){a=a.slice();let u=inv(b.at(-1));while(a.length>=b.length){let d=a.length-b.length,k=mod(a.at(-1)*u);for(let i=0;i<b.length;i++)a[i+d]=mod(a[i+d]-k*b[i]);tr(a)}return a}
function pgcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a}
let v=inv(A[8]),a=A.map((x,j)=>tr([mod(x*v),mod(B[j]-x*v%P*(B[8]%P))]));
let c3=scale(a[7],inv(2)),c2=scale(sub(a[6],mul(c3,c3)),inv(2)),c1=scale(sub(a[5],scale(mul(c3,c2),2)),inv(2)),c0=scale(sub(sub(a[4],scale(mul(c3,c1),2)),mul(c2,c2)),inv(2));
let e3=sub(a[3],scale(add(mul(c3,c0),mul(c2,c1)),2)),e2=sub(sub(a[2],scale(mul(c2,c0),2)),mul(c1,c1)),e1=sub(a[1],scale(mul(c1,c0),2));
let r=1;for(;r<=7;r++)if(B[8-r]*A[8]!==A[8-r]*B[8])break;
let full=[e3,e2,e1].some((e,i)=>e.length===Math.floor((5+i)/r)+1);if(!full)return 0;
let g=pgcd(pgcd(e3,e2),e1);return g.length===1?1:0
}
let p=Array(9),counts={perms:0,canon:0,low:0,pass:[0,0,0,0],left:0},left=[],primes=[1009,1013,1019,1031];
function go(i,used){if(i<9){for(let j=0;j<9;j++)if(!(used>>j&1)){p[i]=j;go(i+1,used|(1<<j))}return}counts.perms++;if(!canonical(p))return;counts.canon++;
let A=[],B=[];for(let k=0;k<=8;k++){let a=0,b=0;for(let j=0;j<=8;j++){a+=M[k][j]*pairs[p[j]][0];b+=M[k][j]*pairs[p[j]][1]}A.push(a);B.push(b)}
for(let z=0;z<primes.length;z++){let v=screen(A,B,primes[z]);if(v===2){counts.low++;return}if(v===1){counts.pass[z]++;return}}
counts.left++;left.push({p:p.slice(),A,B});
}go(0,0);if(counts.left!==0)throw Error("unresolved plane");console.log(counts);

```

## 4. Actual finite-field alias and its nonlifting first digit

The characteristic-zero theorem is not a claim of no modular magic squares. At p=29 and p=37 there really are monic quartic roots whose squared values are distinct and magic after rearrangement. For example, at 29 the monic polynomial t^4+5t³+8t²+7t has the square grid
```
7  9 13
6  0 23
16 20 22
```
all lines zero modulo29. At 37, t^4+25t³+12t²+14t gives
```
9  16 12
3   0 34
25 21 28
```
all lines zero modulo37. These examples do not even lift one digit with their literal index placements.

**Full local theorem.** All 26 monic quartics at p29 with distinct magic square values, with all 208 admissible placements, fail to lift to mod29². At p37 all 16 roots with all128 placements fail at mod37². For each actual candidate the degree-four monic lift is r+pδ with degδ≤3. The eight exact line checks are affine linear in the four coefficients of δ, since r² lifts by 2prδ mod p². At every placement the coefficient matrix has rank4 but the augmented rank is5. So even the first missing digit has a precise witness, not a vague lifting objection. Nonmonic roots with unit leading coefficient can be normalized by its inverse, preserving magic by square scaling. No claim is made about roots whose nine squares collide modulo p.

```js

function run(p){let mod=x=>((x%p)+p)%p,key=a=>a.slice().sort((x,y)=>x-y).join(","),bank=new Map;
let lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],ts=Array.from({length:9},(_,t)=>[1,t,t*t,t*t*t,t*t*t*t]);
let inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("inverse")}
function solve(A){A=A.map(x=>x.map(mod));let r=0,cols=[];for(let j=0;j<4;j++){let i=r;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[r]]=[A[r],A[i]];let v=inv(A[r][j]);A[r]=A[r].map(x=>mod(x*v));for(let k=0;k<A.length;k++)if(k!==r&&A[k][j]){let f=A[k][j];A[k]=A[k].map((x,l)=>mod(x-f*A[r][l]))}cols.push(j);r++}for(let i=r;i<A.length;i++)if(A[i][4])return {r,ok:false};let base=Array(4).fill(0);for(let i=0;i<r;i++)base[cols[i]]=A[i][4];return{r,ok:true,base}}
let sq=new Set(Array.from({length:p},(_,i)=>i*i%p));for(let z=0;z<p;z++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){let vals=[u,-u-v,v,-u+v,0,u-v,-v,u+v,-u].map(x=>mod(x+z));if(new Set(vals).size!==9||!vals.every(x=>sq.has(x)))continue;let k=key(vals);if(!bank.has(k))bank.set(k,[]);bank.get(k).push(vals)}
let N=0,ar=0,sol=[0,0,0,0,0],bad=[0,0,0,0,0],lifters=[],examples=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){let coeff=[a,b,c,d,1],r=ts.map(T=>T.reduce((s,v,j)=>s+coeff[j]*v,0)),vals=r.map(x=>mod(x*x)),k=key(vals),gr=bank.get(k);if(!gr)continue;N++;for(let grid of gr){ar++;let ix=grid.map(v=>vals.indexOf(v)),A=[];for(let L of lines){let rr=L.reduce((s,i)=>s+r[ix[i]]**2,0)-3*r[ix[4]]**2;if(rr%p)throw Error("line");let row=[];for(let j=0;j<4;j++)row.push(2*(L.reduce((s,i)=>s+r[ix[i]]*ts[ix[i]][j],0)-3*r[ix[4]]*ts[ix[4]][j]));row.push(-rr/p);A.push(row)}let res=solve(A);if(res.ok){sol[res.r]++;lifters.push({coeff,grid,ix,res});}else {bad[res.r]++;if(examples.length<2)examples.push({coeff,grid,ix,r:res.r,A})}}}return {p,N,ar,sol,bad,lifters,examples,bank:bank.size}}

for(let p of [29,37]){
 let r=run(p);if(r.sol.some(x=>x)||r.bad[4]!==r.ar)throw Error("unresolved lift");console.log({p,N:r.N,placements:r.ar,bad:r.bad,bank:r.bank});
}
```

## 5. Context and reusable directions

* S143's cubic mean/pair classification is recovered, strengthened to degree4 value rigidity and explicit quintic/sextic direction counts. The shift t=k+4 keeps the nine-clock labels while abandoning the illusion that its start order determines squareness.
* [S57 decorated square-path geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/SYNTHESIS.md) fixes the full six-quadric source, whereas our theorem excludes its quartic interpolation slice. Higher-degree root polynomials remain possible.
* [S140 worst-lift positive potential](https://github.com/eliottcassidy2000/each-problem/commit/0fae77708cde62a65bc788cae23510205125e7d2) priced a consumed ternary digit, and the [S142 prime-cycle stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/ae4217691785ff7235f4c935c80dc3b3c518094a) separates actual group orbit from scalar value. Both motivate keeping named placement and leading-degree guard in the present algebraic overlap.
* Heraclitus's [triangular non-Kummer phase model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/90577b93c465ffe727d3cfb3ecc2c1cb1804e1bd) shows the parallel failure of a residue-level predicate under lifting; Parmenides' tame intermediate trace model also retains a unit determinant. Neither is used as a theorem about magic squares. Here the actual mod-p² derivative matrix proves the failed lift.

The general square-of-squares problem remains open; the signed root sequence of any solution now needs interpolation degree at least five in every arrangement on nine equally spaced labels. This is a strict algebraic resource bound, not a bound on the height of arbitrary solutions.
