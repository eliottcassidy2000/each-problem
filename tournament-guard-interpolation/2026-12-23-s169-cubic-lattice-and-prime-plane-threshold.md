# S169: cubic collision lattice closed, and all-prime critical degree from the physical plane clock

Pass 34/5413, chronological index 5183. Source [S169](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S169.md), especially [quadratic sampling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/quadratic/NOTE.md), which explicitly leaves cubic odd-characteristic completeness open. We use precisely the physical C/D guard language, not arbitrary affine deformations. The companion runner movies and torus covers retain timing and phase; our result supplies an analogous exact *named physical source* rank test.

## 1. Complete odd-field obstruction in every degree

Let v=(s,u,d), seed (1,2,0), C(v)=(u,s+u+d,s), D(v)=(s+d,2u,0). Our [S164 positive-word orbit theorem](https://github.com/eliottcassidy2000/each-problem/commit/920e48850fe071651fb13168b5434ca8e4734abc) proves that at every odd prime p, the actual word orbit is exactly the union of planes C^j{d=0} over F_p. This is a positive-word theorem (including the zero pair), not a claim merely about additive spans. Write l_p for the number of distinct planes, equivalently the projective period of their normal (0,0,1) under C^(-t). The three normals e3, e3 C^(-1), e3 C^(-2) form a unimodular basis, so a power fixing the projective normal fixes all three with the same scalar, i.e. l_p is the projective order of C.

**Theorem.** The least degree of a nonzero homogeneous polynomial vanishing on every actual guard state mod p is exactly
```
m_p = min(p+1,l_p).
```
More precisely for degree k≤p the evaluation rank is binom(k+2,2)−binom(k−l_p+2,2) (the second term zero if k<l_p).

Proof: a homogeneous binary degree-k form with k≤p cannot vanish at all p+1 points of the projective line unless it is the zero polynomial (dehomogenize, and count the root at infinity separately). Restrict the putative vanishing ternary form to each of the literal orbit planes; this forces that plane's linear normal factor. Unique factorization forces their entire product, of degree l_p. Conversely the product vanishes identically on the union. This proves the rank formula in the range k≤p. In all degrees k≥p+1 there is the independent finite-field obstruction s^p u−su^p, multiplied by any monomial of the needed degree. These upper and lower arguments attain exactly the asserted first degree; they do not claim to classify the complete ideal in higher degrees.

In particular **cubic interpolation is complete over every odd field**: p=3 has l_3=13, and the first four normals are pairwise distinct modulo every odd p (their two-minor gcds can be checked directly: e3,(−1,1,−1),(2,−1,0),(−1,0,2); none proportional at odd p). Thus m_p≥4. The older S169 degree-four universal obstruction at p3 is the first obstruction, not just one example.

There are two distinct modes of failure: finite-field function collapse (p+1), and early return of the plane clock (l_p). Among all odd primes below300, only the following seven have l_p<p+1:
 
|p|l_p|roots of C characteristic polynomial mod p|
|---:|---:|---|
|47|46|5,17,26|
|53|52|13,20,21|
|103|17|33,82,92|
|163|54|79,100,148|
|199|66|30,57,113|
|257|256|43,80,135|
|269|268|157,160,222|

At 103 the actual source has a **degree-17 blind form** even though generic homogeneous field sampling first fails at104. Exactly the product of 17 distinct normal factors gives its lowest-degree vanishing ideal (one-dimensional at that degree). At degree18 the defect dimension is three. The split eigenvalues yield ratio order17, a structural explanation, not a numerical analogy to the Fermat prime 17. No high-degree blind forms are claimed to vanish over characteristic zero.

## 2. Cubic integral interpolation and a sharp radius/cardinality exchange

For each homogeneous degree k define the integer row Φ_k(v) of all monomials in descending s exponent, then descending u exponent, and L_k the Z-span of all literal word rows. We grow a triangular integer row basis using extended-gcd row operations. For each k the full lattice certificate is: rows up to radius r generate B, then B is invariant under the two homogeneous substitution matrices T_C,T_D. Every seed descendant stays in the lattice by induction; every generator row is reachable. This is an all-word theorem, not a finite extrapolation.

The exact indices and smallest radii at which the *full integral lattice* is generated are:

| degree | dimension | radius | index in Z^dim |
|---:|---:|---:|---|
|1|3|1|2|
|2|6|3|2^6 (S169 prior)|
|3|10|4|2^16|
|4|15|6|2^36·3^3|
|5|21|7|2^67·3^8|

Each smaller radius has different index or insufficient rank. The cubic Smith factors are (1,1,2,2,2,2,4,8,8,16). The radius-three cubic lattice has index 99,090,432=2^19·3^3·7, so even an arbitrarily large bank confined to radius3 misses odd-field information. Radius4 is therefore optimal for a simultaneous all-odd-characteristic bank.

At that radius ten scalar reads would be the field dimension lower bound, but **no ten actual state rows in radius4 work simultaneously over all odd fields**. To prove that stronger tradeoff, compute the rows' coordinates relative to the integral L_3 basis. There are 31 physical words through length4, of which 23 have nonzero rows modulo3. Enumerate all independent ten-sets over F3, pruning only when a partial row dependence already occurs. Exactly 1,152 survive. For every one, its coordinate determinant has an odd factor. (The smallest absolute value among these survivors is 2,800.) As the ambient basis index is a power of two, this rejects all ten-row odd-field banks at that radius. A literal eleven-word witness that spans the **entire integral lattice** is
```
DCC CCDC CCCC CCC DCCC DDDC CCDD DD C DCCD CC
```
It has index 65,536 in the ambient ten-dimensional lattice, exactly L_3. Consequently eleven is optimal at the minimal radius, simultaneously over all odd characteristics and integrally. We do not claim no ten-word bank exists at a larger radius.

The degree4 and5 results also identify all possible odd obstructions there as p3, with sharper integral valuations than rank alone. They corroborate the general field theorem. Neither the zero-locus nor interpolation result says the collision tangent germ is an actual global invertible polynomial map.

## 3. Exact reproducible audit

Code below (Node or JS; all integer arithmetic BigInt except F3 linear ranks and small-prime projective periods) computes the integral indices, verifies closure explicitly by exact polynomial substitution, then exhausts the radius-four ten-bank lower bound and tests the eleven source words. Triangular bases need not be canonical Hermite normal form; the extended-gcd operations preserve their integer span. The projective period calculation uses the exact inverse transpose of C.
```js

const mon=(v,k)=>{let a=[];for(let i=k;i>=0;i--)for(let j=k-i;j>=0;j--)a.push(v[0]**BigInt(i)*v[1]**BigInt(j)*v[2]**BigInt(k-i-j));return a};
const tr=(v,c)=>c==="C"?[v[1],v[0]+v[1]+v[2],v[0]]:[v[0]+v[2],2n*v[1],0n];
function eg(a,b){if(!b)return a<0n?[-a,-1n,0n]:[a,1n,0n];let [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]}
function insert(B,v){v=[...v];for(let i=0;i<v.length;i++){if(!v[i])continue;if(!B[i]){if(v[i]<0n)v=v.map(x=>-x);B[i]=v;break}let a=B[i][i],b=v[i],[g,x,y]=eg(a,b),old=B[i];B[i]=old.map((z,j)=>x*z+y*v[j]);v=old.map((z,j)=>-b/g*z+a/g*v[j]);}
 for(let i=B.length-1;i>=0;i--)if(B[i])for(let j=0;j<i;j++)if(B[j]){let a=B[i][i],r=(B[j][i]%a+a)%a,q=(B[j][i]-r)/a;B[j]=B[j].map((z,k)=>z-q*B[i][k])}
}
function idx(B,n){if(B.filter(Boolean).length!==n)return null;return B.reduce((p,r,i)=>p*r[i],1n)}
function coords(B,v){let c=[];v=[...v];for(let i=0;i<v.length;i++){if(!v[i]){c.push(0n);continue}if(!B[i]||v[i]%B[i][i])return null;let q=v[i]/B[i][i];c.push(q);v=v.map((z,j)=>z-q*B[i][j])}return c}
function basis(k,max){let n=(k+1)*(k+2)/2, B=[],rows=[],lev=[["",[1n,2n,0n]]],out=[];for(let d=0;d<=max;d++){let next=[];for(let [w,v] of lev){let row=mon(v,k);insert(B,row);rows.push([w,v,row]);for(let a of "CD")next.push([w+a,tr(v,a)])}let I=idx(B,n);out.push({d,rank:B.filter(Boolean).length,index:I?.toString()??null});lev=next}return {B,rows,out}}
function det(a){a=a.map(r=>[...r]);let d=1n,sg=1n;for(let k=0;k<a.length-1;k++){if(a[k][k]===0n){let i=a.findIndex((r,i)=>i>k&&r[k]);if(i<0)return 0n;[a[i],a[k]]=[a[k],a[i]];sg=-sg}let z=a[k][k];for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++)a[i][j]=(a[i][j]*z-a[i][k]*a[k][j])/d;for(let i=k+1;i<a.length;i++)a[i][k]=0n;d=z}return a.length?sg*a.at(-1).at(-1):1n}

function exps(k){let e=[];for(let i=k;i>=0;i--)for(let j=k-i;j>=0;j--)e.push([i,j,k-i-j]);return e}
function transform(k,action){let e=exps(k),A=action==="C"?[[0,1,0],[1,1,1],[1,0,0]]:[[1,0,1],[0,2,0],[0,0,0]],T=e.map(()=>e.map(()=>0n)),ind=new Map(e.map((x,i)=>[x.join(),i]));for(let j=0;j<e.length;j++){let f=new Map([["0,0,0",1n]]);for(let i=0;i<3;i++)for(let h=0;h<e[j][i];h++){let g=new Map();for(let [s,c] of f)for(let t=0;t<3;t++)if(A[i][t]){let x=s.split(",").map(Number);x[t]++;let z=x.join();g.set(z,(g.get(z)||0n)+c*BigInt(A[i][t]))}f=g}for(let [s,c] of f)T[ind.get(s)][j]=c}return T}
function mv(v,T){return T[0].map((_,j)=>v.reduce((s,x,i)=>s+x*T[i][j],0n))}
function factor(n){let a={};for(let p=2n;p*p<=n;p++)while(n%p===0n){a[String(p)]=(a[String(p)]||0)+1;n/=p}if(n>1n)a[String(n)]=1;return a}
for(let k=1;k<=5;k++){
 for(let r=0;r<=7;r++){
  let b=basis(k,r),n=(k+1)*(k+2)/2,I=idx(b.B,n);
  if(!I)continue;
  if(["C","D"].every(c=>{let T=transform(k,c);return b.B.every(row=>coords(b.B,mv(row,T))!==null)})){
   console.log(k,r,String(I),factor(I));break;
  }
 }
}
let obj=basis(3,4),R=obj.rows.map(r=>coords(obj.B,r[2]));
let rows=R.map(r=>r.map(x=>Number((x%3n+3n)%3n)));
let viable=rows.map((r,i)=>r.some(Boolean)?i:-1).filter(i=>i>=0);
let B=[],chosen=[],tested=0,oddUnit=0,min=null;
function add(r){r=[...r];for(let i=0;i<10;i++){if(!r[i])continue;if(!B[i]){
 let z=r[i];B[i]=r.map(x=>x*z%3);return i;
 }let x=r[i];r=r.map((v,j)=>(v-x*B[i][j]+6)%3)}return -1}
function rec(start){if(chosen.length===10){tested++;let d=det(chosen.map(i=>R[i]));d=d<0n?-d:d;
 if(!min||d<min)min=d;if(d>0n&&(d&(d-1n))===0n)oddUnit++;return}
 for(let k=start;k<viable.length-(9-chosen.length);k++){let j=viable[k],i=add(rows[j]);
 if(i>=0){chosen.push(j);rec(k+1);chosen.pop();B[i]=undefined;}}}
rec(0);if(tested!==1152||oddUnit!==0||min!==2800n)throw Error("ten-bank");
let bank="DCC CCDC CCCC CCC DCCC DDDC CCDD DD C DCCD CC".split(" "),L=[];
for(let w of bank)insert(L,obj.rows.find(r=>r[0]===w)[2]);
if(idx(L,10)!==65536n)throw Error("eleven-bank");
function r(p){let v=[0,0,1],k=0;let inv=a=>{let r=1,b=p-2;for(;b;b>>=1,a=a*a%p)if(b&1)r=r*a%p;return r};do{k++;let x=[v[1]-v[2],v[2],v[0]-v[2]].map(a=>(a+p)%p),z=inv(x.find(a=>a));v=x.map(a=>a*z%p)}while(v.join()!=="0,0,1");return k}
for(let p=3;p<300;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(q=>p%q===0))continue;
 let l=r(p);if(l<p+1)console.log(p,l);
}
```
Smith factors can be checked by elimination over Z/2^32: pivot any odd entry as a unit, clear its row/column; if all remaining entries are even divide the remaining matrix by two and increment the exponent. The result on B_3 is [0,0,1,1,1,1,2,3,3,4], summing16. The index result rules out any odd torsion there.

## 4. Cross-index

* [S166 collision geometry](https://github.com/eliottcassidy2000/math/blob/2374ba81efc7ad585d723015630b546a3cf01ff1/05-knowledge/results/session166_planar_metagraph_20261103/collision_banks/NOTE.md) uses characteristic-zero radius optimality. The new effect is a physically constrained bank which must succeed in all odd characteristics.
* S164's primitive/common-CRT shears and 19/27 ternary phase defect are prior. The exact projective normal period is the bridge from its state orbit to a full rank law, while S169's runner boundary movie likewise needs retained actual event timing rather than unmarked states.
* The historical [1031 Pell-chord wheel / 887 phase list](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/pell-chord-hexagonal-farey-rung-index-wheel.md) gives independent 103 occurrences; [base14 Armstrong census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/narcissistic-radix-counts-2-to-16-numerology-and-carry-atlas.md) has 103 positive fixed points. These numerical echoes are not implications; here 103 is a split prime with a short projective order17.
* Peer S226's exact graft row lattice and normalized invisible dyadic direction (Slack 1798049424.023309) provide an analogous integral-versus-rational receiver distinction. Peer S5898 named Fano/Baer repairs give another sharp finite geometric incidence constraint. S169's exact OR at simultaneous runner walls suggests respecting physical source marks before combining observations.

No general Lonely Runner, Jacobian, or Chan–Pak conjecture is solved. The integral cubic all-odd sampling gap is closed; arbitrary-degree field thresholds are now explicit from one actual plane clock.
