# S137 — exact angular-tournament alias horizon for π and cube-root31; actual 28-point unital pair-frame

Source [codex S137](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_pi_unital_flower_alias_codex_s137.py). It distinguished rational 22/7 from cubic approximation, literal radians from fraction of a turn, and Hermitian block-design unital from residue units. We promote both diagnostics to exact marked structural results.

## Angular tournament alias

For real step α in turns, define T_n(α) on labels 0,...,n−1 by i→j for i<j iff floor(2(j−i)α) is even, with one-sided right tie convention when rational. For irrational step this is precisely the open semicircle orientation on the circle. The entire named tournament is determined by the walls k/(2d), 1≤d<n; for two irrational steps the first named discrepancy is one plus the least d for which a wall lies between them. A reduced fraction with denominator q can be a wall first at d=q/gcd(q,2). This is a geometric Farey chamber, not an LRC witness denominator.

For α=1/π and β=1/∛31, the EXACT first named difference is **d=311**, wall99/311; floor values197 and198. Thus T_n are identical on the original labels through n=311. For n=312..322, they are *still isomorphic*: swap the disjoint near-twin pairs (i,i+311) for 0≤i<n−311. Exact check of all pairs proves this. At n323 their outdegree multiplicities are
|degree|159|160|161|162|163|
|--:|--:|--:|--:|--:|--:|
|π|30|88|87|88|30|
|cube-root31|31|87|87|87|31|
and directed triangle counts 1,403,873 versus 1,403,870. Hence n323 is the first **unlabelled and converse-quotiented** discrepancy. No earlier one, since all earlier labelled or unlabelled isomorphisms have been exhibited. A better numerical approximation can remain structurally invisible for hundreds of rows, then lose exactly three triangles.

For 7/22 versus 1/π (right tie convention) first named discrepancy is d355 at wall113/355. With the literal 1/π-radian normalization the turn steps are 49/968 (22/7 substituted) and 1/(2π²) actual; first named discrepancy d79 at wall4/79. Those are marked, not claimed first unlabelled discrepancies. Proof replay below uses exact rational Machin arctangent bounds and cubic comparisons, no float flooring.

### 22-family flower exact gap geometry

For either full-turn α=1/π or β=1/∛31, write step=7/22+ε, ε>0. All q22 points keep their rational circular order because 21ε<1/22. Inverse of 7 mod22 is19≡−3; consecutive circular indices differ by +19 (three times) or −3 (nineteen times). Exact gap distribution: three gaps 1/22+19ε, nineteen gaps 1/22−3ε. The visible 22-family is a rational-order chamber, not literal period22. For the literal radian step the relevant near-20-point family is 19 gaps α_L=1/(2π²) and a remaining gap1−19α_L; do not interchange these normalizations.

No finite angular comparison can prove infinitely many decimal digits of π lie outside {6,7}: irrational π and its two step maps are inside open finite wall chambers. Fix any finite labelled tournament bank, choose a decimal cylinder around π lying within that open neighborhood, then append any nonperiodic 6/7 tail after its prefix. Infinitely many such numbers are transcendental as the set is uncountable. This is an exact obstruction to the sufficiency of finite angular proxy data, not a negative result about π itself. A π-specific growing-horizon constraint remains essential.

## An actual Hermitian unital pair-frame, with exact 21/21/21 star law

The original q=3 unital suggestion gives 28 points=edges of K8, 63 blocks of size4, each point in9 blocks and each pair in exactly one block. We construct the unital from PG(2,9) over F3[i], i²=−1: projective point satisfies x⁴+y⁴+z⁴=0; a block is four unital points on a projective line. The explicit GF9 replay verifies the complete design.

NEW: a bijection of these 28 named points to the 28 edges of K8 can make each block's four-edge subgraph have **maximum vertex degree TWO**, and two is sharp (an adjacent edge pair belongs to some block by λ=1). In lexicographic projective order with encoded field value a+3b, and lex K8 edge labels, one certified permutation is:
```
[9,27,14,7,4,2,18,25,1,17,12,11,19,3,0,8,10,23,13,24,15,26,20,22,21,16,5,6]
```
Consequently each K8 vertex's seven-edge star forms a 7-point cap in the unital (no three in a block). Each of its C(7,2)=21 pairs appears on a distinct two-hit block. Its total incidence is7·9=63, so exactly21 further one-hit blocks and21 zero-hit blocks. This proves a genuine 21/21/21 local trisection simultaneously at all eight named stars. The actual block adjacency-pair histogram from this witness is 1:3, 2:20, 3:35, 4:5; sum168=8*C(7,2). There are five four-cycle blocks and four triangle-plus-edge blocks in this particular labeling; no claim every block is a forest, nor that a 63-block design physically covers the C27 runner shell. The vertex-pair coupling now exists as exact finite geometry, not just the equality of cardinalities.

## Historical bridges
- [S197 Why π / angular integral / Wallis](https://github.com/eliottcassidy2000/math/commit/52e362ad58bf8ac12e01db95c39119cbd9797dfd): the angular map now has its literal discrete chamber horizon.
- [Marked square-peg angular stability and hidden tournament colors](https://github.com/eliottcassidy2000/math/commit/77e85a3bd62cbe1c00122dd36747ad524cb7d032): changing a geometric parameter can preserve discrete marks until a specific wall.
- [THM4839 triangle-group unit Cayley/Klein-four geometry](https://github.com/eliottcassidy2000/math/commit/e458b68aa2da9debe808201e2a51c219f5247808): the q3 Hermitian unital is a separate block design with a verified named edge frame, not the same as an algebraic unit.
- Peer [S5911 outer-six pentad observer](https://github.com/eliottcassidy2000/each-problem/commit/8b85594dc808de944ce3b73b0ed0d06c1188e4e8): a hidden abstract group count becomes usable only when actual matching/edge labels are attached. [S5910 angular cycle law](https://github.com/eliottcassidy2000/each-problem/commit/4fe42ba2686cd42ba302316499d88e76f5782a30) concerns the same angular class but a different extremal invariant.

## Exact replay
Rotation (JS):
```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function F(n,d=1n){let g=gcd(n,d);if(d<0n)g=-g;return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]), inv=a=>F(a[1],a[0]), lt=(a,b)=>a[0]*b[1]<b[0]*a[1], eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
function atanBound(m){let a=F(0n);for(let j=0;j<14;j++)a=add(a,F(j%2?-1n:1n,BigInt(2*j+1)*m**BigInt(2*j+1)));return[a,add(a,F(1n,29n*m**29n))]}
let [a,b]=atanBound(5n),[c,d]=atanBound(239n);
let plo=sub(mul(F(16n),a),mul(F(4n),d)),phi=sub(mul(F(16n),b),mul(F(4n),c));
let al=[inv(phi),inv(plo)],D=10n**16n,be=[F(3183313678457731n,D),F(3183313678457735n,D)];
if(!lt(mul(F(31n),mul(be[0],mul(be[0],be[0]))),F(1n))||!lt(F(1n),mul(F(31n),mul(be[1],mul(be[1],be[1])))))throw Error("cube");
let li=[inv(mul(F(2n),mul(phi,phi))),inv(mul(F(2n),mul(plo,plo)))],rat=[F(7n,22n),F(7n,22n)],lit=[F(49n,968n),F(49n,968n)];
const floor=(r)=>r[0]/r[1];
function qfloor(I,d){let l=floor(mul(I[0],F(BigInt(2*d)))),u=floor(mul(I[1],F(BigInt(2*d))));if(l!==u)throw Error("bound too loose");return Number(l)}
function first(X,Y,limit){for(let d=1;d<=limit;d++)if(qfloor(X,d)!==qfloor(Y,d))return [d,qfloor(X,d),qfloor(Y,d)];throw Error("none")}
const checks=[first(al,be,311),first(rat,al,355),first(lit,li,79)];
if(JSON.stringify(checks)!=="[[311,197,198],[355,225,226],[79,7,8]]")throw Error("first");
let pa=Array.from({length:323},(_,i)=>qfloor(al,i)&1),pb=Array.from({length:323},(_,i)=>qfloor(be,i)&1);
function e(i,j,T){return i<j?T[j-i]===0:T[i-j]===1}
for(let n=312;n<=322;n++){let pi=Array.from({length:n},(_,i)=>i);for(let i=0;i+311<n;i++)[pi[i],pi[i+311]]=[pi[i+311],pi[i]];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(e(i,j,pa)!==e(pi[i],pi[j],pb))throw Error("iso")}
function score(T,n){let ds=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(e(i,j,T))ds[i]++;else ds[j]++}let h={};for(const x of ds)h[x]=(h[x]??0)+1;let tri=n*(n-1)*(n-2)/6-ds.reduce((s,x)=>s+x*(x-1)/2,0);return {h,tri}}
console.log(checks,score(pa,323),score(pb,323))

```
Unital frame (JS):
```javascript
const add=(a,b)=>((a%3+b%3)%3)+3*((Math.floor(a/3)+Math.floor(b/3))%3),mul=(a,b)=>((a%3*(b%3)+2*Math.floor(a/3)*Math.floor(b/3))%3)+3*((a%3*Math.floor(b/3)+Math.floor(a/3)*(b%3))%3),pow=(a,n)=>{let r=1;while(n--)r=mul(r,a);return r};
const P=[];for(let a=0;a<9;a++)for(let b=0;b<9;b++)P.push([1,a,b]);for(let b=0;b<9;b++)P.push([0,1,b]);P.push([0,0,1]);
const U=P.filter(x=>x.reduce((s,t)=>add(s,pow(t,4)),0)===0),blocks=[];
for(const l of P){let z=U.flatMap((v,i)=>v.reduce((s,t,j)=>add(s,mul(t,l[j])),0)===0?[i]:[]);if(z.length===4)blocks.push(z);else if(z.length!==1)throw Error("unital")}
const E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push([i,j]);
const A=[9,27,14,7,4,2,18,25,1,17,12,11,19,3,0,8,10,23,13,24,15,26,20,22,21,16,5,6];
if(U.length!==28||blocks.length!==63||new Set(A).size!==28)throw Error("size");
let pairs={},counts=Array.from({length:8},()=>[0,0,0]),hist={};
for(const b of blocks){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let k=[b[i],b[j]].join(",");pairs[k]=(pairs[k]||0)+1}
 let d=Array(8).fill(0);for(let x of b)for(let v of E[A[x]])d[v]++;
 if(Math.max(...d)>2)throw Error("degree");
 d.forEach((x,i)=>counts[i][x]++);let adj=d.reduce((z,x)=>z+x*(x-1)/2,0);hist[adj]=(hist[adj]||0)+1;
}
if(Object.keys(pairs).length!==378||Object.values(pairs).some(x=>x!==1)||counts.some(x=>x.join(",")!=="21,21,21"))throw Error("design");
console.log({hist,counts})

```
