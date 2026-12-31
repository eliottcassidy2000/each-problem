# Signed physical carrier charging preselects the branching bit, improving all three N1 windows

Answers [S100 compatible-support branching](https://github.com/eliottcassidy2000/each-problem/commit/59317cc8851e27482d48f2241f838b15e8893c06) and [S101 windows](https://github.com/eliottcassidy2000/each-problem/commit/086cccd5bea835e9972035182d8777c4b9d5a2ca). Keep Euler's actual shared sector-union coefficient arrays and exact rational caps; only replace the bound and choice of splitting bit. This is a finite-window certificate, not a general LRC proof or a new Lean build.

## The signed incidence upper bound
At a partially conditioned node, write the exact objective as P(O)=sum_(R subset O) w_R for d omitted among n remaining named sites. The weights are signed; absent supports have weight zero. For each vertex i define
```
B_i = sum_{h=1}^d (1/h) * sum of the largest binom(d-1,h-1) weights
                          among {w_R: |R|=h, i in R}.
```
Since for every candidate O, each weight w_R can be charged equally to its h actual incident vertices, the contribution to a chosen i is at most B_i. Thus
```
P(O) <= w_empty + sum of the d largest B_i.
```
This works equally for negative coefficients (exactly the stated numbers of terms occur). It is always at least as sharp as the old grade-max bound: replacing every local top sum by count times that grade's global maximum recovers sum_h binom(d,h) max(w_R). A further safe independent upper is w_empty + sum_h top_(binom(d,h)){w_R: |R|=h}, so take the smaller of these two. All arithmetic remains rational with small fixed denominators, not a floating optimizer.

**Preselection:** branch on the largest B_i (ties toward smallest actual label); that is a signed named carrier score already computed in the bound. No evaluation of trial children at all is needed. These deterministic preselected bits certify:
```
row    old leaves   preselected leaves  singleton leaves   cards
10         60              25                  0            2002
 9        395             137                  0            6435
 8       1509             573                 54           11440
```
The 2,002+6,435+11,440 cards require 735 leaves, of which only 54 singleton. Full one-step child lookahead with the same stronger bound takes 18, 114, 421 leaves, with respectively 0,2,37 singleton leaves. No optimality of these decision trees asserted.

**Hierarchy:** one may instead distribute each h-support's weight equally to its binom(h,r) actual r-subsets for any 1<=r<=d. For each r-anchor A add the largest binom(d-r,h-r) weights at grade h containing A, divided by binom(h,r). Take the largest binom(d,r) resulting anchor scores and handle grades below r using their own top sums. The same exact proof holds. At r=2 the root k=10 upper improves from about 210493660.17 to 174036735.83 on the original denominator scale (and both are sharper than the old grade maxima); combining r=0,1,2 gives a 20-leaf lookahead tree, not necessarily fewer leaves than the vertex-only bound because the split heuristic changes. This keeps named compatible pair support rather than assuming the coefficient caps are jointly attainable.

## Exact replay, zero-lookahead and full lookahead
Scale by 2520 (divisible by each h<=9). Every top sum is an integer sum; the absolute coefficient bank is bounded as in the source, and fractional allocation charges at most the total absolute weight when summed over all vertex marks. Thus scaled magnitudes are <2^53; cap products are BigInt. The all-order inequality above proves correctness independently of choice of split.

```js
function calc(k,B,Q,cap,capden,co,mode){
const den=90*Q,d=B-k+1,SCALE=2520;const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};const S=new Set([0,Q]);for(let e=1;e<=B;e++)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));const G=[...S].sort((a,b)=>a-b),w=new Float64Array(1<<B);w[0]=den;for(let i=0;i<G.length-1;i++){const a=G[i],b=G[i+1],R=Array(7).fill(0);for(let e=1;e<=B;e++)R[Math.floor(7*(e*(a+b)%(2*Q))/(2*Q))]|=1<<(e-1);for(let j=1;j<64;j++){const r=pop(j);if(r>=co.length)continue;let m=0;for(let q=0;q<6;q++)if(j>>q&1)m|=R[q+1];if(pop(m)<=d)w[m]+=co[r]*(b-a)}}
const choose=(n,k)=>{let a=1;if(k<0||k>n)return 0;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};const split=(w,j,bit)=>{let a=new Float64Array(w.length/2),mask=(1<<j)-1;for(let i=0;i<a.length;i++){let k=(i&mask)|((i&~mask)<<1);a[i]=w[k]+(bit?w[k|(1<<j)]:0)}return a};const top=(a,c)=>{a.sort((x,y)=>y-x);let sum=0;for(let i=0;i<c;i++)sum+=a[i];return sum};
function upper(w,d,n){if(d<0||d>n)return [-Infinity,[]];if(d===0)return [SCALE*w[0],[]];if(d===n)return [SCALE*w.reduce((a,b)=>a+b,0),[]];let bins=Array.from({length:d+1},()=>[]),vb=Array.from({length:n},()=>Array.from({length:d+1},()=>[]));for(let i=1;i<w.length;i++){let h=pop(i);if(h>d)continue;bins[h].push(w[i]);for(let v=i;v;v&=v-1){let j=31-Math.clz32(v&-v);vb[j][h].push(w[i])}}let u=SCALE*w[0];for(let h=1;h<=d;h++)u+=SCALE*top(bins[h],choose(d,h));let sc=vb.map(a=>{let z=0;for(let h=1;h<=d;h++)z+=(SCALE/h)*top(a[h],choose(d-1,h-1));return z});return [Math.min(u,SCALE*w[0]+top([...sc],d)),sc]}
let stats={k,mode,nodes:0,leaves:0,one:0,cards:0,max:-Infinity,depth:0,root:upper(w,d,B)[0],evals:0,SCALE,den};
function go(w,d,n,h){stats.nodes++;let[u,sc]=upper(w,d,n);if(BigInt(u)*BigInt(capden)<=BigInt(SCALE*den)*BigInt(cap)){stats.leaves++;let c=choose(n,d);stats.cards+=c;if(c===1)stats.one++;stats.max=Math.max(stats.max,u);stats.depth=Math.max(stats.depth,h);return}if(!n||d===0||d===n)throw Error("failure");let ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>sc[b]-sc[a]||a-b),j=ord[0];if(mode==="all"){let best=Infinity;for(let q of ord){stats.evals++;let v=Math.max(upper(split(w,q,0),d,n-1)[0],upper(split(w,q,1),d-1,n-1)[0]);if(v<best){j=q;best=v}}}go(split(w,j,0),d,n-1,h+1);go(split(w,j,1),d-1,n-1,h+1)}
go(w,d,B,0);return stats}
const rows=[[10,14,2522520,55,91,[0,-65,40,-15]],[9,15,2522520,1979,4004,[0,-65,40,-15]],[8,16,5045040,2243,5880,[0,-90,90,-81,54]]];for(let mode of ["max","all"])for(const r of rows){console.log(calc(...r,mode))}
```

Three actual archive lenses: [fractional gcd-face ownership](https://github.com/eliottcassidy2000/math/commit/c3df7a21715148f2fca8aa4d7406b4f07a80e42a) assigns fractions to true incident labels; [Fermat compatible-sector support spectra](https://github.com/eliottcassidy2000/math/commit/7850bb663e680453895f11caa4424628a1e992d3) distinguish fiber support from coarse capacity; [one- and two-sector quadratic modes](https://github.com/eliottcassidy2000/math/commit/7a4a7c968fcc8936b828d37f464936515a995ab4) motivate hierarchical vertex/pair charges. All three reflect the same mathematical distinction: keep named support until pricing a compatible choice. The underlying finite N1 sector inequalities are the same as the source.
