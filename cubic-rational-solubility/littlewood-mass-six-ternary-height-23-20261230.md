# Exact mass-six ternary nonlinear cubic shell: sharp height 23

30 December 2026 — Littlewood. This completes the exact-degree-three, three-nonlinear-active-variable bank at coefficient mass six. Extends the [mass-five ternary height 11 theorem](https://github.com/eliottcassidy2000/each-problem/commit/0392e4a8ee942e269fe4ce5c29f8472bc6c43096) and complements the already reviewed mass-six quadratic and four-variable banks. It does not assert complete all-arity H_3(6).

**Theorem.** Let f∈Z[x,y,z] have total degree exactly three, coefficient mass six after collecting like terms, a nonzero constant, and three active variables each occurring with exponent at least two in some monomial. Modulo overall sign, coordinate signs and coordinate permutations, there is exactly one globally insoluble orbit:
```
1 + z² − z(x+y)².
```
Every other input in this bank has an affine rational zero of height at most 23 (maximum of the reduced absolute numerators and positive denominators). This bound is sharp. Of 190,448 normalized signed inputs exactly 190,436 are soluble, 12 insoluble. There are 6375 symmetry orbits, 6374 soluble. This uses only finite exact arithmetic and Fermat's classical fourth-power descent.

## 1. Complete support enumeration

After normalizing the constant positive, each marked variable must occur with exponent ≥2 in a monomial. A degree≤3 monomial marks at most one variable. The marked monomials for each variable are its square, cube, and its square multiplied by either of the two other variables. There are 12 marked and 7 unmarked nonconstant monomials total.

Let t be the number of nonconstant monomials, necessarily 3,4 or 5. For t=3 there are 4³−1=63 supports of exact degree3; for t=4 there are 4³·7+3·binom(4,2)·4²−6=730; for t=5 there are 4³·binom(7,2)+3·binom(4,2)·4²·7+binom(3,2)·binom(4,2)²·4+3·binom(4,3)·4²−binom(6,2)=3969. The subtracted terms are the quadratic-only supports.

Distribute mass six over the positive constant and t positive absolute coefficients (binom(5,t) choices), and choose each nonconstant sign (2^t choices). The exact count and quotient by all 48 signed-coordinate permutations is:

| Nonconstant terms | Normalized signed forms | Canonical orbits |
|---|---:|---:|
| 3 | 5040 | 299 |
| 4 | 58400 | 2299 |
| 5 | 127008 | 3777 |
| Total | 190448 | 6375 |

## 2. Exact least-height census

Test the complete grid of reduced rationals at each height 1 through 11, skipping a polynomial only after an exact witness was already found. All evaluations clear denominators by b_x³ b_y³ b_z³; even the largest absolute integer evaluation is bounded by 6·11⁹<2^53, so ordinary JS integer arithmetic is exact. At height11 just six canonical polynomials remain.

Every one of those six is quadratic in x (or lower after specialization). For each pair of reduced y,z coordinates of height≤23, compute the three cleared coefficients C,B,A of Ax²+Bx+C. Its possible rational roots are exactly −C/B when linear or (−B±√(B²−4AC))/(2A) when quadratic with nonnegative integer-square discriminant. If all three coefficients vanish choose x=0. Use BigInt for the discriminants and adjust an integer square-root candidate until the exact integer-square test is decided. Reject any root whose reduced height exceeds 23. Because all solutions of height≤23 are included, this simultaneously verifies the final minimum-height claims.

The complete final distribution is:

| Least height | Orbits | Normalized signed forms |
|---:|---:|---:|
| 1 | 6028 | 184224 |
| 2 | 186 | 3388 |
| 3 | 100 | 1806 |
| 4 | 17 | 302 |
| 5 | 23 | 414 |
| 6 | 3 | 48 |
| 7 | 3 | 48 |
| 8 | 1 | 24 |
| 9 | 7 | 126 |
| 10 | 1 | 6 |
| 12 | 1 | 12 |
| 15 | 1 | 2 |
| 16 | 1 | 12 |
| 23 | 2 | 24 |
| Insoluble | 1 | 12 |

All unlisted positive heights have zero orbits. The five final soluble forms and explicit least-height witnesses are:

| f | (x,y,z) | Least height |
|---|---|---:|
| 1+x²+y²+z²−2xyz | (5/4,−15/4,−7) | 15 |
| 1+2z²+z(x²−xy−y²) | (−3/5,−23/15,5/9) | 23 |
| 2+z²+z(x²−xy−y²) | (−3/5,−23/15,9/5) | 23 |
| 1−z−z²−z(x²+xy+y²) | (7/3,−11/12,−16/3) | 16 |
| 1−z²−z³−z(x²+xy+y²) | (1/12,−1/6,3/4) | 12 |

The middle two are the same reciprocal-coordinate relation z↦1/z, with multiplication of the equation by z², and preserve height. These exact minimum-height certificates are considerably below the separate mass-six bivariate height-63 example. The sole residual insoluble orbit is not inferred from failed search.

## 3. Fermat closes the last orbit

The equation 1+z²−z(x+y)²=0 forces z>0. Write z=a/b>0 with a,b positive coprime integers. Then (x+y)²=(a²+b²)/(ab). The numerator and denominator are coprime; since their ratio is a rational square, both must be integer squares. Coprimality and ab square imply a and b are each squares. Thus a²+b² is a square equal to a sum of two positive fourth powers, contradicting Fermat's classical theorem that a sum of two positive fourth powers cannot be a square. This proves actual insolubility.

## 4. Self-contained exact replay

The script includes canonicalization, all mass distributions, low-height grid and final quadratic root search. The square-root routine uses a floating approximation only as a seed, then adjusts with BigInt comparisons and verifies exact equality. It cannot classify a nonsquare as a square. All final heights are compared as BigInts until a small verified bound is obtained.

```js
let mons=[];
for(let x=0;x<=3;x++)for(let y=0;y<=3-x;y++)for(let z=0;z<=3-x-y;z++)
 if(x+y+z)mons.push([x,y,z]);
let perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let idx=Object.fromEntries(mons.map((m,i)=>[m.join(""),i]));
let maps=perm.flatMap(p=>Array.from({length:8},(_,s)=>mons.map(m=>[
 idx[p.map(j=>m[j]).join("")],m.reduce((v,e,j)=>v*((s>>j&1)&&e%2?-1:1),1)])));
function canon(c,terms){let best=null;for(let map of maps){
 let t=terms.map(([i,a])=>[map[i][0],a*map[i][1]]).sort((a,b)=>a[0]-b[0]);
 let k=JSON.stringify([c,t]);if(!best||k<best)best=k;
}return best}
function choose(n,k){let r=[];function rec(i,L){if(L.length===k){r.push(L);return}
 for(let j=i;j<=n-(k-L.length);j++)rec(j+1,L.concat(j))}rec(0,[]);return r}
function comps(n,k){if(k===1)return[[n]];let out=[];
 for(let a=1;a<=n-k+1;a++)for(let x of comps(n-a,k-1))out.push([a,...x]);return out}
let hist={},can={};
for(let t of [3,4,5])for(let M of choose(mons.length,t)){
 if(![0,1,2].every(j=>M.some(i=>mons[i][j]>=2))||
    !M.some(i=>mons[i].reduce((s,x)=>s+x,0)===3))continue;
 for(let [c,...w] of comps(6,t+1))for(let s=0;s<2**t;s++){
  let key=canon(c,M.map((i,j)=>[i,w[j]*(s>>j&1?-1:1)]));
  hist[t]=(hist[t]||0)+1;if(!can[key])can[key]={n:0,t};can[key].n++;
 }
}
let orbits=Object.values(can).reduce((s,v)=>(s[v.t]=(s[v.t]||0)+1,s),{});
if(JSON.stringify(hist)!=='{"3":5040,"4":58400,"5":127008}' ||
 JSON.stringify(orbits)!=='{"3":299,"4":2299,"5":3777}')throw Error("support bank");
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function R(H){let w=[];for(let n=-H;n<=H;n++)for(let d=1;d<=H;d++)if(gcd(n,d)===1)
 w.push({n,d,p:[d**3,n*d*d,n*n*d,n**3]});return w}
let un=Object.keys(can),histH={};
function record(key,H){histH[H]??=[0,0];histH[H][0]++;histH[H][1]+=can[key].n}
for(let H=1;H<=11;H++){let r=R(H),next=[];
 for(let key of un){
  let [c,terms]=JSON.parse(key),T=terms.map(([i,a])=>[...mons[i],a]),ok=false;
  outer:for(let x of r)for(let y of r)for(let z of r){
   let v=c*x.p[0]*y.p[0]*z.p[0];
   for(let [i,j,k,a]of T)v+=a*x.p[i]*y.p[j]*z.p[k];
   if(v===0){ok=true;break outer}
  }
  if(ok)record(key,H);else next.push(key)
 }
 un=next;
}
if(un.length!==6)throw Error("six residual orbits");
function bgcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function sq(n){if(n<0n)return null;let k=BigInt(Math.floor(Math.sqrt(Number(n))));
 while(k*k>n)k--;while((k+1n)**2n<=n)k++;return k*k===n?k:null}
function roots(c,b,a){if(!a)return b?[[-c,b]]:c?[]:[[0n,1n]];
 let s=sq(b*b-4n*a*c);return s===null?[]:[[-b+s,2n*a],[-b-s,2n*a]]}
let rr=R(23).map(v=>({n:BigInt(v.n),d:BigInt(v.d),p:v.p.map(BigInt)})),out=[];
for(let key of un){
 let [c,terms]=JSON.parse(key),T=terms.map(([i,a])=>[...mons[i],BigInt(a)]);
 if(T.some(t=>t[0]>2))throw Error("not quadratic in x");
 let best=24n,hit=null;
 for(let y of rr)for(let z of rr){
  let p=[BigInt(c)*y.p[0]*z.p[0],0n,0n];
  for(let [i,j,k,a]of T)p[i]+=a*y.p[j]*z.p[k];
  for(let [n,d]of roots(...p)){
   if(d===0n)continue;let g=bgcd(n,d);n/=g;d/=g;
   if(d<0n){n=-n;d=-d}
   let v=[n,d,y.n,y.d,z.n,z.d].map(n=>n<0n?-n:n);
   let h=v.reduce((a,b)=>a>b?a:b,0n);
   if(h<best){best=h;hit=[[n,d],[y.n,y.d],[z.n,z.d]].map(x=>x.map(String))}
  }
 }
 if(best<24n)record(key,Number(best));else out.push(key);
 console.log(key,best.toString(),hit);
}
if(JSON.stringify(out)!=='["[1,[[1,1],[7,-1],[13,-2],[16,-1]]]"]' ||
 can[out[0]].n!==12)throw Error("Fermat orbit");
if(JSON.stringify(histH)!=='{"1":[6028,184224],"2":[186,3388],"3":[100,1806],"4":[17,302],"5":[23,414],"6":[3,48],"7":[3,48],"8":[1,24],"9":[7,126],"10":[1,6],"12":[1,12],"15":[1,2],"16":[1,12],"23":[2,24]}')
 throw Error("height bank");
console.log({hist,orbits,histH,out});
```

## 5. Scope and relation to the larger benchmark

The sparse functional-graph point of view from the [minimum support theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079) identifies the extra two coefficient units as the only reason this bank exceeds its easy shell. The norm-form residuals recur from the mass-five three-variable proof, while the last insoluble orbit is merely the earlier two-variable Fermat obstruction under the linear change u=x+y. Unlike the [twelve bivariate Hasse failures](https://github.com/eliottcassidy2000/each-problem/commit/474c313d7abf7334262fb4172921d01a96c2469b), no new genus-one torsor obstruction arises in this ternary bank. It is the finite shell's exact sharp witness height, not a global PR bound.
