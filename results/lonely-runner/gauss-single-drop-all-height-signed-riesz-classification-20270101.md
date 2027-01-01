# Complete signed-Riesz classification for every single drop and integer outsider

Extends [Cauchy's three signed-amplitude certificates](https://github.com/eliottcassidy2000/each-problem/commit/801e6a60ea4a1e6fd30b3ff19b3131685b119915) and his [high-outsider Fejer theorem](https://github.com/eliottcassidy2000/each-problem/commit/c91f748e982868a66561d3c02e092c5594843413).

**Theorem.** Let V=({1,...,13} minus {j}) union {v}, 1<=j<=13, integer v>=14. Put M(t)=sum_{u in V}1_{||ut||<=1/14}. There exists a signed Riesz product R=prod_{u in V}(1+eps_u cos(2pi u t)), eps_u=±1, with integral(M-1)R<0, EXCEPT exactly (j,v)=(12,24),(12,36). Both exceptions admit no certificate even with arbitrary amplitudes in [-1,1], by the corner theorem. Thus all single-drop boards with outsider a multiple of 14 have the fixed-frequency amplitude certificate. This is not a theorem for arbitrary runner banks.

At (12,24) the actual lonely-runner maximum is precisely 1/14, so there is no strict-safe region for ANY positive weight. At (12,36) the actual maximum is 3/41>1/14, with witness t=17/41, yet all 8192 signed corners fail. Hence this is a genuine fixed-frequency amplitude obstruction even in a configuration with strict-safe times.

## One bank of core signs works almost everywhere
Choose the following negative core frequencies; all remaining core frequencies positive. Choose either sign on the outsider (negative suffices for all v>=1200). These 13 banks plus six literal exceptions cover every nonexceptional pair. No optimality of the core signs is needed.

j=1: {4,5,6,7,8,9,10,11,12,13}, D=24880, C=11963070
j=2: {1,3,5}, D=1452, C=829664
j=3: {1,2,4,5,7,8,9,10,11,12,13}, D=590, C=315624
j=4: {1,2,5,6,10,12,13}, D=2224, C=1130546
j=5: {2,3,6,7,8,10,12,13}, D=1222, C=639654
j=6: {2,3,4,8,9}, D=17736, C=8980206
j=7: {2,3,4,10,11,13}, D=1618, C=934996
j=8: {3,4,5,6,9,11,12,13}, D=3712, C=2079936
j=9: {1,2,3,7,8,10,11,12}, D=3732, C=1803806
j=10: {2,4,5,6,8,12}, D=1936, C=781130
j=11: {1,2,4,5,6,7,9,10,12,13}, D=4280, C=1947508
j=12: {1,4,6,10,11,13}, D=3580, C=1849708
j=13: {3,4,5,6,7,8,10,11}, D=2708, C=1434984

Here R_core=2^-12 sum_h P_h e^(2pi i h t), D=P_0, S=sum_core u=91-j and C=sum_core u * max_s sum_{h==s mod u}|P_h|. The listed C's are computed by literal polynomial arithmetic.

## Infinite tail bound
For v>S, the outsider does not change the normalization of the core. With the negative sign, the outsider's own contribution to the normalized numerator is exactly 1/7-sin(pi/7)/pi: only the core's zero mode can meet a multiple of v. The interaction term with M_core is -sum_h P_h Mhat_core(v+h)/D. Since each harmonic of a slow u is zero unless u divides v+h, and then has absolute value <=u/[pi(v-S)], this interaction is bounded by C/[D*pi*(v-S)]. This uses the ACTUAL residue groups of the signed coefficients, not an independent-phase assumption.

Thus at every v>=1200 the normalized ratio is at most the core ratio plus 1/7-sin(pi/7)/pi+C/[D*pi*(1200-S)]. All thirteen bounds are strictly <1, by exact rational arithmetic. The largest is <.987579 at j=6. This eliminates the infinite outsider bank using fixed-frequency products, rather than a separate powered Fejer polynomial.

## Finite exact certificate
For 14<=v<1200 the two outsider signs on the above core patterns give strict certificates for 15,410 of the 15,418 pairs. Eight require attention. Six are certified by these replacement full sign banks (list negative frequencies):
(4,15): {1,2,3,6,15}
(4,19): {2,3,6,7,10,12,19}
(10,20): {1,2,5,6,8,9,11,12,13}
(12,19): {4,5,6,7,10,19}
(12,31): {3,5,6,7,9,31}
(13,14): {1,3,6,12,14}
The two remaining (12,24),(12,36) have strictly positive integral(M-1)R at every corner by the interval Walsh transform. The scaled lower numerator minimum at the two respectively is 7487405913698 and 8096845331140 (scale 2^13 * 10^12). No uncertain corners. The exhaustive search is ONLY needed on these two small finite exceptions.

## Reproducible exact JS verification
The sine and pi rational brackets are those already derived by Machin/Taylor in Cauchy's source. All interval operations below use BigInt and outward rounding.
```js

const Q=1000000000000n,PI=[3141592653589n,3141592653591n],SN=[[0n,0n],[433883739117n,433883739119n],[781831482467n,781831482470n],[974927912181n,974927912183n]];
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
function f(k){if(k===0)return [floor(Q,7n),ceil(Q,7n)];let z=k%14,sgn=1;if(z>=7)z-=7,sgn=-1;z=Math.min(z,7-z);let [s,t]=SN[z],a=floor(s*Q,PI[1]*BigInt(k)),b=ceil(t*Q,PI[0]*BigInt(k));return sgn>0?[a,b]:[-b,-a]}
function poly(V,neg){let P=new Map([[0,1n]]);for(let v of V){let s=neg.includes(v)?-1n:1n,mp=new Map;for(let [h,c]of P)for(let [k,w]of [[h,2n],[h-v,s],[h+v,s]])mp.set(k,(mp.get(k)||0n)+c*w);P=mp}return P}
function coeff(V,h,offset){h=Math.abs(h);if(h===0)return [floor(BigInt(V.length-7*offset)*Q,7n),ceil(BigInt(V.length-7*offset)*Q,7n)];let a=0n,b=0n;for(let v of V)if(h%v===0){let [l,u]=f(h/v);a+=l;b+=u}return[a,b]}
function pair(P,F){let a=0n,b=0n;for(let[h,c]of P){let [l,u]=F(Math.abs(h));if(c>=0n){a+=c*l;b+=c*u}else{a+=c*u;b+=c*l}}return[a,b]}
function add(a,b){return[a[0]+b[0],a[1]+b[1]]}
function scale(a,s){return s>=0n?[a[0]*s,a[1]*s]:[a[1]*s,a[0]*s]}

const rows=[{"j":1,"neg":[4,5,6,7,8,9,10,11,12,13]},{"j":2,"neg":[1,3,5]},{"j":3,"neg":[1,2,4,5,7,8,9,10,11,12,13]},{"j":4,"neg":[1,2,5,6,10,12,13]},{"j":5,"neg":[2,3,6,7,8,10,12,13]},{"j":6,"neg":[2,3,4,8,9]},{"j":7,"neg":[2,3,4,10,11,13]},{"j":8,"neg":[3,4,5,6,9,11,12,13]},{"j":9,"neg":[1,2,3,7,8,10,11,12]},{"j":10,"neg":[2,4,5,6,8,12]},{"j":11,"neg":[1,2,4,5,6,7,9,10,12,13]},{"j":12,"neg":[1,4,6,10,11,13]},{"j":13,"neg":[3,4,5,6,7,8,10,11]}];
const replacements=[{"j":4,"w":15,"neg":[1,2,3,6,15]},{"j":4,"w":19,"neg":[2,3,6,7,10,12,19]},{"j":10,"w":20,"neg":[1,2,5,6,8,9,11,12,13]},{"j":12,"w":19,"neg":[4,5,6,7,10,19]},{"j":12,"w":24,"neg":[4,5,6,7,8,9,10,11,24]},{"j":12,"w":31,"neg":[3,5,6,7,9,31]},{"j":12,"w":36,"neg":[5,6,7,8,9,10,36]},{"j":13,"w":14,"neg":[1,3,6,12,14]}];
let failures=[],checks=0;
for(let r of rows){
 let V=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==r.j),P=poly(V,r.neg),D=P.get(0),S=V.reduce((a,b)=>a+b,0),F=Array.from({length:1200+S},(_,h)=>coeff(V,h,0));
 let C=0n;for(let v of V){let buckets=Array(v).fill(0n);for(let[h,c]of P)buckets[(h%v+v)%v]+=c<0n?-c:c;C+=BigInt(v)*buckets.reduce((a,b)=>a>b?a:b)}
 let core=pair(P,h=>F[h])[1],outs=f(0)[1]-f(1)[0],err=ceil(C*Q*Q,PI[0]*BigInt(1200-S));
 if(core+D*outs+err>=D*Q)throw Error('high failed');
 for(let w=14;w<1200;w++){
  function ff(h){h=Math.abs(h);let v=F[h];if(h%w===0)v=add(v,f(h/w));return h===0?add(v,[-Q,-Q]):v}
  let B=pair(P,h=>ff(h)),lo=0n,hi=0n;
  for(let[h,c]of P){let A=scale(add(ff(h-w),ff(h+w)),c);lo+=A[0];hi+=A[1]}
  let plus=2n*B[1]+hi,minus=2n*B[1]-lo;
  if((plus<minus?plus:minus)>=0n)failures.push([r.j,w]);
  checks++;
 }
}
if(checks!==15418||JSON.stringify(failures)!==JSON.stringify(replacements.map(r=>[r.j,r.w])))throw Error('finite bank');
function all(V){
 let n=V.length,B=1<<n,S=V.reduce((a,b)=>a+b,0),F=Array.from({length:S+1},(_,h)=>coeff(V,h,1)),lo=Array(B).fill(0n),hi=Array(B).fill(0n);
 function visit(i,m,pop,P){if(i===n){let [a,b]=pair(P,h=>F[h]),k=1n<<BigInt(n-pop);lo[m]=a*k;hi[m]=b*k;return}visit(i+1,m,pop,P);let R=new Map,v=V[i];for(let[h,c]of P)for(let j of [h-v,h+v])R.set(j,(R.get(j)||0n)+c);visit(i+1,m|(1<<i),pop+1,R)}
 visit(0,0,0,new Map([[0,1n]]));
 for(let s=1;s<B;s*=2)for(let j=0;j<B;j+=2*s)for(let k=j;k<j+s;k++){let l=k+s,a=lo[k],b=hi[k],c=lo[l],d=hi[l];lo[k]=a+c;hi[k]=b+d;lo[l]=a-d;hi[l]=b-c}
 return lo.every(x=>x>0n);
}
for(let r of replacements){let V=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==r.j).concat(r.w);if(r.j===12&&(r.w===24||r.w===36)){if(!all(V))throw Error('exception not certified')}else if(pair(poly(V,r.neg),h=>coeff(V,h,1))[1]>=0n)throw Error('replacement failed')}
for(let w of [24,36]){let best={a:0,d:1,min:0};let V=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==12).concat(w);for(let d=1;d<=2*w;d++)for(let a=0;2*a<=d;a++){let m=Math.min(...V.map(v=>Math.min((v*a)%d,d-(v*a)%d)));if(m*best.d>best.min*d)best={a,d,min:m}}console.log(w,best)}
```
The last finite maximum check is rigorous because the minimum of piecewise-affine distances can attain its maximum only at a breakpoint or a crossing of two affine pieces (or on a constant interval whose endpoint is such a point). All these times have form integer/d with d<=2 max V, including the boundary 0,1/2. It returns 1/14 and 3/41 respectively. For v24 absence of strict-safe region independently forbids the certificate; the other v36 proves the genuine gap.

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [finite Walsh profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The residue-group coefficient bound is the named finite observer that compresses the infinite signed-corner search.
