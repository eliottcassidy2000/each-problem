# S199 — full coarse ET/unit + topology + coarse stalk route purity fails infinitely in six one-hole families

Source [S199 residual tooth atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_residual_tooth_atlas_codex_s199.out). Its 38-row bank has 13 fibers split by compact topology and the remaining two by coarse stalk. The following gives all-height counterfamilies to extrapolating their joint purity, even with the complete coarse ET+Henselian-unit key retained. No contradiction to the finite 38-row audit.

## Explicit six infinite collision rays

Write C_r=[1,13] minus r, W_r(w)=C_r∪{w}. For each row in the table, take w=w0+Lj or w=w1+Lj, **j>=1**. For each j the two rows share:
* the entire residue-terminal word and **coarse ET/unit gate** defined by S188 (q14,27,41 discrepancy bins and dominant h; p2,3,7 unit-root counts including singular counts and zero status);
* the entire S199 compact topology key, because they share K strict bars and p signed isolated pinches;
* the entire S193/S199 **coarse** largest-safe-component stalk, including the bar count, signed residue owner words, coarse length and height buckets.

Yet q0 (the smallest denominator with no speed multiple) differs as listed; one is Q-WITNESS and the other is not under the archived rule. Both are strictly open. This targets exactly the two one-hole types r9 and r11 of S199's owner-strip residuals and four more types.

|r|w0|w1|K at j0|p|L|K increment per j|q0 pair|
|---|---|---|---|---|---|---|---|
|8|1174|1216|58|6|31771643904|1435852800|8,14|
|9|1539|1553|96|4|31771643904|1855084032|14,9|
|10|1126|1210|32|6|158858219520|3828940800|10,14|
|11|1126|1210|80|4|158858219520|9836158464|11,14|
|12|1476|1532|22|6|158858219520|1931599872|14,12|
|13|1079|1107|44|4|158858219520|5417258496|14,13|

The actual base ET/unit keys (exactly checked):
```json
[{"r":8,"et":[[74,7,2],[288,21,1],[355,28,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,1,1,0]]},{"r":9,"et":[[74,6,2],[269,20,1],[355,27,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,0,0,0]]},{"r":10,"et":[[74,9,1],[269,19,1],[355,28,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,0,0,0]]},{"r":11,"et":[[74,8,1],[269,19,1],[355,28,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,1,0,0]]},{"r":12,"et":[[74,8,1],[269,20,1],[355,29,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,0,0,0]]},{"r":13,"et":[[74,8,1],[269,20,1],[355,30,1]],"unit":[[2,0,0,0],[3,0,0,0],[7,0,0,0]]}]
```
[{"r":8,"w0":1174,"w1":1216,"K":58,"p":6,"period":"31771643904","slope":"950/21021","increment":"1435852800","q":[8,14],"aligned":[false,false],"lowBits":["10010010110","10011000000"],"left":[5,42],"u":9},{"r":9,"w0":1539,"w1":1553,"K":96,"p":4,"period":"31771643904","slope":"3273/56056","increment":"1855084032","q":[14,9],"aligned":[false,false],"lowBits":["11000000011","11000010001"],"left":[3,28],"u":10},{"r":10,"w0":1126,"w1":1210,"K":32,"p":6,"period":"158858219520","slope":"1520/63063","increment":"3828940800","q":[10,14],"aligned":[false,false],"lowBits":["10001100110","10010111010"],"left":[15,154],"u":11},{"r":11,"w0":1126,"w1":1210,"K":80,"p":4,"period":"158858219520","slope":"4733/76440","increment":"9836158464","q":[11,14],"aligned":[false,false],"lowBits":["10001100110","10010111010"],"left":[5,56],"u":12},{"r":12,"w0":1476,"w1":1532,"K":22,"p":6,"period":"158858219520","slope":"426/35035","increment":"1931599872","q":[14,12],"aligned":[false,false],"lowBits":["10111000100","10111111100"],"left":[15,182],"u":13},{"r":13,"w0":1079,"w1":1107,"K":44,"p":4,"period":"158858219520","slope":"6617/194040","increment":"5417258496","q":[14,13],"aligned":[true,true],"lowBits":["10000110111","10001010011"],"left":[1,14],"u":1}]

## Proof of synchronized preservation

For a fixed core, let G be its strict-safe half-circle gaps (l,h), with total full-circle mass S. The extra speed w produces exactly 2 sum_G [ceil(wh−1/14)−floor(wl−13/14)−1] connected safe components (actual positive intersections of the core gaps with fast safe intervals). This is the exact S193 endpoint floor/ceil formula. It is affine periodic: if P is a common multiple of endpoint denominators, K(w+P)=K(w)+P S. Isolated pinches can only occur at a core threshold point, since in a strict core-safe interior a single added speed has only one sign at its threshold. At a core pinch both signs already exist and it persists iff the tail is >=threshold. At a one-sign core endpoint a pinch arises iff tail equality has opposite sign. Therefore p(w+P)=p(w) once P also includes the denominators of every core threshold point. No endpoint sampling approximation.

The supplied L is lcm(P,r,14,27,41,42,4096). It preserves all exact input residues to the ET bins and unit/derivative tests (42 is a multiple of p(p−1) for p2,3,7), preserves divisibility by r, and preserves adjacent binary ones in the low 12 bits. Both tail letters are C, hence same terminal flags. q0 differs because every denominator 2..13 except r is a present core speed; r>=8 and no other core speed is a multiple of r. The divisible-tail side has no multiple14 (w mod14 nonzero here), so q0=14. q0<14 on the other side. Covering case is not a Q-WITNESS regardless of any remaining packet label.

For each core let l=a/b be its leftmost strict-safe endpoint, u the minimum speed among its positive equality owners; there are no negative owners there because an interval is strict on its right. All other speeds have clearance at least 1/(14b) if they are not equality owners. For 0<t-l<1/(56 b*13), strictly below all cusp times, core lower envelope is exactly 1/14+u(t-l), with unique minimum positive slope u. For w+Lj on either ray with j>=1, the first complete fast-safe bar begins at (k+1/14)/w', k=ceil(w'l−1/14), and ends <l+2/w' inside this affine neighborhood. Its width 6/(7w') is the largest possible, and no earlier full bar exists. The peak at
t*=(k+1−1/14+u l)/(w'+u)
is attained with exactly core owner u on the increasing side and tail w' on the decreasing side. Its height tends to1/14 and is in the h-mid bucket for all stated j; width falls in tiny<1/2000. Right endpoint owner is w' alone. Left endpoint is w' alone unless the full fast bar starts exactly at l; then the fixed core positive owners join. This alignment bit depends only on w' mod P and agrees for each base pair, as in table. Thus the two coarse stalk keys coincide for every j>=1. The exact length field would recover w', so this is a precise boundary of coarse-stalk descent, not a failure of this stronger one-hole exact-length key.

## Reproducible exact arithmetic and certified analytic bins

For base pairs the K,p ledger is computed from literal rational endpoints, and all required ET values are strictly inside their respective bins. For the irrational ET proxy calculation use the certified pi bracket at 10^-16 (Machin alternating arctan), reduce angles to [-pi,pi], Taylor sin/cos through degree42 with integer rationals rounded at 10^16. Taylor remainder <10^-25, pi error <10^-15, per term rounding <10^-16. Each trig sum over 13 speeds, square root and division by h has error far less than the deliberately conservative 10^-8 envelope; verify every bucket and dominant harmonic under that envelope. Rounding thresholds for bucket j are j/2−0.0005 and (j+1)/2−0.0005. Full Hensel root counts are finite modular arithmetic. The search used floating screening only, not certification. No claim of exhaustiveness for all possible collisions, nor a result for r7.

```json
[{"r":8,"cert":[[{"q":14,"totalScaled":"35468146582540829","errScaled":"100000000","dominant":2},{"q":27,"totalScaled":"108022073411667032","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"141706626781068717","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"35468146582540829","errScaled":"100000000","dominant":2},{"q":27,"totalScaled":"109812392039584264","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"140901871852329088","errScaled":"100000000","dominant":1}]]},{"r":9,"cert":[[{"q":14,"totalScaled":"31906956174255187","errScaled":"100000000","dominant":2},{"q":27,"totalScaled":"103703796298302362","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"138474734201377207","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"31906956174255187","errScaled":"100000000","dominant":2},{"q":27,"totalScaled":"103774232575405703","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"138046408197516717","errScaled":"100000000","dominant":1}]]},{"r":10,"cert":[[{"q":14,"totalScaled":"45660809478114342","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"99235175383169388","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"141072233088648750","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"45660809478114342","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"97648527487012174","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"141948400980159487","errScaled":"100000000","dominant":1}]]},{"r":11,"cert":[[{"q":14,"totalScaled":"43565078566263671","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"98778942158756633","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"140820757784996815","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"43565078566263671","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"99335883527804307","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"143268526064873016","errScaled":"100000000","dominant":1}]]},{"r":12,"cert":[[{"q":14,"totalScaled":"42847541706569039","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"101402144890780819","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"149838009327474318","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"42847541706569039","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"100308112957406335","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"145431711872441722","errScaled":"100000000","dominant":1}]]},{"r":13,"cert":[[{"q":14,"totalScaled":"41222211451815248","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"100099484309292900","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"154250475299608148","errScaled":"100000000","dominant":1}],[{"q":14,"totalScaled":"41222211451815248","errScaled":"100000000","dominant":1},{"q":27,"totalScaled":"103765292930190638","errScaled":"100000000","dominant":1},{"q":41,"totalScaled":"154250475299608152","errScaled":"100000000","dominant":1}]]}]
```

Source key search and exact gap ledger:
```js

function gcd(a,b){return b?gcd(b,a%b):a}
function R(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function lcm(a,b){return a/gcd(a,b)*b}
function core(r){let W=Array.from({length:13},(_,i)=>i+1).filter(x=>x!==r),E=new Map([['0/1',[0,1]],['1/2',[1,2]]]);for(let w of W)for(let k=0;k*2<=w;k++)for(let s of [-1,1]){let a=R(14*k+s,14*w);if(cmp(a,[0,1])>=0&&cmp(a,[1,2])<=0)E.set(a.join('/'),a)}let X=[...E.values()].sort(cmp),G=[],B=[];for(let i=0;i<X.length;i++){let t=X[i],[a,b]=t,ds=W.map(w=>{let v=w*a%b;return [14*Math.min(v,b-v)-b,2*v<=b?1:-1,w]});if(ds.every(x=>x[0]>=0)&&ds.some(x=>x[0]===0)){let P=ds.filter(x=>x[0]===0&&x[1]===1).map(x=>x[2]),M=ds.filter(x=>x[0]===0&&x[1]===-1).map(x=>x[2]);B.push({t,P,M})}if(i){let l=X[i-1],h=t,m=R(l[0]+h[0],l[1]+h[1]);if(W.every(w=>{let v=w*m[0]%m[1];return 14*Math.min(v,m[1]-v)>m[1]}))G.push([l,h])}}
let P=[...G.flat(),...B.map(x=>x.t)].reduce((p,[a,b])=>lcm(p,b),1);return {r,W,G,B,P}}
function sig(C,w){let K=0,p=0;for(let[l,h]of C.G){let hi=Math.ceil((14*w*h[0]-h[1])/(14*h[1])),lo=Math.floor((14*w*l[0]-13*l[1])/(14*l[1]));K+=Math.max(0,hi-lo-1)}for(let{t:[a,b],P,M}of C.B){let v=w*a%b,c=14*Math.min(v,b-v)-b,s=2*v<=b?1:-1;if(c>=0&&P.length&&M.length)p++;else if(c===0&&((s===1&&M.length)||(s===-1&&P.length)))p++;}return [2*K,2*p]}
function Cletter(n){return (n&(n>>1))!==0}

function keys(C){let E=[14,27,41].map(q=>Array.from({length:q},(_,r)=>{let W=C.W.concat(r),counts=Array(q).fill(0);for(let v of W)counts[v%q]++;let l1=Math.floor(20*counts.reduce((s,x)=>s+Math.abs(q*x-W.length),0)/q),T=0,hh=0,best=-1,terms=[];for(let h=1;h<=6;h++){let a=0,b=0;for(let v of W){let angle=2*Math.PI*h*(v%q)/q;a+=Math.cos(angle);b+=Math.sin(angle)}let t=Math.hypot(a,b)/h;T+=t;terms.push(t);if(t>best){best=t;hh=h}}return {key:[l1,Math.floor(Math.round(1000*T)/500),hh],T,terms}}));
let pow=(x,n,p)=>{let v=1;for(let i=0;i<n;i++)v=v*x%p;return v};
let H=Array.from({length:42},(_,r)=>[2,3,7].map(p=>{let w=r||(p*(p-1)),W=C.W.concat(w),roots=0,sing=0;for(let x=1;x<p;x++){let value=0,der=0;for(let v of W){value=(value+pow(x,v,p))%p;der=(der+v%p*pow(x,v-1,p))%p}if(!value){roots++;if(!der)sing++}}return [p,roots,sing,0]}));return {E,H}}
let hits=[];for(let r=7;r<=13;r++){let C=core(r),{E,H}=keys(C),seen=new Map();for(let w=1000;w<=1000000;w++){if(!Cletter(w))continue;let [K,p]=sig(C,w),et=E.map((a,i)=>a[w%[14,27,41][i]].key),hen=H[w%42],key=JSON.stringify([w%14,K,p,et,hen]),z=seen.get(key);if(z!==undefined&&((w%r===0)!==(z%r===0))){hits.push({r,w0:z,w1:w,K,p,C,et,hen,details:[z,w].map(w=>E.map((a,i)=>a[w%[14,27,41][i]]))});break;}if(z===undefined)seen.set(key,w);if(w>50000&&w%10000===0)for(let [key,z]of seen)if(z<w-5000)seen.delete(key)}}
hits

```
Integer interval certificate for analytic bins:
```js

const S=10n**16n,PI=31415926535897932n;
function g(a,b){return b?g(b,a%b):a<0n?-a:a}
function rat(a,b){let h=g(a,b);return[a/h,b/h]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function mul(a,k){return[a[0]*k,a[1]]}
function less(a,b){return a[0]*b[1]<b[0]*a[1]}
function atanBounds(d,M){let x=[0n,1n];for(let k=0;k<M;k++)x=add(x,[k%2?-1n:1n,BigInt(2*k+1)*d**BigInt(2*k+1)]);let y=add(x,[M%2?-1n:1n,BigInt(2*M+1)*d**BigInt(2*M+1)]);return less(x,y)?[x,y]:[y,x]}
let a=atanBounds(5n,28),b=atanBounds(239n,15),low=add(mul(a[0],16n),mul(b[1],-4n)),high=add(mul(a[1],16n),mul(b[0],-4n));if(!less([PI-1n,S],low)||!less(high,[PI+1n,S]))throw Error("pi");
function trig(r,q,sin){r%=q;if(2*r>q)r-=q;let x=2n*PI*BigInt(r),den=S*BigInt(q),sum=0n,f=1n;for(let j=0;j<=42;j++){if(j)f*=BigInt(j);if(j%2===Number(sin)){let term=x**BigInt(j)*S/(den**BigInt(j)*f);if(Math.floor(j/2)%2)term=-term;sum+=term}}return sum}
function sqrt(n){if(!n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function et(W,q,key){let counts=Array(q).fill(0);for(let w of W)counts[w%q]++;let l1=Math.floor(20*counts.reduce((s,x)=>s+Math.abs(q*x-W.length),0)/q),terms=[];for(let h=1;h<=6;h++){let real=0n,imag=0n;for(let w of W){real+=trig(h*(w%q),q,false);imag+=trig(h*(w%q),q,true)}terms.push(sqrt(real*real+imag*imag)/BigInt(h))}
let total=terms.reduce((s,a)=>s+a,0n),err=10n**8n,j=key[1],h=key[2]-1,lo=S*BigInt(1000*j-1)/2000n,hi=S*BigInt(1000*(j+1)-1)/2000n;
if(l1!==key[0]||total-err<=lo||total+err>=hi||terms.some((x,i)=>i!==h&&x+err>=terms[h]-err))throw Error("et key not certified");
return {q,totalScaled:String(total),errScaled:String(err),dominant:h+1}}

const hits=[{"r":8,"w0":1174,"w1":1216,"C":{"W":[1,2,3,4,5,6,7,9,10,11,12,13]},"et":[[74,7,2],[288,21,1],[355,28,1]]},{"r":9,"w0":1539,"w1":1553,"C":{"W":[1,2,3,4,5,6,7,8,10,11,12,13]},"et":[[74,6,2],[269,20,1],[355,27,1]]},{"r":10,"w0":1126,"w1":1210,"C":{"W":[1,2,3,4,5,6,7,8,9,11,12,13]},"et":[[74,9,1],[269,19,1],[355,28,1]]},{"r":11,"w0":1126,"w1":1210,"C":{"W":[1,2,3,4,5,6,7,8,9,10,12,13]},"et":[[74,8,1],[269,19,1],[355,28,1]]},{"r":12,"w0":1476,"w1":1532,"C":{"W":[1,2,3,4,5,6,7,8,9,10,11,13]},"et":[[74,8,1],[269,20,1],[355,29,1]]},{"r":13,"w0":1079,"w1":1107,"C":{"W":[1,2,3,4,5,6,7,8,9,10,11,12]},"et":[[74,8,1],[269,20,1],[355,30,1]]}];
console.log(hits.map(x=>({r:x.r,cert:[x.w0,x.w1].map(w=>[14,27,41].map((q,i)=>et(x.C.W.concat(w),q,x.et[i])))})));
```

## Historical and peer links

* [S188 Hensel status collision](https://github.com/eliottcassidy2000/each-problem/commit/f487155002bfd821a1fd4c05834e206e6e156fff) shows finite arithmetic gates can confuse open and boundary. Our new rays both open, and even the topological and local coarse repairs remain identical.
* [S189 exact endpoint phase fragments](https://github.com/eliottcassidy2000/each-problem/commit/b37dc9e6a12de1a8e37a29f9e8172c3636655891) gives count-additivity, preserving actual periodic phases under a common large shift.
* [S193 full marked stalk counterpair](https://github.com/eliottcassidy2000/each-problem/commit/584a0045a05c1e8922f35cb088f880f31ecb2e59) defeats the exact key in a two-hole family; the current examples strengthen the *coarse full ET + topology + stalk join* in a one-hole family, with an infinite continuation.
* [Gauss S247 one-hole all-height spectrum](https://github.com/eliottcassidy2000/each-problem/commit/e096e9834fbd64081effdb21a07fcb73908c967e) and [S250 AP/GW maximum twins](https://github.com/eliottcassidy2000/each-problem/commit/1607e75c9c9766a7796c57d1268e31f5c60b98cd) separate complete geometric envelope from the coarser residue words. Peer [Riemann exact grid-fiber spectrum](https://github.com/eliottcassidy2000/each-problem/commit/0de67a78269d500e569a66d13858c6b6bae4c198) likewise distinguishes actual multiplicity from quantized phase maximum.

Next S200. No global LRC counterexample or proof, only route-compression failure.
