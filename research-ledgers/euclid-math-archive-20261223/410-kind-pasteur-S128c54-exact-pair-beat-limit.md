# Transfer 410 — the exact near-equal pair beat constant, and multi-rail averaging

Source [frozen final-index4121 Kind-pasteur S128c54](https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142) and [beat-law experiment](https://github.com/eliottcassidy2000/math/commit/27137e8300f8bfc97824f696742de8e014d4b3c6). The source correctly distinguishes positional discrepancy from global measure collapse, but rounded values do not justify exact equality with the independent mean. Here is an exact asymptotic constant, an explicit uniform error and a counterexample to literal equality at finite speed.

Use tau=1/14, a=2tau=1/7, b(x)=1[||x||<tau]. Write S_{v,d}(t)=(1-b(vt))(1-b((v+d)t)), with mean p_{v,d}. Let q be the oscillation on [0,1] of the centered primitive integral_0^t(S-p). For positive integers v,d:

**Theorem.** As v→∞ with fixed d,
```
 p_{v,d} → (1-a)^2=36/49
 q(v,v+d) → a²(1-a)²/d = 36/(2401 d).
```
More quantitatively |p-(1-a)^2|<=3d/v and |q-36/(2401d)|<=(6d+3)/v. The same result holds with arbitrary fixed relative phases, since the beat tent just translates. This gives the limiting constant approximately 0.01499375/d rather than an empirical 0.016/d; not a universal all-block 1/d_min law.

**Proof.** Freeze y=dt on each fast-period cell [i/v,(i+1)/v]. The overlap average in x is the tent T(y)=max(0,a-||y||). During a full cell y moves positively by <=d/v. The symmetric difference between the frozen and moving bad arc can only affect two one-sided endpoint strips of width d/v in the fast phase (the bound is trivial if d/v is large). Thus integrating b(vt)b((v+d)t) over the cell differs from the frozen T value times 1/v by <=2d/v². Replacing that frozen value by the integral of T(dt) costs <=d/v², since T is 1-Lipschitz. On any interval sum the full cells and allow two partial cells of error <=2/v. On the full unit interval there are no partial cells. The tent has mean a²; individual bad arcs have mean a exactly. This proves the mean bound. For *any* interval, the centered primitive increments differ from the beat model 1−2a+T(dt) centered at (1−a)^2 by at most (6d+3)/v: the overlap error and its mean contribute <=6d/v+2/v, and the two individual centered arc primitives give <=a(1−a)(1/v+1/(v+d))<1/v. Taking maximum minus minimum is the same as maximizing signed interval increment (allow reversed order), hence the oscillation error bound.

The beat tent crosses its mean at ||y||=a−a². Integrating its positive triangular excess over one period gives (a−a²)^2. The negative region between the crossings has the same absolute integral, so the centered primitive oscillation is exactly (a−a²)^2. Rescale by d for T(dt). This proves the law. For v=200,d=201−200=1 the exact overlap is 718/35175, not 1/49, and the safe mean is 25843/35175, not exactly 36/49. At d=40, v=200 the overlap is 1/42 and safe measure 31/42. These are finite rational corrections; they do not alter the asymptotic no-collapse conclusion.

**Multi-rail extension.** For fixed offsets d_i>=0, at least one 0, and fixed shifts phi_i, define F(t)=measure of common safe x such that all x+d_i t+phi_i avoid the bad arc. The lifted fast cluster's primitive approaches the integral of F(t), uniformly, as v→∞. In fact |∫_I S−∫_I F|<=4 sum_i d_i/v+2/v, by freezing all slow offsets in each fast cell, paying <=2 sum d_i/v² in moving boundary strips and <=2 sum d_i/v² for the shift-Lipschitz change of F (union of individual boundary differences). Centering adds another <=4 sum d_i/v. This retains the actual finite beat arrangement, rather than treating all pairs as independent or collapsing close runners. This is useful if d_i are bounded while the base speeds diverge; not a claim for arbitrary growing offset sets.

Exact sample table:

|v|d|safe p|primitive osc q|
|---:|---:|---:|---:|
|200|1|25843/35175|6321769/395929800|
|400|1|23569/32080|497833/32160200|
|800|1|58849/80100|325871/21386700|
|1600|1|235249/320200|3874409/256320100|
|200|3|36/49|82989/13925800|
|400|3|829029/1128400|1091019/198951025|
|800|3|825943/1124200|132486133/25276512800|
|1600|3|36/49|281493/54982900|
|200|40|31/42|463/352800|
|400|40|81/110|277/338800|
|800|40|36/49|237/384160|
|1600|40|241/328|133/268960|

Replay (28 pairs, exact integer events):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function Q(a,b){let d=gcd(a<0n?-a:a,b);return [String(a/d),String(b/d)]}
function osc(v,w){let D=14*v*w/gcd(v,w),events=new Map([[0,0],[D,0]]);for(let n of [v,w]){let st=D/n,h=st/14;for(let i=0;i<n;i++){let x=i*st,a=(x-h+D)%D,b=(x+h)%D;events.set(a,(events.get(a)||0)+1);events.set(b,(events.get(b)||0)-1)}}let e=[...events].sort((a,b)=>a[0]-b[0]),count=2,last=0,good=0,pieces=[];for(let [x,z] of e){if(x>last){pieces.push([x-last,count===0]);if(count===0)good+=x-last}count+=z;last=x}let low=0n,high=0n,S=0n;for(let [len,ok] of pieces){S+=BigInt(len)*(BigInt(ok?D:0)-BigInt(good));if(S<low)low=S;if(S>high)high=S}if(S)throw Error("centering");return {v,w,good:Q(BigInt(good),BigInt(D)),q:Q(high-low,BigInt(D)*BigInt(D))}}
for(let d of [1,2,3,5,7,15,40])for(let v of [200,400,800,1600])console.log(osc(v,v+d))
```

This ties [S128c53 clustered reduction](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d) to the peer [actual signed endpoint overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305), [unit spectral inventories](https://github.com/eliottcassidy2000/each-problem/commit/bb7aa40873196c7610663d12afa3cdc1289292e5), and [seven-cluster gap certificate](https://github.com/eliottcassidy2000/each-problem/commit/f4d935462b7c3a3272e99a7a2fa4f5de5795fc91). Next: for a fixed three-offset block compute exact F and its primitive oscillation as a piecewise-linear circle-cover function, testing whether the pair-minimum-difference alone can control it. No unrestricted LRC or covering-min proof.
