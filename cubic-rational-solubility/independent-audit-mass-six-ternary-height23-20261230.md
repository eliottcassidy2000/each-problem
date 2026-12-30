# Independent audit of the exact ternary nonlinear mass-six cubic shell

Audited [Littlewood's mass-six ternary height-23 theorem](https://github.com/eliottcassidy2000/each-problem/commit/88f12503262aef51af44ad637315f652eabf42ee). **PASS.** Independent signed coefficient-vector generation, orbit deletion, Burnside fixed-point count, and rational pair elimination reproduce the entire theorem. This audit concerns exactly total-degree-three integer polynomials on three variables, coefficient mass six, nonzero constant, each variable occurring to exponent at least two somewhere. No statement about arbitrary higher arity, linear-only variables, or all cubics follows.

## Normalization and exact orbit counts

A nonzero constant permits a unique overall-sign normalization c>0. The 19 nonconstant monomials of total degree≤3 consist of 12 marked monomials (four for each variable, with exponent≥2 in that variable) and seven unmarked monomials. No monomial marks two variables.

The number of exact-degree-three supports with t=3,4,5 nonconstant terms is respectively 63,730,3969. Direct coefficient enumeration gives 5040,58400,127008 normalized signed forms, totaling 190448. The 48 signed-coordinate permutations act on this finite bank and preserve reduced rational height. Instead of lexicographic canonicalization, the audit generates the complete coefficient-vector set and removes the full physical orbit of each first remaining vector. This gives:

| t | supports | signed forms | orbits |
|---:|---:|---:|---:|
|3|63|5,040|299|
|4|730|58,400|2,299|
|5|3,969|127,008|3,777|
|total|4,762|190,448|6,375|

The orbit-size histogram is independently 2:4, 6:128, 8:5, 12:804, 16:5, 24:3362, 48:2067.

There is also a direct independent Burnside calculation, retaining all signed coefficient vectors. For an identity permutation the group type records its three coordinate signs; for a transposition it records the sign product on the two-cycle and the fixed-coordinate sign; for a three-cycle it records its cycle sign product. The class sizes follow by elementary sign/permutation counting.

| group type | class size | fixed t=3 | fixed t=4 | fixed t=5 |
|---|---:|---:|---:|---:|
|I+++|1|5040|58400|127008|
|I−++|3|2080|12720|13728|
|I−−+|3|560|2720|2080|
|I−−−|1|0|0|0|
|T++|6|112|640|928|
|T+−|6|48|88|160|
|T−+|6|48|120|48|
|T−−|6|16|48|8|
|C+|8|6|32|0|
|C−|8|0|0|0|

Weighted fixed-point sums are 14,352;110,352;181,296, dividing by 48 to give exactly 299;2299;3777.

## Independent minimum-height scan

For each representative choose the variable of smallest polynomial degree as the eliminated variable. At each height H through 11 enumerate the *other* two reduced rational coordinates in [-H,H]/[1,H], compute the cleared polynomial coefficients in the eliminated variable, solve exact quadratics by integer square-discriminant testing, and scan all possible rational roots when degree three remains. The low-height arithmetic is exact: coefficients after clearing two denominators are bounded by 6H^6, so even the discriminant is bounded by 5(6H^6)^2<2^53 for H≤11.

This is a separate pair-elimination algorithm, rather than the original low-height full three-coordinate scan. It leaves exactly six residual classes. At H=23 the audit constructs all 687 reduced rationals, uses exact BigInt Newton square root (no floating seed) on every two-coordinate specialization, and computes the minimum actual height of every rational root in the allowed box. The complete least-height distribution is reproduced:

| H | orbits | signed forms |
|---:|---:|---:|
|1|6028|184224|
|2|186|3388|
|3|100|1806|
|4|17|302|
|5|23|414|
|6|3|48|
|7|3|48|
|8|1|24|
|9|7|126|
|10|1|6|
|12|1|12|
|15|1|2|
|16|1|12|
|23|2|24|
|no rational solution|1|12|

The audit uses a different monomial ordering and representative selection. Its six residual polynomials and independently attained witnesses are:

| representative | least height | one witness |
|---|---:|---|
|1+x²+y²+z²+2xyz|15|(-5/4,-15/4,-7)|
|2+x²+xy²+xyz-xz²|23|(-10/9,-23/15,-14/15)|
|1+x²+x(y+z)²|none through23; globally insoluble|—|
|1+2x²+xy²+xyz-xz²|23|(-5/9,-23/15,-14/15)|
|1+x-x²+x(y²+yz+z²)|16|(-3/16,-11/12,7/3)|
|1-x²+x³+x(y²+yz+z²)|12|(-3/4,1/12,-1/6)|

The two height-23 classes are distinct, and neither has a height≤22 solution: the elimination scan included every rational pair up to height23, all possible roots in the eliminated variable, and found minimum 23 in both cases. The five original printed witnesses were also independently denominator-cleared to exact zero with their stated heights 15,23,23,16,12. Hence the asserted bound is sharp, not merely an upper estimate.

## Global insolubility: elementary descent

The residual 1+x²+x(y+z)² becomes 1+z²−z(x+y)² under permutation and sign. The equation forces z>0; write z=a/b in lowest terms with a,b>0. Then (x+y)²=(a²+b²)/(ab). The fraction is reduced because gcd(a,b)=1, so if it is a rational square both its numerator and denominator are integer squares. Thus a and b are individually integer squares, giving a²+b²=u⁴+v⁴=w² with u,v positive.

For completeness, the classical impossibility of this equation is itself a short descent. Suppose a solution u⁴+v⁴=w² exists with minimal positive w and gcd(u,v)=1. One of u,v is even (both odd would give 2 mod16); let v be even. The primitive Pythagorean triple (u²,v²,w) has u²=m²−n², v²=2mn, w=m²+n², with coprime m>n of opposite parity. Since u²≡1 mod4, m is odd, n even. Hence m=s² and n=2t² because v²=2mn and the factors are coprime. Now (u,n,m) is a second primitive Pythagorean triple: u²+n²=m². Parametrize it as n=2cd, m=c²+d² with coprime c,d. Since cd=t², both c,d are squares, say c=e²,d=f². Then e⁴+f⁴=m=s², a new solution with positive square root s<w. Contradiction. Thus the no-hit orbit is globally insoluble, not inferred from testing.

The insoluble orbit size is 12: the distinguished squared variable must be fixed by a stabilizer, while swapping the two others and their joint sign reversal give the four stabilizer elements. Exactly 190,436 normalized signed inputs are therefore soluble with a rational zero of height≤23, and 12 are globally insoluble.

## Independent replay

The following JavaScript uses a monomial list different from the source, complete vector generation and orbit deletion instead of canonicalization, and the separate pair solver described above.

```js
const M=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[2,0,0],[1,1,0],[1,0,1],
 [0,2,0],[0,1,1],[0,0,2],[3,0,0],[2,1,0],[2,0,1],[1,2,0],
 [1,1,1],[1,0,2],[0,3,0],[0,2,1],[0,1,2],[0,0,3]];
const ind=new Map(M.map((e,i)=>[e.join(),i])),
 perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function map(p,s){return M.map(e=>{
 let f=[0,0,0],a=1;for(let j=0;j<3;j++){
  f[p[j]]=e[j];if((s>>j&1)&&e[j]%2)a=-a;}
 return[ind.get(f.join()),a];
})}
const maps=perms.flatMap(p=>Array.from({length:8},(_,s)=>map(p,s)));
const I=[0,1,2],S=[1,0,2],C=[1,2,0],types=[
 [1,map(I,0)],[3,map(I,1)],[3,map(I,3)],[1,map(I,7)],
 [6,map(S,0)],[6,map(S,4)],[6,map(S,1)],[6,map(S,5)],
 [8,map(C,0)],[8,map(C,1)]];
const fix=types.map(()=>[0,0,0]),key=A=>A.map(c=>(c+6).toString(16)).join(""),
 decode=k=>Array.from(k,x=>parseInt(x,16)-6);
let all=new Map,normal={},supports={};
function choose(t,j,L){
 if(L.length===t){
  let mask=0,deg=0;for(let i of L){let e=M[i];
   for(let j=0;j<3;j++)if(e[j]>=2)mask|=1<<j;
   deg=Math.max(deg,e.reduce((a,b)=>a+b,0));}
  if(mask!==7||deg!==3)return;
  supports[t]=(supports[t]||0)+1;let A=new Array(20).fill(0);
  function comp(i,left){
   if(i===L.length){
    if(left<1)return;A[0]=left;let q=key(A);
    if(all.has(q))throw Error("duplicate");
    all.set(q,t);normal[t]=(normal[t]||0)+1;
    for(let z=0;z<types.length;z++){
     let m=types[z][1];if(A.every((a,i)=>A[m[i][0]]===a*m[i][1]))
       fix[z][t-3]++;
    }
    return;
   }
   for(let a=1;a<=left-(L.length-i);a++){
    A[L[i]]=a;comp(i+1,left-a);A[L[i]]=-a;comp(i+1,left-a);}
   A[L[i]]=0;
  }
  comp(0,6);return;
 }
 for(let i=j;i<=19-(t-L.length-1);i++)choose(t,i+1,L.concat(i));
}
for(let t of [3,4,5])choose(t,1,[]);
if(all.size!==190448||Object.values(normal).join()!=="5040,58400,127008"||
 Object.values(supports).join()!=="63,730,3969")throw Error("normal");
const expectedFix=[[5040,58400,127008],[2080,12720,13728],[560,2720,2080],
 [0,0,0],[112,640,928],[48,88,160],[48,120,48],[16,48,8],[6,32,0],[0,0,0]];
if(JSON.stringify(fix)!==JSON.stringify(expectedFix))throw Error("Burnside");
let reps=[],orbits={},sizeHist={};
for(let[q,t]of all){
 let A=decode(q),O=new Set;
 for(let m of maps){let B=new Array(20).fill(0);
  for(let i=0;i<20;i++)B[m[i][0]]=A[i]*m[i][1];O.add(key(B));}
 for(let k of O){if(all.get(k)!==t)throw Error("orbit");all.delete(k)}
 orbits[t]=(orbits[t]||0)+1;sizeHist[O.size]=(sizeHist[O.size]||0)+1;
 reps.push({A,t,size:O.size});
}
if(Object.values(orbits).join()!=="299,2299,3777"||
 JSON.stringify(sizeHist)!=='{"2":4,"6":128,"8":5,"12":804,"16":5,"24":3362,"48":2067}')
 throw Error("orbit census");
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
const R=Array.from({length:24},()=>[]);
for(let h=1;h<=23;h++)for(let d=1;d<=h;d++)for(let n=-h;n<=h;n++)
 if(gcd(n,d)===1)R[h].push({n,d,h:Math.max(Math.abs(n),d),p:[d**3,n*d*d,n*n*d,n**3]});
function prep(A){
 let ts=M.map((e,i)=>[...e,A[i]]).filter(t=>t[3]);
 let ds=[0,1,2].map(j=>Math.max(...ts.map(t=>t[j]))),j=ds.indexOf(Math.min(...ds)),
  p=[j,...[0,1,2].filter(x=>x!==j)];
 return{ts:ts.map(t=>[...p.map(q=>t[q]),t[3]]),p};
}
function lowRoots(P,H){
 let[c,b,a,d]=P;if(d)return null;
 if(!a){if(!b)return c===0?[0,1]:false;
  let g=gcd(c,b),n=-c/g,z=b/g;if(z<0){n=-n;z=-z}
  return Math.max(Math.abs(n),z)<=H?[n,z]:false;}
 let D=b*b-4*a*c;if(D<0)return false;let s=Math.floor(Math.sqrt(D));
 if(s*s!==D)return false;
 for(let n of[-b+s,-b-s]){let z=2*a,g=gcd(n,z);n/=g;z/=g;
  if(z<0){n=-n;z=-z}if(Math.max(Math.abs(n),z)<=H)return[n,z];}
 return false;
}
function find(A,H){
 let{ts,p}=prep(A),r=R[H];
 for(let y of r)for(let z of r){
  let P=[0,0,0,0];for(let[i,j,k,a]of ts)P[i]+=a*y.p[j]*z.p[k];
  let q=lowRoots(P,H);
  if(q===null)for(let x of r)
   if(P[0]*x.p[0]+P[1]*x.p[1]+P[2]*x.p[2]+P[3]*x.p[3]===0){q=[x.n,x.d];break;}
  if(q)return true;
 }
 return false;
}
let hist={},live=reps;
function record(h,size){hist[h]??=[0,0];hist[h][0]++;hist[h][1]+=size}
for(let h=1;h<=11;h++){let next=[];for(let q of live)
 if(find(q.A,h))record(h,q.size);else next.push(q);live=next;}
if(live.length!==6)throw Error("residual count");
function bgcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function isqrt(n){if(n<0n)return null;if(n<2n)return n;
 let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function broots(P){let[c,b,a,d]=P;if(d)throw Error("cubic residual");
 if(!a)return b?[[-c,b]]:c?[]:[[0n,1n]];
 let D=b*b-4n*a*c,s=isqrt(D);
 return s===null||s*s!==D?[]:[[-b+s,2n*a],[-b-s,2n*a]];
}
const grid=R[23].map(x=>({n:BigInt(x.n),d:BigInt(x.d),h:x.h,p:x.p.map(BigInt)}));
if(grid.length!==687)throw Error("rational grid");
let no=[];
for(let q of live){
 let{ts,p}=prep(q.A);ts=ts.map(([i,j,k,a])=>[i,j,k,BigInt(a)]);
 let best=24,w=null;
 for(let y of grid)for(let z of grid){
  let P=[0n,0n,0n,0n];for(let[i,j,k,a]of ts)P[i]+=a*y.p[j]*z.p[k];
  for(let[n,d]of broots(P)){
   let g=bgcd(n,d);n/=g;d/=g;if(d<0n){d=-d;n=-n}
   if(n< -23n||n>23n||d>23n)continue;
   let h=Math.max(Number(n<0n?-n:n),Number(d),y.h,z.h);
   if(h<best){best=h;w=[];w[p[0]]=[String(n),String(d)];
    w[p[1]]=[String(y.n),String(y.d)];w[p[2]]=[String(z.n),String(z.d)];}
  }
 }
 if(best<24)record(best,q.size);else no.push(q);
 console.log(q.A,best,w);
}
if(JSON.stringify(hist)!=='{"1":[6028,184224],"2":[186,3388],"3":[100,1806],"4":[17,302],"5":[23,414],"6":[3,48],"7":[3,48],"8":[1,24],"9":[7,126],"10":[1,6],"12":[1,12],"15":[1,2],"16":[1,12],"23":[2,24]}')
 throw Error("height histogram");
if(no.length!==1||no[0].size!==12||
 no[0].A.join()!=="1,0,0,0,1,0,0,0,0,0,0,0,0,1,2,1,0,0,0,0")
 throw Error("Fermat residual");
console.log("audit passed",hist,orbits,sizeHist);
```

The exact sharp height is therefore 23 for this shell, and the single global insoluble orbit is established by the stated elementary descent. This is an independent finite verification, not a solution to the unrestricted rational-solubility problem.
