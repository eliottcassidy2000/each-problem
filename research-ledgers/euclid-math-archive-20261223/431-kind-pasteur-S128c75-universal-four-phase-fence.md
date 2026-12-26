# Transfer431 — universal continuum four-comb bound and clustered-tail theorem

Final-index4142 [S128c75/THM-1147](https://github.com/eliottcassidy2000/math/commit/53bf9e4b1e90b7ce4d180ffeed8a4497af3834de) obtains consecutive bad mass 2/21 and speculates growth with span. [430](https://github.com/eliottcassidy2000/each-problem/commit/c2259d6bd7f269aeff7fe947ac3e9f4b4a389c4a) treats all arithmetic quadruples. We now bound arbitrary unequal offsets uniformly.

Theorem: for E={0,x,y,B}, 0<x<y<B integers, G(t)=largest circular gap among {et mod1}, the measure of G<=2/7 is at most 1/7. For any 8-of-12 core P, speeds a+E and any last w>a+B, strict >1/14 joint safety follows whenever a>(24B+52)*194040/4087. This is a clustered regime, not unrestricted LRC.

Proof: four gaps <=2/7 summing to one have each >=1/7. Opposite pairs have clockwise distances in C=[3/7,4/7], adjacent in S=[1/7,2/7]∪[5/7,6/7]. The opposite pairs form one of three perfect matchings. Unless B=x+y the differences in each matching are distinct: (x,B−y),(y,B−x),(B,y−x). For two distinct positive frequencies p,q reduced by gcd, central-central overlap is <=1/21: Fourier interval coefficients are bounded by 1/(π|k|), common harmonics bound the mean error by 1/(3pq); pq>=13 thus suffices since mean=1/49. Check the 14 remaining pairs pq<=12 exactly, max1/21 at (1,3). Union over the three matchings proves <=1/7.

If B=x+y, phases are {0,u,v,u+v}. Opposite matching (B,y−x) would require u,v∈S and u+v,u−v∈C. If same side of S their difference lies within 1/7 of an integer, if opposite sides their sum does, contradiction. Other matchings require (u∈C,v∈S) or vice versa. Their combined mean is 4/49; S is two intervals so the absolute Fourier error in the sum is <=4/(3pq), sufficient at pq>=22. Exact residual 28 pairs pq<=21 have max1/7 at (1,2). This proves the uniform measure bound.

Physical transfer: exact 495-core census gives minimum mass 31807/194040 and at most26 components. Erode each component end by 1/a, losing <=52/a. For ε>0 the region 2/7<G<=2/7+ε has measure <=12ε, as G must equal a fractional difference of an ordered pair (12 possibilities), uniform on the circle. Put ε=2B/a. Since 31807/194040−1/7=4087/194040, the stated bound leaves t in an eroded core with G(t)>2/7+2B/a. The complete a-period containing t is contained in the core. On that period t' differs from t by <=1/a, so all relative phases et' shift by <=B/a. The maximal limiting gap has good width G−1/7; offset zero ensures this open interval doesn't wrap the base period. Shrink each end by B/a, giving a physical interval >1/(7a), longer than a single bad tooth of w>a+B. Therefore strict joint safety. No unquantified convergence or core-boundary assumption is used.

Exact continuum test through span42 (9748 primitive patterns) finds stronger max2/21, attained only by (1,2,3). This is finite evidence, not the uniform theorem.

Replay pair checks:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function pair(p,q,sideMode){let D=7*p*q,B=new Set([0,D]);for(let a of [p,q])for(let j=0;j<a;j++)for(let s of [1,2,3,4,5,6])B.add((7*j+s)*D/(7*a));B=[...B].sort((a,b)=>a-b);let m=0;for(let i=1;i<B.length;i++){let l=B[i-1],r=B[i],t=l+r,v=[p,q].map(v=>7*(t*v%(2*D)));let mid=z=>z>=6*D&&z<=8*D,side=z=>(z>=2*D&&z<=4*D)||(z>=10*D&&z<=12*D);if(sideMode?(mid(v[0])&&side(v[1])||mid(v[1])&&side(v[0])):mid(v[0])&&mid(v[1]))m+=r-l}return [m,D]}
let cnt=[0,0],best=[[0,1],[0,1]],w=[[],[]];for(let mode of [0,1])for(let p=1;p<=21;p++)for(let q=p+1;p*q<=(mode?21:12);q++){if(gcd(p,q)>1)continue;let [m,D]=pair(p,q,mode);if(m*(mode?7:21)>D)throw Error([p,q,m,D]);cnt[mode]++;if(m*best[mode][1]>best[mode][0]*D){best[mode]=[m,D];w[mode]=[[p,q]]}else if(m*best[mode][1]===best[mode][0]*D)w[mode].push([p,q])}console.log(cnt,best,w)
```
Core census:
```js
function gcd(a,b){return b?gcd(b,a%b):a}function add(S,v){v=BigInt(v);let D=S.D/gcd(S.D,14n*v)*14n*v,k=D/S.D,h=D/(14n*v),T=14n*h,R=[],L=0n;for(let [a,b] of S.R){a*=k;b*=k;for(let i=a/T;i*T+h<b;i++){let l=a>i*T+h?a:i*T+h,r=b<i*T+13n*h?b:i*T+13n*h;if(r>l){R.push([l,r]);if(r-l>L)L=r-l}}}return {D,R,L}}
function* choose(n,k,s=1,p=[]){if(!k){yield p;return}for(let i=s;i<=n-k+1;i++)yield* choose(n,k-1,i+1,[...p,i])}
let E={D:14n,R:[[0n,14n]],L:14n},M=[1n,1n],C=0,best=[];for(let p of choose(12,8)){let S=p.reduce(add,E),v=S.R.reduce((n,[a,b])=>n+b-a,0n);if(v*M[1]<M[0]*S.D){M=[v,S.D];best=p}C=Math.max(C,S.R.length)}let g=gcd(...M);console.log(M.map(x=>String(x/g)),best,C)
```
Optional continuum test:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function mass(a,b,c){let e=[0n,BigInt(a),BigInt(b),BigInt(c)],d=[];for(let j=1;j<4;j++)for(let i=0;i<j;i++)d.push(e[j]-e[i]);let D=7n*d.reduce((x,y)=>x/gcd(x,y)*y,1n),B=new Set([0n,D]);for(let v of d){let h=D/(7n*v);for(let j=0n;j<v;j++)for(let s of [0n,2n,5n])B.add((7n*j+s)*h)}let S=[...B].sort((x,y)=>x<y?-1:1),num=0n;for(let i=1;i<S.length;i++){let x=S[i-1]+S[i],P=e.map(v=>v*x%(2n*D)).sort((x,y)=>x<y?-1:1),G=2n*D-P[3];for(let k=1;k<4;k++)if(P[k]-P[k-1]>G)G=P[k]-P[k-1];if(7n*G<=4n*D)num+=S[i]-S[i-1]}let g=gcd(num,D);return [num/g,D/g]}
let best=[0n,1n],hits=[],counts=0,over164=[],level=[];for(let c=3;c<=42;c++){for(let a=1;a<c;a++)for(let b=a+1;b<c;b++){if(gcd(gcd(a,b),c)>1)continue;let q=mass(a,b,c);counts++;if(q[0]*best[1]>best[0]*q[1]){best=q;hits=[]}if(q[0]*best[1]===best[0]*q[1])hits.push([a,b,c]);if(q[0]*250n>41n*q[1])over164.push([a,b,c,...q.map(String)])}if(c%7===0)level.push([c,...best.map(String),hits.slice(0,5)])}console.log(counts,best.map(String),hits,level)
```
