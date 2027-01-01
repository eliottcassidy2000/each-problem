# mac-mini S3 transfer 2348: two dilation exceptions, marked-product reduction and joint CRT covariance

Sources read: [mac-mini June20 S3](https://github.com/eliottcassidy2000/math/commit/4d7b545a3e6a1271a943f874c2bb3e08924850e6), [THM-548 boundary-value decomposition](https://github.com/eliottcassidy2000/math/blob/4d7b545a3e6a1271a943f874c2bb3e08924850e6/01-canon/theorems/THM-548-lrc-two-far-curvature-bound.md), and [S2 exact dilation-breaking law](https://github.com/eliottcassidy2000/each-problem/commit/7ebe2ad203f3ee7367bc4045d5b0474a1bd377b9). The source's simultaneous peel is an exact expansion, but sampled curvature bounds do not establish a global result and mere coprimality of the far speeds does not guarantee independent phases. We supply a separate proof for the actual scaled bounded core with TWO arbitrary exceptions, and an exact joint-grid formula. No joint equidistribution is assumed in the certificate.

## Theorem: unique scaled-two-exception maxima

Let E=dB∪{u,v}, |E|=k in {8,...,12}, d a positive integer, B primitive, 0∈B⊆{0,...,14}, |B|=k−2; u,v positive distinct and outside dB; E primitive. Here d may be 1 or arbitrarily large, u,v may be below or above the scaled core maximum. Then the unique maximizing **full set E** in this class is the corresponding bounded champion:

| k | exact max p0 | unique E |
|---|---|---|
|8|481/1470|0,...,7|
|9|2447/5880|0,...,8|
|10|8899/17640|0,...,9|
|11|3419/5880|0,...,10|
|12|11381/17640|0,...,10,12|

Existence is immediate by choosing two points other than 0 as the exceptions with d=1. The uniqueness is for the full set, not its decomposition into a core and exceptions. No restriction is imposed on gcd(d,u) and gcd(d,v) separately; only gcd(E)=1. The actual scaled core can be arbitrarily high. If the supplied core B is nonprimitive, absorb its gcd into d and reduce the base to a primitive subset of 0,...,14; the statement then applies.

## 1. Marked-product compiler for correlated dilation exceptions

At a core atom R is the missing set, t=|R|. With I_u,I_v the two indicators of hits to R, the cover indicator has upper bound
F ≤ 1[t=0]+W_t(I_u+I_v)/2, W=(0,2,1,0,0,0,0),
since for t=1 at least one hit is needed, for t=2 two distinct hits, and for t≥3 cover is impossible. Thus the center obtained by replacing each marginal with t/7 is L=(7,2,2,0,0,0,0)/7. We will not replace the joint law.

For clock u put g=gcd(d,u), h=d/g, a=u/g, r=h mod7, so gcd(h,a)=1. From S2, when x=(j+t')/d the averaged occupancy of sector s over j is
1/7+(1/h)(1[{a t'−rs/7}<r/7]−r/7).
This is neutral if r=0. For each label s fix a periodic centered primitive of the partial interval [rs/7,(rs+r)/7) modulo1, of width r/7. Sum W_t times these primitives across s∈R. Denote this normalized primitive by H_{r,R} (subtract its value at 0), and its values multiplied by 49 at sector endpoints j/7 by P_r(R,j). Concretely let T_r(z)=(7−r)z for integer 0≤z≤r and r(7−z) otherwise, 0≤z≤7, extended with period7. Then
P_r(R,j)=W_t Σ_{s∈R}[T_r((j−rs) mod7)−T_r((−rs) mod7)].
At a wall separating R,S the upper tariff J_r sums max_j(P_r(R,j)−P_r(S,j)) across walls. All breakpoints of the primitives lie at sector endpoints and the primitives vanish at 0; hence the bound is exact as an independent-phase seam majorant.

Let D=7 lcm(1,...,14)=2522520, n_i integer depth lengths over its 448 common wall atoms. For target N/Q (table above), baseline gap G=7DN−Q(L dot n), where in this formula L=(7,2,2,0,0,0,0) is the INTEGER weight vector. Every primitive base gap is positive. The upper discrepancy for the u clock in the two-far majorant is J_r/(98ha). Allocate one half the gap G/(7DQ) to each clock. Thus only pairs h,a with ha≤J_r DQ/(7G) can fail their allowance.

For potential pairs compute the exact signed primitive E_{r,a}, scaled by 7D on the actual phase a x/D. This clock contributes E_{r,a}/(14Dha); retain exactly those coprime h≥1,a≥1 with h a G≤Q E_{r,a}, h mod7=r≠0. If h=1, exclude a∈B because u is distinct from dB. A possible counterexample (or tie) must contain at least one retained clock. This is a finite product bank, with no bound on the original common scale g.

**Promotion transports the gcd.** At a retained pair set F=hB∪{a}. It is primitive because B is primitive and gcd(h,a)=1. Now E=gF∪{v}, with gcd(g,v)=1 equivalent to E primitive. Thus the remaining unrestricted scale and exception are exactly the S2 one-exception problem, but for the new finite core F, which need not lie in 0,...,14. It is enough to check a positive plateau gap for each promoted F and apply the S2 finite product cutoff to g v. This includes g=1; v∈gF is excluded. Duplicating F via more than one original retained pair need not repeat the final search because the enlarged final family is the same. In particular every final tie or failure found is a real full set, not merely a separately chosen phase model.

## 2. Exact census and uniqueness

The first and final scans cover all possible heights via these product cutoffs. Each of the 3,251 distinct promoted cores has positive plateau gap G1. The second product bound uses V(F) r'(7−r')/(49gv) as in S2, r'=g mod7, with the actual F mesh and exact primitive on every remaining pair. Cases r'=0 are strictly below target.

|k|primitive B|first max product cutoff|first tests|flags|unique promoted F|min G1|last max product cutoff|last marked-pair tests|equality representations|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|1981|196|327559|428|137|163758|94|9549|7|
|9|2996|210|666803|1815|589|1513512|144|60337|8|
|10|3431|289|837883|2962|908|9652020|196|118331|9|
|11|3003|381|808436|3172|924|4927440|197|146627|10|
|12|2002|366|625422|2502|693|36632400|204|132360|10|

13,413 primitive bases, 3,266,103 first coprime product tests, 10,879 marked pairs, 3,251 distinct promoted cores, 467,204 final marked-pair tests. No exceedance. Each order has exactly ONE distinct full set among equality representations, precisely the displayed bounded champion. The finite-bank count is by marked representation, not distinct full set; equality is explicitly deduplicated. Outside the retained bank all upper comparisons are strict. This proves both global upper bounds and uniqueness.

Independent analytical audit checked the marginal averaging, cutoffs, gcd transport and final promotion. Primary exact arithmetic replay ran to completion; no independent full numerical replay claimed.

## 3. Exact joint rank-one grid and covariance (separate optional register)

For two exception speeds u,v define h_i=d/gcd(d,u_i), a_i=u_i/gcd(d,u_i) coprime to h_i. Write c=gcd(h_1,h_2), h_1=c b_1, h_2=c b_2, gcd(b_1,b_2)=1. Conditional on j mod c=ell (uniform ell=0,...,c−1), the remaining j coordinate gives independent uniform b_1 and b_2 grids by the CRT. For fixed t' and sector s the conditional hit probability is exactly
p_i(s|ell,t')=floor(b_i/7)/b_i + 1/b_i · 1[{a_i(t'+ell)/c−b_i s/7}<(b_i mod7)/7].
To prove, write j=ell+c q and multiply the i-th phase by b_i. Its residual shift is a_i(t'+ell)/c, and the q-dependent coordinates run through b_i distinct positions; the CRT on coprime b_i gives independence on each fixed ell. This remains valid when the full j-grid repeats (lcm(h_1,h_2) divides d). The joint probability of labels s,t is the average over ell of p_1(s|ell,t')p_2(t|ell,t'), with exactly the same ell retained.

Consequently covariance is zero if c=1, or either b_i divisible by 7 (its conditional probability is then constant). Generally |Cov|≤1/(4 b_1 b_2), since after removing the constants only two Bernoulli indicators on the shared ell remain, each variance ≤1/4. This is a genuine joint grid correction; it need not be small when the entire denominators coincide. The result does not follow by multiplying one-clock marginals. The exact joint table may be integrated by adding at most 7 a_i walls for each exception to the old core walls, independent of the full dilation d: conditional indicator crossings satisfy a_i t'∈Z+(c b_i s)/7 or the translated terminal grid, because a_i is a unit mod c. We do not use this covariance bound for the cap proof above.

A literal direct grid replay on d≤24, distinct u,v≤15 and three rational t' phases tested 370,440 joint cells; 87,612 neutral cells (including 84,231 with c=1) had covariance zero; 216,906 other cells had nonzero covariance; every general covariance bound passed. This is the actual joint correction rather than a decorrelation assumption. A sharper optimization of shared cyclic interval intersections is a separate next step.

## Reproducible controls

The first-stage and final-stage exact compiler below is the primary executed code. Each second product bound is established by S2, not a sampled error. The direct covariance control follows separately.

```js
const first=(()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[481,1470],[2447,5880],[8899,17640],[3419,5880],[11381,17640]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));



const P2=[7,2,2,0,0,0,0],WW=[0,2,1,0,0,0,0];
function tent(r,z){return z<=r?(7-r)*z:r*(7-z)}
function val(r,R,j){let z=0;for(let s=1;s<=6;s++)if(R>>s&1)z+=tent(r,(j-r*s+49)%7)-tent(r,(-r*s+49)%7);return WW[pc(R)]*z;}
const Jtab=Array.from({length:7},(_,r)=>Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>Math.max(...Array.from({length:7},(_,j)=>val(r,R,j)-val(r,S,j))))));

function T(r,z){return z<=r*D/7?(7-r)*z:r*(D-z)}
const H=Array.from({length:7},(_,r)=>r===0?null:Array.from({length:185},(_,a)=>{
 if(!a)return null;const h=new Int32Array(xx.length*7);
 for(let i=0;i<xx.length;i++)for(let s=1;s<=6;s++){const z=(a*xx[i]-(r*s%7)*D/7+D*(r+1))%D;h[7*i+s]=T(r,z)-T(r,(7-r*s%7)%7*D/7)}
 return h
}));
const rows={},seen=new Set(),promoted=[],bad=[];
for(let mask=0;mask<1<<14;mask++){
 const k=pc(mask)+3;if(k<8||k>12)continue;const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);if(B.reduce(gcd)>1)continue;
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z}),[N,Q]=targets[k-8],G=7*D*N-Q*dot(P2,hist(R,xx));assert(G>0);
 const row=rows[k]??={cores:0,maxProd:0,tests:0,flags:0,unique:0,bad:0,minG1:null,maxProd1:0};row.cores++;
 const ixs=[],ws=[];for(let i=1;i<R.length;i++)if(R[i]!==R[i-1])for(let s=1;s<=6;s++){let w=(R[i-1]>>s&1)*WW[pc(R[i-1])]-(R[i]>>s&1)*WW[pc(R[i])];if(w){ixs.push(7*i+s);ws.push(w)}}
 for(let r=1;r<=6;r++){
  const J=seam(R,Jtab[r]),cut=Number(BigInt(J)*BigInt(D)*BigInt(Q)/(7n*BigInt(G)));row.maxProd=Math.max(row.maxProd,cut);
  const es=[];
  for(let h=r;h<=cut;h+=7)for(let a=1;h*a<=cut;a++){
   if(gcd(h,a)!==1||h===1&&B.includes(a))continue;
   let E=es[a];if(E===undefined){E=0;const v=H[r][a];assert(v, 'precompute');for(let i=0;i<ixs.length;i++)E+=v[ixs[i]]*ws[i];es[a]=E}
   row.tests++;
   if(BigInt(h*a)*BigInt(G)>BigInt(Q)*BigInt(E))continue;
   row.flags++;
   const F=[...B.map(b=>h*b),a].sort((a,b)=>a-b),key=F.join(",");
   if(seen.has(key))continue;seen.add(key);row.unique++;
   const [d,x]=wall(F),RR=masks(F,d,x),P=dot(K,hist(RR,x)),G1=7n*BigInt(d)*BigInt(N)-BigInt(Q)*BigInt(P);
   let V=0;for(let i=0;i<RR.length;i++)if(pc(RR[i])===1&&(i===0||RR[i]!==RR[i-1]))V++;
   if(row.minG1===null||G1<BigInt(row.minG1))row.minG1=G1.toString();
   if(G1<=0n){row.bad++;bad.push({k,F,h,a,B,G1:G1.toString(),d});continue}
   const cut1=Number(BigInt(V)*12n*BigInt(d)*BigInt(Q)/(7n*G1));row.maxProd1=Math.max(row.maxProd1,cut1);
   promoted.push({k,F,cut1});
  }
 }
}
return {rows,promoted,bad};
})();
const second=((arg)=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[481,1470],[2447,5880],[8899,17640],[3419,5880],[11381,17640]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));



const P2=[7,2,2,0,0,0,0],WW=[0,2,1,0,0,0,0];
function tent(r,z){return z<=r?(7-r)*z:r*(7-z)}
function val(r,R,j){let z=0;for(let s=1;s<=6;s++)if(R>>s&1)z+=tent(r,(j-r*s+49)%7)-tent(r,(-r*s+49)%7);return WW[pc(R)]*z;}
const Jtab=Array.from({length:7},(_,r)=>Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>Math.max(...Array.from({length:7},(_,j)=>val(r,R,j)-val(r,S,j))))));

const rows=arg.rows;
for(const {k,F,cut1} of arg.promoted){
 const row=rows[k],[N,Q]=targets[k-8],[d,x]=wall(F),R=masks(F,d,x),P=dot(K,hist(R,x)),G1=7n*BigInt(d)*BigInt(N)-BigInt(Q)*BigInt(P);assert(G1>0n);
 let V=0;const ix=[],ss=[],sg=[];for(let i=1;i<R.length;i++)if(R[i]!==R[i-1]){const s=pc(R[i-1])===1?Math.log2(R[i-1]):0,t=pc(R[i])===1?Math.log2(R[i]):0;if(s){ix.push(x[i]);ss.push(s);sg.push(1)}if(t){ix.push(x[i]);ss.push(t);sg.push(-1);V++}}
 row.testsFinal??=0;row.exceed??=[];row.ties??=[];row.max??=null;
 for(let r=1;r<=6;r++){
  const cut=Number(BigInt(V)*BigInt(r*(7-r))*BigInt(d)*BigInt(Q)/(7n*G1)),es=[];
  for(let g=r;g<=cut;g+=7)for(let v=1;g*v<=cut;v++){
   if(gcd(g,v)!==1||g===1&&F.includes(v))continue;
   let E=es[v];if(E===undefined){
    E=0;for(let i=0;i<ix.length;i++){const shift=(r*ss[i]%7)*(d/7);let z=(v*ix[i]-shift)%d;if(z<0)z+=d;let h=z<=r*d/7?(7-r)*z:r*(d-z);E+=sg[i]*h}assert(Number.isSafeInteger(E));es[v]=E;
   }
   row.testsFinal++;
   const n=BigInt(P)*BigInt(g*v)+BigInt(E),den=7n*BigInt(d)*BigInt(g*v),g2=BigInt(N)*den-BigInt(Q)*n;
   const cmp=row.max===null?1n:n*BigInt(row.max.den)-BigInt(row.max.n)*den;
   if(cmp>0n)row.max={n:n.toString(),den:den.toString(),F,g,v};
   if(g2<=0n){const Z=[...F.map(x=>g*x),v].sort((a,b)=>a-b);if(g2<0n)row.exceed.push({Z,n:n.toString(),den:den.toString()});else row.ties.push(Z)}
  }
 }
}
for(const k of Object.keys(rows)){rows[k].uniqueTies=[...new Set(rows[k].ties.map(x=>x.join(",")))];rows[k].nTies=rows[k].ties.length;delete rows[k].ties;}
return rows;
})(first);
console.log(second);
```
```js
console.log((()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,b)=>(a%b+b)%b;
let checks=0,neutral=0,independent=0,nontrivial=0;
for(let d=1;d<=24;d++)for(let u=1;u<=15;u++)for(let v=u+1;v<=15;v++){
 const g1=gcd(d,u),g2=gcd(d,v),h1=d/g1,h2=d/g2,c=gcd(h1,h2),a=h1/c,b=h2/c,va=u/g1,vb=v/g2,den=c*a*b;
 for(const t of [1,4,9]){const T=13,actual=Array(49).fill(0),pred=Array(49).fill(0);
 for(let j=0;j<d;j++){const x=Math.floor(7*u*(j*T+t)/(d*T))%7,y=Math.floor(7*v*(j*T+t)/(d*T))%7;actual[7*x+y]++}
 for(let ell=0;ell<c;ell++){
  const n1=Array.from({length:7},(_,s)=>Math.floor(a/7)+(mod(7*va*(ell*T+t)-a*s*c*T,7*c*T)<(a%7)*c*T?1:0));
  const n2=Array.from({length:7},(_,s)=>Math.floor(b/7)+(mod(7*vb*(ell*T+t)-b*s*c*T,7*c*T)<(b%7)*c*T?1:0));
  for(let s=0;s<7;s++)for(let q=0;q<7;q++)pred[7*s+q]+=n1[s]*n2[q];
 }
 let marg1=Array(7).fill(0),marg2=Array(7).fill(0);for(let s=0;s<7;s++)for(let q=0;q<7;q++){marg1[s]+=pred[s*7+q];marg2[q]+=pred[s*7+q]}
 for(let s=0;s<7;s++)for(let q=0;q<7;q++){
  if(actual[7*s+q]*den!==pred[7*s+q]*d)throw Error('CRT');
  const cov=pred[7*s+q]*den-marg1[s]*marg2[q];
  if(c===1||a%7===0||b%7===0){if(cov)throw Error('neutral');neutral++}else if(cov)nontrivial++;
  if(c===1)independent++;if(4*a*b*Math.abs(cov)>den*den)throw Error('cov bound');checks++;
 }
 }
}
return {checks,neutral,independent,nontrivial};
})());
```

Scope: the theorem covers a full unbounded two-exception scaled-core class rather than all arbitrary wide sets; the CRT formula describes the joint lift but does not prove the needed general low-dimensional GAP reduction or unrestricted LRC14.
