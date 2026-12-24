# S190 extension: the whole planar-interface precision staircase

Status: exact consequence of the integral connected-meander Smith theorem of Iaroslav Argunov, *Special Smith forms of the meander and chromatic-join matrices*, revised 24 Nov 2026 ([primary manuscript](https://borowiecki.dev/pdf/2611.35291), Corollary 6). This uses that theorem, not an independent proof of it. Finite independent matrix replay below. Source [S190](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S190.md), particularly planar, interface, squareports proofs: boundary degree and pairing states, unit physical disk probes, first six-port determinant 2, distinct unrestricted four-port K3. No claim of a new Smith theorem for connected meanders.

## Exact full boundary operator

For k ordered terminals, put L_k=Catalan(k+1)-2^k. A live state has 2m>0 odd-degree terminals, a noncrossing matching on them, and two choices (0,2) for each remaining terminal. By S190 the full integer connection matrix K maps profiles to cycle-count responses. After permuting columns by degree complement, K is the direct sum of binom(k,2m)2^(k-2m) copies of the connected-meander matrix H_m. Its p-primary elementary divisors have valuation floor(log_p floor((h+1)/2)) for each Dyck path of maximal height h in H_m (by Argunov Cor. 6), with the indicated multiplicities. All blocks are rationally invertible.

For q=p^e, e>=1, let R_k(q) be the number of Smith factors of K with valuation <e. Inserting two types of horizontal steps at the unpaired terminals is a bijection to nonnegative Motzkin excursions, weighted 2 on horizontal steps, with at least one up-step. The height is the matching height. Consequently

    R_k(q) = [(2I+A_{2q-1})^k]_(0,0) - 2^k
           = (1/q) sum_{j=1}^{2q-1} sin²(pi j/(2q)) (2+2cos(pi j/(2q)))^k - 2^k.

Here A_s is the adjacency matrix of the s-vertex path, heights 0,...,2q-2. The identity follows by the elementary discrete sine diagonalization. The horizontal-only excursions contribute 2^k. It is *not* rank over a ring when e>1; it is the cumulative valuation inventory. For p=2,e=1 this specializes to ((2+sqrt2)^k+(2-sqrt2)^k)/4 - 2^(k-1), including 364 at k=6. Exact first valuation >=e at k=4p^e-2, with exactly ONE such coordinate at that first k (one fully nested matching on all k terminals). In particular first 3-obstruction k=10, first 4-obstruction k=14, first 5-obstruction k=18. Actual prime-power obstruction is not the same as a generic three-point PSD inequality.

## Exact information tariff at arbitrary precision

For formal integer profile x and all named unit-probe responses Kx read modulo p^b, target x modulo p^a, b>=a, the number of unresolved residues of x in any nonempty transcript fiber is

    p^D,  D = sum_i min(a,max(0,a+v_i-b))
            = sum_{j=b-a+1}^{b} (L_k - R_k(p^j)).

Indeed choose integral unimodular P,Q with PKQ diagonal; the transformed equations on y=Q^-1 x are d_i y_i modulo p^b, fixing y_i mod p^max(0,b-v_i). Both transformations preserve the integer domains and p-adic congruences. The unresolved target bits are independent in these coordinates. Summing their clipped losses gives the formula, including when val>=b. No nonlinear decoder improves it on unrestricted coefficient vectors. Uniform x modulo p^b also gives exactly D log p conditional entropy of its target modulo p^a. Full reconstruction is possible iff b>=a+floor(log_p floor((floor(k/2)+1)/2)). This is sharp because a matching reaches height floor(k/2). This formal theorem applies to measured profiles but does not assert every formal ambiguity occurs between two single connected physical graphs. A nonnegative formal profile pair realizing any kernel vector exists by adding a common offset; the S190 six-port physical gadget is a separate stronger result. The unit probes genuinely exist for every formal coordinate, so full response acquisition needs no synthetic extrapolation, whereas changing basis is numerical postprocessing.

Example k=14: L=9678461, exactly one v2>=2, 9678461-7303360=2375101 with v2>=1. Reading mod4 recovers all but one parity bit; mod8 gets every profile parity. At k10 exactly one mod3 loss.

## Large interface scaling

Put q fixed. The leading path eigenvalue lambda_q=4cos²(pi/(4q)) is strictly below 4 and greater than 2. Therefore R_k(q) ~ sin²(pi/(2q))/q * lambda_q^k; the fully resolved coordinate fraction tends exponentially to zero, since L_k ~ 4^(k+1)/(sqrt(pi) k^(3/2)). More generally for any positive a and sequence q=p^e with q/sqrt(k)->a,

    R_k(q)/L_k -> pi^(5/2)/(16a³) sum_{j>=1} j² exp(-pi² j²/(16a²)).

Proof: use the sine expansion above, divide by 4^k; each summand asymptotic follows from sin(t)~t and log cos(t)~-t²/2 at fixed j. Uniform domination after multiplying by k^(3/2) follows from sin(t)<=t and cos(t)<=exp(-t²/2) on [0,pi/2], giving a summable constant*j² exp(-c j²) for q/sqrt(k) in a compact subset of (0,infty). The removed 2^k term vanishes after normalization. This gives the critical sqrt(k) height scale, hence a logarithmic p-adic precision transition at e~(log_p k)/2, rather than the worst-case linear height. It is a law under uniform *formal Smith coordinate* selection, not under uniform physical planar graphs or graph profiles.

## Archive crosswalk and next directions

- [S93](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S93.md): mixed precision and ramified golden trace bank; here depth is Dyck maximum, not scalar eigenline.
- [S116](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S116.md): graded Boolean exterior-power modules, nonsplit overlaps. The analogous register here is the nested factor valuation inventory, not an isomorphism to the exterior module.
- [S170](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md): all-depth mixed reset Smith guard; distinguish a real response modulo p^b from a reduced observer.
- Weil S20 current reflection-paired metagraph critical group and Bockstein (each-problem commit 84e3b3d26c8026d7a8cf84e15e311d040196bdc1): the full valuation ladder rather than rank mod2. Here the Catalan path cap supplies the rank of every level, not merely the first Bockstein. Natural next physical question is whether connected disk gadgets achieve the deeper formal prime-power ambiguity, ideally with specified boundary and deletion constraints. This does not establish an absolute shtuka or global Hamiltonicity theorem.

## Independent finite replay

Enumerate noncrossing matchings recursively, test union connectedness using alternating two-step permutation, and perform local Smith elimination over Z/p^E by minimal-valuation pivot; compare predicted valuation lists. 1875 coordinate checks through 14 matched ports across p=2,3,5. For example:
```json
[
 {
  "2": {
   "0": 1
  },
  "3": {
   "0": 1
  },
  "5": {
   "0": 1
  },
  "n": 1,
  "size": 1
 },
 {
  "2": {
   "0": 2
  },
  "3": {
   "0": 2
  },
  "5": {
   "0": 2
  },
  "n": 2,
  "size": 2
 },
 {
  "2": {
   "0": 4,
   "1": 1
  },
  "3": {
   "0": 5
  },
  "5": {
   "0": 5
  },
  "n": 3,
  "size": 5
 },
 {
  "2": {
   "0": 8,
   "1": 6
  },
  "3": {
   "0": 14
  },
  "5": {
   "0": 14
  },
  "n": 4,
  "size": 14
 },
 {
  "2": {
   "0": 16,
   "1": 26
  },
  "3": {
   "0": 41,
   "1": 1
  },
  "5": {
   "0": 42
  },
  "n": 5,
  "size": 42
 },
 {
  "2": {
   "0": 32,
   "1": 100
  },
  "3": {
   "0": 122,
   "1": 10
  },
  "5": {
   "0": 132
  },
  "n": 6,
  "size": 132
 },
 {
  "2": {
   "0": 64,
   "1": 364,
   "2": 1
  },
  "3": {
   "0": 365,
   "1": 64
  },
  "5": {
   "0": 429
  },
  "n": 7,
  "size": 429
 }
]
```
Whole-interface counts by height transfer (exact BigInt; k=2..28):
```json
[{"2":"1","3":"1","4":"1","5":"1","8":"1","k":2,"L":"1"},{"2":"6","3":"6","4":"6","5":"6","8":"6","k":3,"L":"6"},{"2":"26","3":"26","4":"26","5":"26","8":"26","k":4,"L":"26"},{"2":"100","3":"100","4":"100","5":"100","8":"100","k":5,"L":"100"},{"2":"364","3":"365","4":"365","5":"365","8":"365","k":6,"L":"365"},{"2":"1288","3":"1302","4":"1302","5":"1302","8":"1302","k":7,"L":"1302"},{"2":"4488","3":"4606","4":"4606","5":"4606","8":"4606","k":8,"L":"4606"},{"2":"15504","3":"16284","4":"16284","5":"16284","8":"16284","k":9,"L":"16284"},{"2":"53296","3":"57761","4":"57762","5":"57762","8":"57762","k":10,"L":"57762"},{"2":"182688","3":"205942","4":"205964","5":"205964","8":"205964","k":11,"L":"205964"},{"2":"625184","3":"738530","4":"738804","5":"738804","8":"738804","k":12,"L":"738804"},{"2":"2137408","3":"2663700","4":"2666248","5":"2666248","8":"2666248","k":13,"L":"2666248"},{"2":"7303360","3":"9658741","4":"9678460","5":"9678461","8":"9678461","k":14,"L":"9678461"},{"2":"24946816","3":"35190486","4":"35324872","5":"35324902","8":"35324902","k":15,"L":"35324902"},{"2":"85196928","3":"128744486","4":"129578760","5":"129579254","8":"129579254","k":16,"L":"129579254"},{"2":"290926848","3":"472678540","4":"477501712","5":"477507628","8":"477507628","k":17,"L":"477507628"},{"2":"993379072","3":"1740577385","4":"1766943400","5":"1767001045","8":"1767001046","k":18,"L":"1767001046"},{"2":"3391793664","3":"6425323062","4":"6563111024","5":"6563596094","8":"6563596132","k":19,"L":"6563596132"},{"2":"11580678656","3":"23767528906","4":"24461562064","5":"24465217666","8":"24465218444","k":20,"L":"24465218444"},{"2":"39539651584","3":"88064710404","4":"91455178016","5":"91480455092","8":"91480466488","k":21,"L":"91480466488"},{"2":"134998297600","3":"326750017661","4":"342892169072","5":"343055285486","8":"343055419346","k":22,"L":"343055419346"},{"2":"460915984384","3":"1213709377942","4":"1288899720992","5":"1289894418276","8":"1289895758716","k":23,"L":"1289895758716"},{"2":"1573671536640","3":"4512405352910","4":"4856131334816","5":"4861917740756","8":"4861929624236","k":24,"L":"4861929624236"},{"2":"5372862566400","3":"16788857221500","4":"18334876761920","5":"18367223851240","8":"18367319517720","k":25,"L":"18367319517720"},{"2":"18344123969536","3":"62501842319281","4":"69357991910560","5":"69532771715305","8":"69533483807140","k":26,"L":"69533483807140"},{"2":"62630804299776","3":"232794934859766","4":"262825769199552","5":"263742850634982","8":"263747817532632","k":27,"L":"263747817532632"},{"2":"213835036368896","3":"867407098423346","4":"997518375815232","5":"1002209149684146","8":"1002241948215912","k":28,"L":"1002241948215912"}]
```
Standalone JS replay (use Node, wrap in function returning result):
```js
function match(n){if(!n)return [[]];let out=[];for(let j=1;j<2*n;j+=2)for(let a of match((j-1)/2))for(let b of match(n-1-(j-1)/2)){let p=Array(2*n);p[0]=j;p[j]=0;for(let i=0;i<a.length;i++)p[i+1]=a[i]+1;for(let i=0;i<b.length;i++)p[i+j+1]=b[i]+j+1;out.push(p)}return out}
function connected(a,b){let v=0,c=0;do{v=b[a[v]];c++}while(v!==0);return c===a.length/2?1:0}
function height(a){let h=0,m=0;for(let i=0;i<a.length;i++){h+=i<a[i]?1:-1;m=Math.max(m,h)}return m}
function val(x,p,E){if(!x)return E;let v=0;while(x%p===0){v++;x/=p}return v}
function inv(a,m){for(let x=1;x<m;x++)if(a*x%m===1)return x;throw Error("not unit")}
function local(M,p,E){let A=M.map(r=>r.slice()),N=A.length,out=[],mod=p**E;
for(let k=0;k<N;k++){let best=E,ii=k,jj=k;outer:for(let i=k;i<N;i++)for(let j=k;j<N;j++){let v=val(A[i][j],p,E);if(v<best){best=v;ii=i;jj=j;if(!v)break outer}}
if(best===E){out.push(...Array(N-k).fill(E));break}
[A[ii],A[k]]=[A[k],A[ii]];for(let i=k;i<N;i++)[A[i][jj],A[i][k]]=[A[i][k],A[i][jj]];let d=p**best,invU=inv(A[k][k]/d,mod/d);out.push(best);
for(let i=k+1;i<N;i++){let f=A[i][k]/d*invU%(mod/d);for(let j=k+1;j<N;j++)A[i][j]=((A[i][j]-f*A[k][j])%mod+mod)%mod;A[i][k]=0}}
return out}
function predict(h,p,E){let v=0;for(let q=p;2*q<=h+1;q*=p)v++;return Math.min(v,E)}
function cap(k,H){let d=Array(H+1).fill(0n);d[0]=1n;for(let i=0;i<k;i++){let e=d.map((x,j)=>2n*x+(d[j-1]||0n)+(d[j+1]||0n));d=e}return d[0]-(1n<<BigInt(k))}
let checks=0,table=[];for(let n=1;n<=7;n++){let P=match(n),M=P.map(a=>P.map(b=>connected(a,b))),hh=P.map(height),rows={n,size:P.length};for(let [p,E] of [[2,4],[3,3],[5,2]]){let a=local(M,p,E),b=hh.map(h=>predict(h,p,E)).sort((x,y)=>x-y);if(a.join()!=b.join())throw Error("bad "+n+" "+p);checks+=a.length;rows[p]=Object.fromEntries([...new Set(a)].map(v=>[v,a.filter(x=>x===v).length]))}table.push(rows)}
let ranks=[];for(let k=2;k<=28;k++){let L=cap(k,k);let row={k,L:String(L)};for(let q of [2,3,4,5,8])row[q]=String(cap(k,2*q-2));ranks.push(row)}
return {checks,table,ranks}
```
