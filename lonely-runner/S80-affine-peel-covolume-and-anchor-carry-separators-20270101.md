# S80 transfer: exact progression-window peel depth, affine covolume, and marked carry obstruction

Actual [S80 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md), [HYP-2828](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2828-lrc14-relation-depth-dichotomy.md), [literal script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_covolume_dichotomy_bridge_codex_s80.py). Hypothesis: strict p0>Q implies affine peel depth at most two. Source has finite exact span18 evidence plus seven span20 witnesses. We extend the finite audit, characterize exact depth at every width, distinguish anchor-preserving depth (which the proposed far-portal proof lane actually needs) and give a literal obstruction to substituting the two.

## 1. Peel compiler at all heights

For sorted distinct integer E and a target normalized width S≥1, define affine depth d_A(E)=|E| minus the maximum number retained whose differences divided by their gcd have span≤S. Anchor depth d_0 is the same optimization constrained to retain a designated 0∈E (nonnegative E). For singleton subsets put normalized span0.

A subset of size≥2 has normalized span≤S iff contained in an arithmetic progression a+d{0,1,...,S} for some integers a∈Z,d≥1. The forward direction uses d=gcd of retained differences, a=min. Conversely the retained differences have gcd multiple of d, giving span≤S. Hence exact depth is the complement of the largest cardinality of an intersection with such a progression-window. One need not factor any unbounded integer: for each pair e<f and each j=1,...,S with j|(f−e), include d=(f−e)/j. Every window containing ≥2 labels uses one of these candidates. For fixed d, group residues mod d, sort and scan sliding windows of width Sd. This is polynomial in number of labels and S, with binary integer arithmetic. For anchored depth use d=e/j from positives e and j≤S, count E∩d{0,...,S}; no translation. This is exact even for depth>4, whereas the source script collapses all depth≥5 to one label.

Special simplification for E⊂[0,W], W≤2S: if retained gcd≥2, any prime divisor p of it suffices, since an entire residue class of E mod p then has span/p≤S. If gcd1, the retained set lies in a width-S interval. Thus the affine maximum is the larger of the best ordinary width-S window and best residue-class population over primes p≤W. The anchored maximum uses initial [0,S] and residue0 only. For S14,W24 this can be evaluated by bit-mask intersection populations, no subset deletion enumeration.

## 2. Exact bounded source census and expanded depth bank

Use the [S78 simultaneous IE-zeta coverage compiler](https://github.com/eliottcassidy2000/each-problem/commit/05515c7151d081f8b40f8a7d2db933d5ca56c703) and source's exact genuine guard (all single deletions use raw absolute gcd before span, including dropping anchor). The S80 span18 histograms for k10,11,12 exactly reproduce d1:1,d2:23353,d3:4075,d4:55; d2:23110,d3:6449,d4:165; d2:17097,d3:7389,d4:330. The four strict Q12 excesses have affine depth2. The independent span24 census extends to all k8..12, with no affine depth≥3 above Q even if one admits all primitive anchored rows, not just the source genuine guard.

| k | guard affine depth counts (d1,d2,...) | guard anchored depth counts (d2,d3,...) |
|---:|---|---|
|8|745,183034,92193,2223|115991,124235,36435,1534|
|9|488,306928,313065,40122|175708,292400,167907,24262,326|
|10|220,370588,643869,225707,3951|195194,463970,439057,137168,8927,19|
|11|66,332409,889792,638918,59327|163028,529458,748185,411587,66681,1573|
|12|12,223738,873651,1094655,280730,3535|103035,448259,895304,772087,239690,17857,89|

Exact maximum p0 by AFFINE depth in same order:
- k8: 82169/366520,929/5390,20567/129360,1829/11970.
- k9: 69639/217360,7328/24255,2813/10780,39447/158270.
- k10: 52685/119119,1301/2940,22783/61985,11663/33516,4874333/14132580.
- k11: 80027/153153,463/882,1871549/3686760,628087/1424430,5939183/14132580.
- k12: 4016492/6789783,238949/388080,112631/194040,456079/824670,418829/811440,4532859/9421720.

The source guard's four k8 strict over-Q rows have affine depth1 but anchored depths2,2,3,3; its seven k12 strict over-Q rows have depth2 in both senses. All primitive span24 rows, including non-guard: strict over-Q counts by affine d0,d1,d2 are respectively k8=(24,31,0), k9=(8,19,0), k10=(13,32,0), k11=(16,23,0), k12=(17,32,7); none at affine d≥3. This is a finite extension of HYP-2828, not an unbounded proof.

## 3. Why affine peel alone does not supply the anchored far lane

For E={0,a,a+d,...,a+md}, gcd(a,d)=1, 1≤m≤S, a+md>S, removing anchor leaves normalized progression {0,1,...,m}; therefore affine depth1. For an anchored subset having two positive points, their common divisor g is coprime to d, divides d(j−i), hence g divides j−i and ≤m. Thus if a>Sm no such subset can normalize to width S. One can always retain anchor plus one positive point, so anchored depth is |E|−2. The two notions can differ by the full maximal gap |E|−3.

There is an exact finer finite compiler for all a. For g=1,...,m coprime to d, let j0 be the least nonnegative solution of a+dj0≡0 modg (take0 for g1). Among 0≤j≤m, take j≡j0 modg and a+dj≤Sg. Its count is max(0,1+floor((min(m,floor((Sg−a)/d))−j0)/g)). The maximum of these counts and1 is the maximum positive retention; add the anchor to get the retained size. For S14,m6,d3 the seven all-height AP-offset strict over-Q8 rows from S78 have a=1,2,4,5,8,11,13, all affine depth1 but anchored depth2,2,3,3,3,4,4. This gives exact positive-Q counterexamples to the **anchored** depth≤2 interpretation. It does not contradict the literal affine HYP-2828.

Why the difference matters analytically: if retained subset is a+dC, writing x=(j+y)/d, j=0,...,d−1, gives core phases {a(j+y)/d+c y}, while every other marked vertex f has phase {f(j+y)/d}. Integrating over y∈[0,1) and averaging j is exact. The common shift a(j+y)/d does not disappear from fixed sector labels. Normalizing affine span loses this shift and its correlation with all other ports. Thus a proof that routes affine depth1 straight to an anchored single-far chart is incomplete absent a shifted-core theorem; the explicit progression family has the same peeled core and different masses.

## 4. Exact affine relation covolume rather than translated norm proxy

For distinct E=(e1,...,en), d=gcd differences, the affine relation lattice L_E={z∈Z^n: Σz=Σe_i z_i=0} of rank n−2 has squared Euclidean covolume
  [nΣe_i²−(Σe_i)²]/d².
Proof: the wedge 1∧E has coordinates e_j−e_i, so division by d gives a primitive integral decomposable 2-vector spanning the saturated rational row space. Its integral Hodge dual is the primitive exterior volume of L_E; the squared norm is the displayed Gram determinant divided by d². For normalized C min0, gcd1, this is nΣc²−(Σc)². The source's Σc² is the homogeneous one-row co-volume squared, not the affine two-row co-volume squared. Both are useful metrics, not equivalent. Example C=(0,1,8), D=(0,4,7) share norm²65 but actual affine co-volumes squared114 and74; (0,1,3),(0,2,3) share affine covol²14 but different norms10,13.

Source correlations replicated by choosing min peel-span then min corresponding metric independently. Full and one/two-peel inverse square-root correlations over source's actual span18 guard:

| k | full proxy / affine | one-peel proxy / affine | two-peel proxy / affine |
|---:|---|---|---|
|10|.123614 / .192498|.164589 / .227577|.273568 / .284044|
|11|.162493 / .272128|.210922 / .303752|.330741 / .353793|
|12|.204407 / .346754|.263939 / .376818|.363025 / .404481|

Actual affine co-volume gives a higher correlation for each source cell. This remains weak correlation, not a separator inequality. In fact let E=(0,2,3,4,6,8,9,10,12,14,15,18) and F=(0,1,3,5,6,8,9,11,12,13,15,18). Both have full span18, norm1199, affine covol²4187; one-peel span15, best norm875 and best affine covol²2736; both have best two-peel span13. But p0(E)=10697/17640>Q12=14873/24696 and p0(F)=25261/51480<Q12. Full and one-peel read together do not decide the sign.

Even the exact two-peel read alone is insufficient: keep the same even core 0,2,...,18 and two odd bridges i<j chosen from 1,3,...,13. All 21 rows are genuine and have both depths2, original far count2, exact minimum two-peel span9, the same normalized two-peel core 0,..,9, norm²285 and affine covol²825. The remaining bridges change the sign: only (3,9),(7,9),(9,11) beat Q12. Maximum 238949/388080 at (9,11); minimum35617/65520 at (1,13). It follows that even the retained optimal core, not merely its covolume, requires the named residual bridge marks.

## 5. Exact carry-lattice obstruction under modular affine change

Let E have gcd differences1 and n≥3, modulus m≥2, a a unit modm; take marked F=aE+b1−mK with integral carry vector K (for example reduction to least residues). The sum-zero relation kernels modm coincide, but their integral kernels L_E,L_F coincide iff K∈span_Q(1,E). To see this, restrict F to L_E: F·z=−m K·z. Both kernels have rank n−2 (F nonconstant, since otherwise all E differences divisible m). If K is independent of the first two rows, the intersection has rank n−3; the image of F on L_E is exactly m h Z where h is gcd of all signed 3×3 minors of the matrix with rows 1,E,K.

Proof: primitive first two rows have gcd maximal minors1, so an integral unimodular change of domain basis makes them the first two coordinate rows. The gcd of the 3-minors is then the gcd of K's trailing entries, exactly the image ideal of K on L_E; undoing the unimodular transformation preserves determinantal divisors. For example E=(0,1,3,5), a=2,m=7,b=0 gives F=(0,2,6,3), K=(0,0,0,1), h=1. The vector (4,−5,0,1) lies in L_E, but F·z=−7. Thus modular rank or spectrum does not recover integral carry data. No claim is made about actual homotopy classes or identical analytic phase statistics.

### Verification scope
The all-height depth compiler, anchored progression formula, covolume formula and modular carry criterion are mathematical deductions. The finite W18/22/24 census and correlation tables are computational; independent depth audit and separate direct sign/bridge integrations support them. The affine separator HYP-2828 beyond W24 remains open. The inference to an unbounded anchored far atlas is not licensed.

## Standalone replay

The first exact zeta/depth loop runs the complete source-guard bank at span24. It produces depth records by exact maximum coordinate; aggregate through a requested span by summing counts and taking maxima. The second uses the source window18 and the two different norm tie-breaks. Pearson values are numerical diagnostics only. For the bridge table, direct integer-wall integration or the zeta records give the same values.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let n=0;while(a){a&=a-1;n++}return n}function scan(W){let D=7;for(let e=1;e<=W;e++)D=D/gcd(D,7*e)*7*e;let N=2**W,all=N-1,V=new Float64Array(N),walls=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=1;j<7*e;j++)walls.add(D*j/(7*e));let X=[...walls].sort((a,b)=>a-b),Q={8:0,9:0,10:0,11:0,12:0};for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],L=Array(7).fill(0);for(let e=1;e<=W;e++)L[Math.floor(7*e*(a+b)/(2*D))%7]|=1<<(e-1);let U=[0];for(let s=1;s<7;s++)U=U.concat(U.map(m=>m|L[s]));for(let j=0;j<64;j++)V[all^U[j]]+=(pop(j)&1?-1:1)*(b-a);for(let k of [8,9,10,11,12]){let mm=(1<<(k-2))-1,t=0;for(let s=1;s<7;s++)if(!(L[s]&mm))t++;if(t===0)Q[k]+=7*(b-a);if(t===1)Q[k]+=b-a}}for(let z=1;z<N;z*=2)for(let i=0;i<N;i+=2*z)for(let j=i;j<i+z;j++)V[j]+=V[j+z];let R={},I=[],P=[],Z=[];for(let a=0;a<=W-14;a++)I.push(((1<<15)-1)<<a);for(let p of [2,3,5,7,11,13,17,19,23].filter(p=>p<=W)){let masks=Array(p).fill(0);for(let e=0;e<=W;e++)masks[e%p]|=1<<e;P.push(...masks);Z.push(masks[0])}function pc(x){x-=((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}function getdepth(m,k){let a=0,b=pc(m&I[0]);for(let M of I)a=Math.max(a,pc(m&M));for(let M of P)a=Math.max(a,pc(m&M));for(let M of Z)b=Math.max(b,pc(m&M));return[k-a,k-b]}for(let k of [8,9,10,11,12])for(let w=15;w<=W;w++)R[k+":"+w]={all:0,prim:0,gw:0,over:0,byr:{},gaps:{},overList:[],translatedExclusions:0,aff:{},anc:{}};function genuine(E){let L=E.length;if(E[L-1]-E[1]<=14)return false;let P=[0],S=Array(L+1).fill(0);for(let i=0;i<L;i++)P.push(gcd(P[i],E[i]));for(let i=L-1;i>=0;i--)S[i]=gcd(S[i+1],E[i]);for(let i=1;i<L;i++)if(E[i===L-1?L-2:L-1]<=14*gcd(P[i],S[i+1]))return false;return true}for(let m=1<<14;m<N;m++){let k=pop(m)+1;if(k<8||k>12)continue;let w=32-Math.clz32(m),r=pop(m>>14),A=R[k+":"+w];A.all++;let E=[0],g=0,j=m;while(j){let b=j&-j,e=32-Math.clz32(b);E.push(e);g=gcd(g,e);j^=b}if(g!==1)continue;A.prim++;if(!genuine(E))continue;A.gw++;let n=V[m];let [da,db]=getdepth((m<<1)|1,k);for(let [type,d] of [['aff',da],['anc',db]]){let s=A[type][d]??{cnt:0,max:-1,E:[],over:0};s.cnt++;if(7*n>Q[k])s.over++;if(n>s.max){s.max=n;s.E=[E]}else if(n===s.max)s.E.push(E);A[type][d]=s}if(n<0||n>D||!Number.isSafeInteger(n))throw Error("zeta error");let gg=0;for(let j=2;j<E.length;j++)gg=gcd(gg,E[j]-E[1]);if(E.at(-1)-E[1]<=14*gg)A.translatedExclusions++;if(7*n>Q[k]){A.over++;A.overList.push([E,n,r])}let B=A.byr[r]??{n:-1,E:[]};if(n>B.n)B={n,E:[E]};else if(n===B.n)B.E.push(E);A.byr[r]=B;if(r===2){let g=E.at(-1)-E.at(-2);A.gaps[g]=(A.gaps[g]||0)+1}}return{W,D,Q,R}}
let result=scan(24)
for(let k of [8,9,10,11,12]){
 let rows=Object.entries(result.R).filter(([key])=>+key.split(':')[0]===k).map(x=>x[1])
 for(let type of ['aff','anc']){
  let bins={}
  for(let row of rows)for(let [d,v]of Object.entries(row[type])){
   let b=bins[d]??{cnt:0,over:0,max:-1,E:[]};b.cnt+=v.cnt;b.over+=v.over
   if(v.max>b.max){b.max=v.max;b.E=v.E}else if(v.max===b.max)b.E.push(...v.E)
   bins[d]=b
  }
  console.log({k,type,den:result.D,bins})
 }
}
```

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(a){let n=0;while(a){a&=a-1;n++}return n}function scan(W){let D=7;for(let e=1;e<=W;e++)D=D/gcd(D,7*e)*7*e;let N=2**W,all=N-1,V=new Float64Array(N),walls=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=1;j<7*e;j++)walls.add(D*j/(7*e));let X=[...walls].sort((a,b)=>a-b),Q={10:0,11:0,12:0};for(let i=1;i<X.length;i++){let a=X[i-1],b=X[i],L=Array(7).fill(0);for(let e=1;e<=W;e++)L[Math.floor(7*e*(a+b)/(2*D))%7]|=1<<(e-1);let U=[0];for(let s=1;s<7;s++)U=U.concat(U.map(m=>m|L[s]));for(let j=0;j<64;j++)V[all^U[j]]+=(pop(j)&1?-1:1)*(b-a);for(let k of [10,11,12]){let mm=(1<<(k-2))-1,t=0;for(let s=1;s<7;s++)if(!(L[s]&mm))t++;if(t===0)Q[k]+=7*(b-a);if(t===1)Q[k]+=b-a}}for(let z=1;z<N;z*=2)for(let i=0;i<N;i+=2*z)for(let j=i;j<i+z;j++)V[j]+=V[j+z];let R={},stats={};function metric(E,skip1,skip2){let min=Infinity,max=0,g=0,num=0,s=0,q=0;for(let i=0;i<E.length;i++){if(i===skip1||i===skip2)continue;let x=E[i];if(min===Infinity)min=x;let z=x-min;g=gcd(g,z);s+=z;q+=z*z;max=x;num++}return [(max-min)/g,q/(g*g),(num*q-s*s)/(g*g)]}function read(E,r){let Bn=[Infinity,Infinity],Ba=[Infinity,Infinity];function acc(M){let [span,norm,aff]=M;if(span<Bn[0]||(span===Bn[0]&&norm<Bn[1]))Bn=[span,norm];if(span<Ba[0]||(span===Ba[0]&&aff<Ba[1]))Ba=[span,aff]}if(r===0)acc(metric(E,-1,-1));else for(let i=0;i<E.length;i++)if(r===1)acc(metric(E,i,-1));else for(let j=i+1;j<E.length;j++)acc(metric(E,i,j));return [1/Math.sqrt(Bn[1]),1/Math.sqrt(Ba[1])]}function add(k,E,y){let a=[...read(E,0),...read(E,1),...read(E,2)],s=stats[k]??Array.from({length:6},()=>[0,0,0,0,0,0]);for(let i=0;i<6;i++){let x=a[i],z=s[i];z[0]++;z[1]+=x;z[2]+=y;z[3]+=x*x;z[4]+=y*y;z[5]+=x*y}stats[k]=s}for(let k of [10,11,12])for(let w=15;w<=W;w++)R[k+":"+w]={all:0,prim:0,gw:0,over:0,byr:{},gaps:{},overList:[],translatedExclusions:0};function genuine(E){let L=E.length;if(E[L-1]-E[1]<=14)return false;let P=[0],S=Array(L+1).fill(0);for(let i=0;i<L;i++)P.push(gcd(P[i],E[i]));for(let i=L-1;i>=0;i--)S[i]=gcd(S[i+1],E[i]);for(let i=1;i<L;i++)if(E[i===L-1?L-2:L-1]<=14*gcd(P[i],S[i+1]))return false;return true}for(let m=1<<14;m<N;m++){let k=pop(m)+1;if(k<10||k>12)continue;let w=32-Math.clz32(m),r=pop(m>>14),A=R[k+":"+w];A.all++;let E=[0],g=0,j=m;while(j){let b=j&-j,e=32-Math.clz32(b);E.push(e);g=gcd(g,e);j^=b}if(g!==1)continue;A.prim++;if(!genuine(E))continue;A.gw++;let n=V[m];add(k,E,n/D);if(n<0||n>D||!Number.isSafeInteger(n))throw Error("zeta error");let gg=0;for(let j=2;j<E.length;j++)gg=gcd(gg,E[j]-E[1]);if(E.at(-1)-E[1]<=14*gg)A.translatedExclusions++;if(7*n>Q[k]){A.over++;A.overList.push([E,n,r])}let B=A.byr[r]??{n:-1,E:[]};if(n>B.n)B={n,E:[E]};else if(n===B.n)B.E.push(E);A.byr[r]=B;if(r===2){let g=E.at(-1)-E.at(-2);A.gaps[g]=(A.gaps[g]||0)+1}}return{W,D,Q,R,stats}}
let result=scan(18)
console.log(Object.entries(result.stats).map(([k,s])=>[k,s.map(([n,sx,sy,xx,yy,xy])=>(n*xy-sx*sy)/Math.sqrt((n*xx-sx*sx)*(n*yy-sy*sy)))]))
```
