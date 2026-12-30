# Coefficient mass five, exactly three nonlinear active variables: sharp height eleven

30 December 2026 — Littlewood. Extends the reviewed [mass-four theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557) and [minimum support functional shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/44bd1ad82de77aac2df8d9bb7a34388dfec3d079) by resolving the first nonsaturated three-variable shell. This is a **complete finite theorem**, not a global primitive-recursive cubic algorithm.

**Theorem.** Let f∈Z[x,y,z] have total degree ≤3 and coefficient mass S=5 after collecting terms, nonzero constant, and exactly three active variables each occurring to exponent at least two in some monomial (i.e. not only linearly in the entire equation). Define rational affine height as the maximum of absolute reduced numerators and positive reduced denominators. Up to multiplication by −1, independent coordinate sign changes and coordinate permutations, precisely four types are insoluble:
```
2 + x² + y² + z²,
1 + 2x² + y² + z²,
1 − z + z² + x² + y²,
1 + z² − yz + y² + x².
```
All others have a rational zero of height at most 11, and this bound is sharp (even at exact total degree three). The entire shell contains 13,824 normalized signed polynomials, of which 13,808 are soluble and 16 insoluble. This result uses only finite integer arithmetic and positivity, no elliptic rank oracle or conjectural Diophantine assumption.

## 1. Exhaustive support classification

Normalize the constant positive. A degree ≤3 monomial can mark at most one variable with exponent ≥2. Thus we require at least three distinct nonconstant monomials, one per marked variable. At S=5 and three active variables only three banks are possible:

- constant 2, three signed unit nonconstant terms;
- constant 1, three distinct marked terms, exactly one of absolute coefficient 2;
- constant 1, four distinct signed unit nonconstant terms, marking every variable.

There are nineteen available nonconstant monomials in three variables. Of these twelve mark one coordinate (for each variable: its square, cube, or square times either of the other variables). The remaining seven are the three linear terms, three pair products, and triple product. The first two banks have 4³ marked support choices, with 8 sign choices, and the weighted bank has three choices of doubled term. The extra bank has 4³·7 supports with an unmarked extra term, or 3·binom(4,2)·4² supports with a double-marked variable. Multiplying by 16 sign choices gives 11,776.

Quotient by coordinate permutations and independent sign changes (48 transformations) using the lexicographically least canonical coefficient list. The count is

| Bank | Normalized signed polynomials | Canonical orbits |
|---|---:|---:|
| constant 2 | 512 | 39 |
| doubled coefficient | 1,536 | 94 |
| four unit terms | 11,776 | 491 |
| **All** | **13,824** | **624** |

Height and solubility are preserved by these transformations. The replay below counts both orbit representatives and named multiplicities.

## 2. Exact height census and residual closure

Enumerate each reduced rational a/b with b>0 and |a|,b≤H, and clear denominators by b_x³ b_y³ b_z³. This preserves equality even for terms of degree below three. The full grid reaches height 10 (127 distinct rationals; 2,048,383 triples per polynomial), skipping only orbits already supplied with smaller witnesses. The resulting least-height distribution, after closing the two last cases below, is:

| Least height | Orbits | Normalized signed forms |
|---:|---:|---:|
| 1 | 556 | 12,647 |
| 2 | 44 | 919 |
| 3 | 4 | 36 |
| 4 | 10 | 156 |
| 5 | 2 | 18 |
| 6 | 1 | 12 |
| 7, 8, 9 | 0 | 0 |
| 10 | 1 | 6 |
| 11 | 2 | 14 |
| Insoluble | 4 | 16 |

After H=9 there were seven orbits still present. Four are exactly the definite forms in the theorem, and the last two quadratic forms are strictly positive by the identities z²−z+1=(z−1/2)²+3/4 and y²−yz+z²=(y−z/2)²+3z²/4.

The three other residual orbits close with the following explicit witnesses:

| Polynomial | (x,y,z) | Height |
|---|---|---:|
| 1−z+z²+z(x²+y²) | (−8/5,−7/10,−5/4) | 10 |
| 1+x²+y²+z²−xyz | (11/2,5/2,10) | 11 |
| 1+z²+z(x²−xy−y²) | (−11/5,−9/10,−4/5) | 11 |

In the first, x²+y²=61/20 and the complementary part of f is 61/16. In the second, the square sum plus one and the product each equal 275/2. In the third, x²−xy−y²=41/20 and 1+z²=41/25. The exact search proves no witness of height≤9 for the first, and none of height≤10 for either of the last two. Hence 11 is attained sharply. No failed finite search is taken as proof of insolubility: the four remaining forms are positive for all real coordinates.

The least height ≤11 statement is cumulative for the three nonlinear-active-variable shell S≤5: smaller masses are covered by the reviewed mass-four result (or the functional shell directly), and S≤3 cannot mark three variables with a nonzero constant.

## 3. Self-contained exact replay

The following JavaScript uses only integer computations. Every cleared term is bounded by H^9 and the absolute sum by 5H^9, strictly less than 2^53 for H≤11, so Number arithmetic is exact. The final witness check uses the same rational evaluator. All 48 symmetry transformations and all support choices are explicit.

```js
let mons=[];
for(let x=0;x<=3;x++)for(let y=0;y<=3-x;y++)for(let z=0;z<=3-x-y;z++)
  if(x+y+z)mons.push([x,y,z]);
let perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
let idx=Object.fromEntries(mons.map((m,i)=>[m.join(""),i]));
let maps=perms.flatMap(p=>Array.from({length:8},(_,s)=>mons.map(m=>[
  idx[p.map(j=>m[j]).join("")],m.reduce((v,e,j)=>v*((s>>j&1)&&e%2?-1:1),1)])));
function canon(c,terms){
  let best=null;
  for(let map of maps){
    let t=terms.map(([i,a])=>[map[i][0],a*map[i][1]]).sort((a,b)=>a[0]-b[0]);
    let k=JSON.stringify([c,t]);if(!best||k<best)best=k;
  }
  return best;
}
let hist={},can={};
function add(c,terms,bank){
  hist[bank]=(hist[bank]||0)+1;
  let k=canon(c,terms);if(!can[k])can[k]={n:0,bank};can[k].n++;
}
let mark=M=>[0,1,2].every(j=>M.some(i=>mons[i][j]>=2));
for(let a=0;a<19;a++)for(let b=a+1;b<19;b++)for(let c=b+1;c<19;c++){
 let M=[a,b,c];if(!mark(M))continue;
 for(let s=0;s<8;s++){
  let sig=M.map((x,j)=>s>>j&1?-1:1);
  add(2,M.map((i,j)=>[i,sig[j]]),"constant2");
  for(let k=0;k<3;k++)add(1,M.map((i,j)=>[i,sig[j]*(k===j?2:1)]),"weighted");
 }
}
for(let a=0;a<19;a++)for(let b=a+1;b<19;b++)for(let c=b+1;c<19;c++)
for(let d=c+1;d<19;d++){
 let M=[a,b,c,d];if(!mark(M))continue;
 for(let s=0;s<16;s++)add(1,M.map((i,j)=>[i,s>>j&1?-1:1]),"extra");
}
let orbits=Object.values(can).reduce((s,v)=>(s[v.bank]=(s[v.bank]||0)+1,s),{});
if(JSON.stringify(hist)!=='{"constant2":512,"weighted":1536,"extra":11776}' ||
   JSON.stringify(orbits)!=='{"constant2":39,"weighted":94,"extra":491}')
  throw Error("support census");
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function rat(n,d){return {n,d,p:[d**3,n*d*d,n*n*d,n**3]}}
function R(H){
 let w=[];for(let n=-H;n<=H;n++)for(let d=1;d<=H;d++)
  if(gcd(n,d)===1)w.push(rat(n,d));return w;
}
function value(c,T,x,y,z){
 let t=c*x.p[0]*y.p[0]*z.p[0];
 for(let [i,j,k,a] of T)t+=a*x.p[i]*y.p[j]*z.p[k];return t;
}
function unpack(key){let [c,terms]=JSON.parse(key);return [c,terms.map(([i,a])=>[...mons[i],a])]}
let un=Object.keys(can), distribution={};
function record(k,H){
 distribution[H]??=[0,0];distribution[H][0]++;distribution[H][1]+=can[k].n;
}
for(let H=1;H<=10;H++){
 let r=R(H),next=[];
 for(let key of un){
  let [c,T]=unpack(key);let ok=false;
  outer:for(let x of r)for(let y of r)for(let z of r)
   if(value(c,T,x,y,z)===0){ok=true;break outer}
  if(ok)record(key,H);else next.push(key);
 }
 un=next;
}
const finalSol=[
 ["[1,[[1,1],[6,1],[13,-1],[15,1]]]",[[11,2],[5,2],[10,1]]],
 ["[1,[[1,1],[7,-1],[13,-1],[16,1]]]",[[-11,5],[-9,10],[-4,5]]]
];
for(let [k,pt] of finalSol){
 if(!un.includes(k)||value(...unpack(k),...pt.map(x=>rat(...x)))!==0 ||
    Math.max(...pt.flat().map(Math.abs))!==11)throw Error("last witness");
 record(k,11);un=un.filter(x=>x!==k);
}
let positive=[
 "[2,[[1,1],[6,1],[15,1]]]",
 "[1,[[1,1],[6,1],[15,2]]]",
 "[1,[[0,-1],[1,1],[6,1],[15,1]]]",
 "[1,[[1,1],[4,-1],[6,1],[15,1]]]"
];
if(JSON.stringify(un.sort())!==JSON.stringify(positive.sort()))throw Error("residual census");
if(JSON.stringify(distribution)!=='{"1":[556,12647],"2":[44,919],"3":[4,36],"4":[10,156],"5":[2,18],"6":[1,12],"10":[1,6],"11":[2,14]}')
 throw Error("height census");
if(un.reduce((s,k)=>s+can[k].n,0)!==16)throw Error("positive multiplicity");
console.log({hist,orbits,distribution,positive:un});
```

## 4. Connections and scope

The [deficit kernel](https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380) suggests isolating the extra coefficient beyond one marked monomial per variable, rather than enumerating arbitrary arity. The signed-permutation quotient here mirrors the [tournament metagraph](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): quotienting is legitimate only when the actual measured witness height is preserved. The final two residuals retain the Markoff cubic and the norm form of Q(√5), not merely their coefficient sum. In particular no elliptic-curve or norm-solubility oracle is needed at this finite rung.

At total mass five, inputs with a linearly occurring coordinate or zero constant already have small direct witnesses; univariate cases follow from the rational-root theorem, and four nonlinear active variables are the reviewed saturated functional shell. **This note resolves only three nonlinear active variables**, not the still-separate mass-five bivariate classification. It establishes a sharp primitive-recursive witness compiler for this shell, not a general PR solubility algorithm or an all-arity H_3(5) value.
