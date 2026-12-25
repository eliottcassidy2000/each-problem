# S93 transfer: the exact rational-fugacity exceptional sets of the first two linear holes

**Proved, with a finite complete core census.** [KPS March 14 S93](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454), index 261, pass 525. The archived rational spectrum proposal can be answered completely for the two Chan–Pak linear holes, rather than just scanning the integer evaluation at 2.

Let P_T(z)=sum_j a_j z^j be the odd-cycle packing polynomial of a tournament (a_j counts unordered collections of j vertex-disjoint simple directed odd cycles, cycles considered up to rotation). The odd-cycle formula gives H(T)=P_T(2). Write L_k(z)=1+kz. For positive rational z:

- L_3(z) is a realizable evaluation iff z=1.
- L_10(z) is a realizable evaluation iff z belongs to the following fifteen-element set, ordered increasingly:
`1/20, 1/14, 1/8, 1/6, 2/7, 3/10, 1/3, 1/2, 4/5, 1, 5/4, 3/2, 7/2, 4, 8`.

In particular 2 is absent from both sets, so 7 and 21 are indeed missing Hamilton counts, but almost every rational fugacity has both corresponding linear holes. At integer positive fugacities, the second hole heals only at 1,4,8. The first heals only at 1. The numerator of a reduced positive rational that heals the second hole is at most 8, regardless of its denominator.

## Reduction to small strong cores

Every directed cycle lies in a strongly connected component (SCC), so P_T is a product of the SCC polynomials; transitive singleton factors contribute 1. This is an actual realizability reduction because any sequence of SCCs can be glued by a transitive ordinal sum.

For equality at positive z, a_1<=k. If a_1=k then all higher coefficients must be zero. Otherwise a_1<k and a_2 or a higher coefficient must be positive. Thus only SCCs with at most k odd cycles are relevant.

Here is an elementary reduction all the way to eight sites. Every strong tournament contains a directed triangle and strong induced subtournaments of every intermediate order. To grow a strong subset S of order j, add a vertex with both directions to S if one exists. Otherwise all exterior vertices lie in D (dominated by S) or U (dominating S). Strong connectivity forces both nonempty and an arc D→U. Replace any one vertex of S by the two endpoints; the three nonempty blocks S', D endpoint, U endpoint form a directed cyclic composition, hence the enlarged subset is strong. The same mixed-vertex and D→U insertion argument applied to a longest directed cycle proves that every strong tournament has a Hamilton cycle: mixed exterior insertion lengthens it by 1, or the D→U pair lengthens it by 2. Hence every strong seven-site tournament appears in a census with the seven directed Hamilton-cycle edges fixed.

The complete SCC stocks of a_1<=10 are
```
(1,0), (2,0), (4,0), (5,0), (6,0), (7,0), (8,0), (9,0),
(6,1), (9,1), (9,3), (10,2).
```
Here (a,b) abbreviates 1+az+bz², with higher coefficients zero because every such SCC has at most seven sites. The n=3..6 census enumerates 33,864 labeled boards (8+64+1024+32768). At n=7 there are 16,384 pinned-cycle boards, of which only 21 have a_1<=10 (seven instances of (9,3), fourteen of (10,2)). Attach one further vertex in each of the 126 nonconstant incidence words to each of the 21 boards: all 2,646 extensions have a_1>=12. A seven-site strong parent with a_1>=11 has at least one new triangle through the added vertex: if there were none, its in-neighbor and out-neighbor subsets would point entirely from the former to the latter, contrary to strong connectivity of the parent. Thus every strong eight-site tournament has a_1>=12, and larger ones contain a strong eight-site induced subset. The bound is attained by an audited extension, but only the exclusion is needed here.

This verifies the low-stock bank independently of any assumption about asymptotic extremal Hamilton counts. In particular neither 1+3z nor 1+10z is a realizable polynomial: one SCC with that linear coefficient is unavailable, and multiple nonconstant SCC factors contribute a positive quadratic term. All other linear grades from 0 to 9 are realized except 3.

## All rational crossings

There are exactly 108 distinct products of the displayed SCC stocks with a_1<=10 (including constant 1). For each product with a_1<k and degree>=2, the equation after dividing by z is
`(a_1-k)+a_2 z+...+a_d z^(d-1)=0`.
The left side is strictly increasing on the positive axis, starts negative, and tends to infinity. It has precisely one positive real root. The rational root theorem makes the test finite: with z=p/q reduced, p divides k-a_1 and q divides the leading coefficient. Exact integer homogenization validates the candidate.

For k=3, only the two isolated triangle product (1+z)^2 crosses the line, at z=1. For k=10, 66 candidate polynomials give one positive crossing each. Eighteen of these polynomials yield rational crossings (the other 48 yield irrational crossings; no assertion that their irrational roots are distinct). The entire rational witness table below lists coefficient vectors, starting with constant 1:
| rational z | P_T coefficient vectors |
|---|---|
| 1/20 | 1,9,20 |
| 1/14 | 1,9,14 |
| 1/8 | 1,9,8 ; 1,8,16 |
| 1/6 | 1,8,12 |
| 2/7 | 1,8,7 |
| 3/10 | 1,7,10 |
| 1/3 | 1,9,3 |
| 1/2 | 1,5,8,4 ; 1,7,6 ; 1,6,8 |
| 4/5 | 1,6,5 |
| 1/1 | 1,9,1 |
| 5/4 | 1,5,4 |
| 3/2 | 1,4,4 |
| 7/2 | 1,3,2 |
| 4/1 | 1,6,1 |
| 8/1 | 1,2,1 |

All listed vectors have actual SCC witnesses via the stock bank. The enumeration of all products is by nondecreasing factor index, with additive first coefficient and pruning at 10. The rational criterion uses no floating-point comparisons.

A general boundary follows for any absent linear polynomial L_k, k>=3: any healing rational has reduced numerator <=k-2, because a packing of two or more cycles requires at least two cycles and hence a_1>=2. Also its real crossing lies between the unique positive root of (1+z)^(k-1)=1+kz and k-2. The lower bound follows from P_T(z)<=(1+z)^a_1<=(1+z)^(k-1), since every packing is a subset of all odd cycles. The upper bound follows from 1+2z+z²<=P_T(z) whenever a_2>=1. Both endpoints are attained by ordinal sums of respectively k-1 and two directed triangles. This gives an all-order analytic envelope independent of the finite census; it does not assert a general characterization of all missing linear grades.

## Exact replay

First bank (n=3..6):
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}return A}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let seen=1<<v;for(let r=0;r<n;r++)for(let i=0;i<n;i++)if(seen>>i&1)for(let j=0;j<n;j++)if(A[i][j])seen|=1<<j;if(seen!==(1<<n)-1)return false}return true}
function counts(A){let n=A.length,N=1<<n,cs=[],a=0,b=0;for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let v=31-Math.clz32(s&-s);function rec(w,t){if(!t)return A[w][v];let c=0;for(let i=0;i<n;i++)if(t>>i&1&&A[w][i])c+=rec(i,t^(1<<i));return c}let c=rec(v,s^(1<<v));a+=c;if(k===3&&c)cs.push(s)}for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(!(cs[i]&cs[j]))b++;return [a,b]}
let bank={};for(let n=3;n<=6;n++){let h={};for(let m=0;m<2**(n*(n-1)/2);m++){let A=board(n,m);if(!strong(A))continue;let [a,b]=counts(A),key=[a,b].join(",");if(!h[key])h[key]={count:0,mask:m};h[key].count++}bank[n]=h}console.log(bank);
```

Pinned seven-site bank and eight-site boundary:
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}return A}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let seen=1<<v;for(let r=0;r<n;r++)for(let i=0;i<n;i++)if(seen>>i&1)for(let j=0;j<n;j++)if(A[i][j])seen|=1<<j;if(seen!==(1<<n)-1)return false}return true}
function counts(A){let n=A.length,N=1<<n,cs=[],a=0,b=0;for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let v=31-Math.clz32(s&-s);function rec(w,t){if(!t)return A[w][v];let c=0;for(let i=0;i<n;i++)if(t>>i&1&&A[w][i])c+=rec(i,t^(1<<i));return c}let c=rec(v,s^(1<<v));a+=c;if(k===3&&c)cs.push(s)}for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(!(cs[i]&cs[j]))b++;return [a,b]}
let n=7,free=[];let base=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let j=(i+1)%n;base[i][j]=1;base[j][i]=0}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j!==i+1&&!(i===0&&j===n-1))free.push([i,j]);let small=[],tests=0,min=Infinity;
for(let m=0;m<2**free.length;m++){let A=base.map(x=>x.slice());for(let k=0;k<free.length;k++){let [i,j]=free[k];A[i][j]=(m>>k)&1;A[j][i]=1-A[i][j]}let [a,b]=counts(A);if(a>10)continue;small.push([m,a,b]);for(let d=1;d<127;d++){let B=A.map((row,i)=>row.concat((d>>i)&1));B.push(Array.from({length:8},(_,i)=>i===7?0:1-((d>>i)&1)));let [aa,bb]=counts(B);min=Math.min(min,aa);tests++;if(aa<=10)throw Error([m,d,aa]);}}
console.log({small,tests,min});
```

Rational crossing enumeration:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function mul(f,g){let h=Array(f.length+g.length-1).fill(0);for(let i=0;i<f.length;i++)for(let j=0;j<g.length;j++)h[i+j]+=f[i]*g[j];return h}
let types=[[1,1],[1,2],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,6,1],[1,9,1],[1,9,3],[1,10,2]];
let bank=new Map();function rec(i,f,ids){bank.set(f.join(','),{f,ids});for(let j=i;j<types.length;j++){let g=mul(f,types[j]);if(g[1]<=10)rec(j,g,ids.concat(j))}}rec(0,[1],[]);
let out={};for(let k of [3,10]){let roots=new Map(),irr=0,high=0;
for(let {f,ids} of bank.values()){let a=f[1]||0;if(a>=k||f.length<3)continue;let h=f.slice(1);h[0]-=k;let D=h.length-1,c=-h[0],b=h[D],found=false;
for(let p=1;p<=c;p++)if(c%p===0)for(let q=1;q<=b;q++)if(b%q===0&&gcd(p,q)===1){let val=h.reduce((s,x,i)=>s+BigInt(x)*BigInt(p)**BigInt(i)*BigInt(q)**BigInt(D-i),0n);if(!val){let key=p+'/'+q;if(!roots.has(key))roots.set(key,[]);roots.get(key).push({f,ids});found=true}}
if(!found)irr++;high++;
}
out[k]={roots:[...roots].sort((x,y)=>{let [a,b]=x[0].split('/').map(Number),[c,d]=y[0].split('/').map(Number);return a/b-c/d}),irr,high};
}console.log({bank:bank.size,out});
```

## S93 audit and cross-fertilization

The 0.27 finite-size information rate is not an asymptotic positive constant: under uniform labeled tournaments I(T;H)=entropy(H)<=log_2(n!), so dividing by binom(n,2) tends to zero. The archived finite continued fraction is a correct expansion of 27/100; it is not evidence of an asymptotic rational law. Relative variance likewise tends to zero, not 1/3. The 5/3 first ratio and finite exact counts are legitimate low-order facts.

Three archived lenses:
- [Physical continued fractions and path polynomials](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/session197/path-polynomials/PROOF.md): rational evaluations are legitimate observables but need a physical witness, not just a coefficient fit.
- [Strong-ear atoms and finite bases](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/07-reflections/strong-ear-atoms-and-finite-bases-codex-s99.md): a structural boundary reduces infinite orders to the named extension bank.
- [Oblong fugacity ladder](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/04-computation/oblong_fugacity_23.py): integer evaluations above 2 do not simply preserve the missing values; 4 and 8 heal the second grade but not the first.

The peer [strong receiver cycle-residue constraint](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/chanpak_strong_receiver_collatz_20261129/STRONG.md) shows why residue conditions cannot replace local realizability. Here the rational root condition is necessary, and the finite physical stock bank supplies sufficiency. The previous [first negative root census](https://github.com/eliottcassidy2000/each-problem/commit/05e509f17a5ab968d49572ece57122f129a0e40a) treats a different root problem, not the positive crossing set. 

Next test: find the next absent linear grade using an enlarged SCC bank, then classify its rational healing set. This theorem concerns two specific Chan–Pak holes, not existence of all remaining odd integers.
