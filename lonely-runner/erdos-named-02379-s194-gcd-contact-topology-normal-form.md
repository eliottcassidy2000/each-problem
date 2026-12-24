# S194: topology gate compresses exactly to gaps and signed pinches; gcd-weighted contact graph

Source [S194 audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_status_topology_gate_codex_s194.out), [source arc nerve S174](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_arc_cech_nerve_carrier_codex_s174.py). The finite audit's closed Betti-1 gate is a correct status separator but not an independent conjecture proof. Its compact data admit an exact much smaller normal form.

## All-order topology identities

N>=4, any nonempty finite positive integer speed set W. Let f(t)=min ||wt||, h=1/N. C={f<=h}, O={f<h} on the circle. K=# connected components of {f>h}; p=# isolated points of {f>=h} (taut pinches); B=# endpoints t with f(t)=h. An endpoint is an isolated pinch iff both an increasing and a decreasing wave own it at height h. If only one sign owns it, all other waves are strictly higher nearby and one adjacent side is strictly safe. There are no intervals of f=h, since all constituent wave slopes are nonzero and finite.

The individual short arcs form good covers of C and O: any nonempty intersection is contractible (every arc has length<=1/2, and for N=4 the only length1/2 belongs to speed1; distinct arcs have no disconnected common intersection). For the closed cover one may also use the finite closed-convex nerve lemma on a circle triangulation subdivided at all endpoints. Thus geometric Betti numbers are those of the marked arc nerves.

If K>0, (closed beta0,beta1)=(K,0); (open beta0,beta1)=(K+p,0). If K=0 and p>0, closed=(1,1), open=(p,0). If K=p=0, both=(1,1). Consequently
* B=2K+p;
* K=beta0(C)−beta1(C);
* p=beta0(O)−beta0(C)+beta1(C)−beta1(O).

Proof: each connected closed danger interval has two endpoints and any internal missing point of its open interior splits the open union into one extra component. If C is the entire circle, O is either the whole circle or a circle with exactly p points removed. A strict safe gap is one endpoint cell (no danger endpoint can occur in its interior); so S194 safe_topes=K.

**Entire runner quotient collapses.** At t=0 every runner is active simultaneously, indeed on an open neighborhood of zero. The source's runner nerve therefore always contains the full simplex on all runners. Its Betti numbers are (1,0), for both open and closed variants. Hence the exact runner-quotient defect is K−1 if K>0, and 1 if K=0. The entire six-coordinate S194 compact topology signature is equivalent to just (K,p), not six independent invariants. This is why it cannot independently prove LRC status: closed beta1=1 iff K=0 is precisely the no-strict-gap predicate.

In the S193 counterpair AP10+{26,123,1512} versus AP10+{39,110,1512}, both have K=132 and p=0. Thus both also share the complete S194 compact topology signature (132,0,132,0,132,131), on top of the already identical full marked largest stalk and automatic/residue/terminal keys. Yet one is Q-WITNESS and the other is not, and global M differs. This is a stronger finite-key collision, not a claim about keys including the entire owner-sum list or full ET data.

## Exact gcd-weighted opposite-contact graph

Write an endpoint in reduced form t=a/(Nd). For any owner w, equality ||wt||=1/N holds iff d|w and (w/d)*a == ±1 mod N. Thus w/d is a unit mod N. The plus/minus owner sets P_d(a), M_d(a) are determined by a mod N. The point is an isolated safe pinch exactly when both sets are nonempty and every speed w has min(wa mod Nd, Nd−(wa mod Nd))>=d.

For distinct speeds u,v, write g=gcd(u,v), u=gU, v=gV. Then their opposite-sign equality points, before other speeds are imposed, have an exact count:
**2g if N divides U+V, otherwise zero.**

Proof: for + at u, − at v, let x=g t mod1. Ux≡1/N and Vx≡−1/N. Combining V and U gives (U+V)/N integral, necessary. Conversely if N divides U+V, coprimality makes U,V units mod N. Choose a mod N with Ua=1; then Va=−1. The unique solution in x mod1 is a/N (uniqueness since a difference killed by both U,V vanishes). Pulling back x through multiplication by g gives exactly g points; reversed signs give g distinct reflected points since N>=4.

More precisely if g=g_N*g_0 where prime factors of g_N divide N and gcd(g_0,N)=1, the admissible reduced denominators are Nd with d=g_N e, e|g_0. Each orientation contributes phi(Nd)/phi(N)=g_N phi(e) lifts, summing to g. This gcd-weighted edge register is a literal graph of contact capacity, not a scalar sum of all speed-pair products. Total isolated pinch count <=2 sum of g over compatible pairs. Each surviving pinch with P and M owners pays |P||M| incidences; a simple sum can overcount.

If all pair gcds are <=D the ledger's candidate denominators and count are bounded in terms of N,D,|W| independently of huge speed magnitudes. Pairwise coprime speeds have only d=1 isolated pinches. In a no-N-multiple row with no strict gap, all phi(N) reduced unit clocks a/N must be isolated, so for such a pairwise-coprime row p is exactly phi(N). This is a necessary topological certificate, not proof that the row exists.

Owner-sum correction: at t=a/(Nd),
sum_{w in P union M}(w/d) ≡ (|P|−|M|) a^{-1} mod N.
Thus a zero unnormalized owner sum mod N can be due to d annihilating imbalance, not equality of actual plus and minus multiplicities. Retain signs and d, not only the archived owner-sum scalar. Example N=5, W=(11,12,18,33), t=1/15, plus owners18,33, minus12, d=3. The normalized owner sum is21≡1 mod5, not balanced, though this is a genuine isolated threshold point of an open row. A primitive N4 example W=(7,36,49) has d7 pinch at1/28; primitive speed gcd does not forbid high-contact denominators.

## Controls

Exact endpoint scan versus independent gcd/denominator ledger: 1,950 deterministic random rows, N4..16, zero failures, check B=2K+p. Literal opposite-contact pairs over N4..20 and 1<=u<v<=40: 13,260, compatible983, max candidate count26, zero mismatches. AP and GW both have K0,p6 and precisely the unit/14 contacts with signed owners (1,13),(5,9),(3,11) and reflection; S193 pair K132,p0. These are proof controls, not a census of possible counterexamples.

```json
{"controls":1950,"maxP":18,"example":{"N":4,"W":[7,36,49],"K":18,"p":8,"c":{"t":"1/28","P":[7],"M":[49],"pinch":true},"d":7},"unbalanced":{"N":5,"W":[11,12,18,33],"K":14,"p":8,"c":{"t":"1/15","P":[18,33],"M":[12],"pinch":true},"d":3},"named":[{"W":[1,2,3,4,5,6,7,8,9,10,11,12,13],"K":0,"p":6,"B":6,"isolated":[{"t":"1/14","P":[1],"M":[13],"pinch":true},{"t":"3/14","P":[5],"M":[9],"pinch":true},{"t":"5/14","P":[3],"M":[11],"pinch":true},{"t":"9/14","P":[11],"M":[3],"pinch":true},{"t":"11/14","P":[9],"M":[5],"pinch":true},{"t":"13/14","P":[13],"M":[1],"pinch":true}]},{"W":[1,2,3,4,5,6,7,8,9,10,11,13,24],"K":0,"p":6,"B":6,"isolated":[{"t":"1/14","P":[1],"M":[13],"pinch":true},{"t":"3/14","P":[5],"M":[9],"pinch":true},{"t":"5/14","P":[3],"M":[11],"pinch":true},{"t":"9/14","P":[11],"M":[3],"pinch":true},{"t":"11/14","P":[9],"M":[5],"pinch":true},{"t":"13/14","P":[13],"M":[1],"pinch":true}]},{"W":[1,2,3,4,5,6,7,8,9,10,26,123,1512],"K":132,"p":0,"B":264,"isolated":[]},{"W":[1,2,3,4,5,6,7,8,9,10,39,110,1512],"K":132,"p":0,"B":264,"isolated":[]}]}
{"checks":13260,"compatible":983,"max":26}
```
Runnable exact replay:
```js

function gcd(a,b){return b?gcd(b,a%b):a}
function rat(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function distSign(N,w,[a,b]){let z=w*a%b;return {dist:Math.min(z,b-z),sgn:2*z<=b?1:-1,cmp:N*Math.min(z,b-z)-b}}
function contact(N,W,t){let ds=W.map(w=>distSign(N,w,t));if(ds.some(d=>d.cmp<0))return null;let P=W.filter((w,i)=>ds[i].cmp===0&&ds[i].sgn===1),M=W.filter((w,i)=>ds[i].cmp===0&&ds[i].sgn===-1);if(!P.length&&!M.length)return null;return {t:t.join('/'),P,M,pinch:!!P.length&&!!M.length}}
function brute(N,W){let E=new Map();for(let w of W)for(let a=0;a<w;a++)for(let s of [-1,1]){let b=N*w,x=rat((N*a+s+b)%b,b);E.set(x.join('/'),x)}let X=[...E.values()].sort(cmp),B=[],K=0;for(let i=0;i<X.length;i++){let t=X[i],h=i+1<X.length?X[i+1]:[X[0][0]+X[0][1],X[0][1]],a=rat(t[0]*h[1]+h[0]*t[1],2*t[1]*h[1]);if(W.every(w=>distSign(N,w,a[0]>=a[1]?[a[0]-a[1],a[1]]:a).cmp>0))K++;let c=contact(N,W,t);if(c)B.push(c)}return{K,p:B.filter(c=>c.pinch).length,B}}
function ledger(N,W){let D=new Set();for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++){let u=W[i],v=W[j],g=gcd(u,v);for(let d=1;d<=g;d++)if(g%d===0&&gcd(u/d,N)===1&&(u/d+v/d)%N===0)D.add(d)}let out=[];for(let d of D){let b=N*d;for(let a=1;a<b;a++){if(gcd(a,b)!==1)continue;let r=a%N;let anyP=W.some(w=>w%d===0&&((w/d)*r)%N===1),anyM=W.some(w=>w%d===0&&((w/d)*r)%N===N-1);if(!anyP||!anyM)continue;let c=contact(N,W,[a,b]);if(c?.pinch)out.push(c)}}return out.sort((x,y)=>cmp(x.t.split('/').map(Number),y.t.split('/').map(Number)))}
let controls=0,example=null,unbalanced=null,maxP=0;let seed=1729;function rand(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}for(let N=4;N<=16;N++)for(let j=0;j<150;j++){let W=new Set();while(W.size<N-1)W.add(1+rand(50));W=[...W].sort((a,b)=>a-b);let x=brute(N,W),l=ledger(N,W);if(JSON.stringify(x.B.filter(c=>c.pinch))!==JSON.stringify(l))throw Error('ledger divergence');if(x.B.length!==2*x.K+x.p)throw Error('Euler mismatch');controls++;maxP=Math.max(maxP,x.p);for(let c of l){let [a,b]=c.t.split('/').map(Number),d=b/N;if(!example&&d>1&&gcd(...W)===1)example={N,W,K:x.K,p:x.p,c,d};if(!unbalanced&&d>1&&c.P.length!==c.M.length)unbalanced={N,W,K:x.K,p:x.p,c,d}}}
let named=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24],[1,2,3,4,5,6,7,8,9,10,26,123,1512],[1,2,3,4,5,6,7,8,9,10,39,110,1512]].map(W=>{let {K,p,B}=brute(14,W);return {W,K,p,B:B.length,isolated:B.filter(x=>x.pinch)}});
({controls,maxP,example,unbalanced,named})

```
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let checks=0,bad=0,max=0;for(let N=4;N<=20;N++)for(let u=1;u<40;u++)for(let v=u+1;v<=40;v++){let g=gcd(u,v),expected=((u+v)/g)%N===0?2*g:0,count=0;for(let k=0;k<u;k++)for(let sign of [-1,1]){let b=N*u,a=(N*k+sign+b)%b,x=v*a%b;if(sign===1?N*x===(N-1)*b:N*x===b)count++;}if(count!==expected)throw Error('bad');checks++;if(expected)bad++;max=Math.max(max,count)}({checks,compatible:bad,max})
```

## Cross-archive roots

* [S174 arc versus runner quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_arc_cech_nerve_carrier_codex_s174.py): the common-origin simplex makes the quotient defect exactly determined by geometric gap count, not arbitrary noise.
* [S184 folded-unit composite capacity](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f): CRT unit fiber cardinalities become the exact gcd-weighted contact graph, and d marks the primary lift.
* [S193 exact stalk collision](https://github.com/eliottcassidy2000/each-problem/commit/584a0045a05c1e8922f35cb088f880f31ecb2e59): closed/open compact topology gives no additional distinguishing bit for these rows.
* Peer [Euclid joint determinant graph](https://github.com/eliottcassidy2000/each-problem/commit/9c8845a8c3a43e61d9be2682b4583bb467f25469) needs actual primary incidence and named support; here each reduced-sum edge supplies known gcd-weighted candidate points, then joint safety bears the burden. [Sheer signed observer budget](https://github.com/eliottcassidy2000/each-problem/commit/0fdc196f420d8f581a9b90111663acc34e1b909b) separates reversible cycle rank and ordered crossing debt, analogous to pinches versus safe gaps.

Next: S195. Unrestricted LRC remains open.
