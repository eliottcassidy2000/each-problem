# The erroneous graph Burnside count has a rooted true-twin correction

Transfer 841, raw ordinal 578, Opus S90dh, [source](https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0). The original partition code actually computes A000088 (ordinary undirected graphs), not A000568. Its own output fails every stated check at n=2,...,8, notwithstanding the commit subject. A permutation with an even vertex cycle reverses an antipodal edge after a half-orbit and cannot fix a tournament. Keeping *only* odd partitions gives A000568, as already established in the archive. The multiplicities in the source's spectral analogy are trivial-isotypic invariant dimensions on Walsh layers, not necessarily dimensions of individual irreducible representations.

Let G_n and T_n be the two ordinary unlabeled counts, and D_n=G_n-T_n. Let R_r(n) count ordinary graphs on n-r vertices with r **ordered distinct named roots**, n>=2r, and abbreviate R=R_1. The new correction is:

**For every n>=2, D_n>=R(n), with equality only n=2,3. More strongly D_n>=R_1(n)+R_3(n)/3 (when n>=6).** The difference D_n-R_1(n) starts at the *third* exponential Burnside defect, not the second.

## 1. Literal rooted contraction and exact mark transform

For a vertex permutation pi with cycle lengths lambda, let b(lambda)=sum floor(l/2)+sum_(i<j) gcd(l_i,l_j), e(lambda) the number of even cycles and m2(lambda) the number of 2-cycles. Its unsigned graph fixed count is 2^b. For T only e=0 survives. Thus n!D_n=sum_(pi:e>0)2^b.

The exact rooted transform is
```
 n! R_r(n) = sum_pi 2^b (m2)_r 2^{r(r+1)/2-r e},
```
where (m2)_r is falling factorial and zero if m2<r. To see this, put m=n-2r and take sigma on the m unmarked vertices. On n-r=m+r vertices with r named roots the number of edge orbits is b(sigma)+r*k(sigma)+binom(r,2), where k is the number of cycles. Burnside divides by m!. Instead insert r distinguished 2-cycles into sigma to form pi on n vertices. There are (n)_(2r)/2^r ways to name the inserted ordered pairs. The new pair-orbit count is b(sigma)+r²+r*k(sigma)+r*e(sigma): internal pairs contribute r, pairs of 2-cycles contribute 2 binom(r,2), and former cycles contribute r gcd(2,l). Since e(pi)=e(sigma)+r, correcting the power of two yields the formula. It is an exact weighted permutation transform, not a guess about asymptotic roots.

In particular, r=1 gives
```
 n! (D_n-R_1(n)) = sum_(pi:e>0) 2^b [1-m2/2^{e-1}].
```
The bracket is nonnegative because m2<=e<=2^{e-1}. At e=1 and 2 it vanishes exactly when all even cycles are transpositions. At e>=3 it is strictly positive. A single 4-cycle first gives a positive term at n=4. The stronger inequality subtracts R3/3 too: for e>=3, the largest possible coefficient m2*2^{1-e}+(m2)_3*2^{6-3e}/3 is obtained at m2=e. It equals 1 at e=3 and decreases thereafter (both terms decrease separately at e>=4, and e=4 gives 5/8). The e=1,2 cases are unchanged.

There is an actual graph interpretation of R_r: choose r ordered, disjoint true-twin edges (adjacent vertices with all other neighbors identical). Contract each pair to a single marked root. Relations between two such pairs are uniform, so expanding roots to true twins inverts this operation. In particular R_1 counts graph classes with a marked true-twin-pair orbit, not simply graphs having any twin.

## 2. New asymptotic cancellation and its coefficient

With M=binom(n,2), define normalized quantities by multiplying counts by n!/2^M. The new residual satisfies
```
 (n!/2^M)(D_n-R_1(n))
 = [1536 C(n,4)+15360 C(n,6)] 2^(-3n)
    + O(n^8 2^(-4n)).
```
Reason: permutation defect d=sum(l-1) is at least 3 in every positive summand, and at d=3 there are exactly two surviving types. One 4-cycle has class count 6 C(n,4), deficit D_edge=3n-8, bracket 1. Three 2-cycles have class count 15 C(n,6), deficit 3n-12, bracket 1/4. Type (3,2) cancels. This gives the two coefficients. The remainder after subtracting R3/3 has first term exactly 1536 C(n,4) 2^(-3n); its remainder is likewise O(n^8 2^(-4n)). The relative discrepancy D_n/R_1(n)-1 is asymptotic to (32/3)n^4 2^(-2n), since the first normalized rooted term is binom(n,2)2^(-(n-2)). 

For the bound: if the moved support s satisfies d=sum(l-1), then s<=2d and the pairs involving an unmoved vertex lose d(n-s) orbits. For d<=n/8, there are <=2n^{2d} permutations at defect d, and edge deficit >=dn-2d². Consecutive absolute majorants decrease by a factor O(n²2^(-n/2)), so the tail from d=4 is O(n^8 2^(-4n)). For d>n/8, at least s(2n-s-2)/2 unordered pairs move, and their orbits lose at least half that count. The quadratic deficit dominates the n! possible permutations. All bracket weights are between zero and one. This rigorous estimate is independent of the known odd-only expansion.

## 3. Why the second defect cancels physically

A graph edge set is orientation-even iff every vertex automorphism acts with positive sign on its oriented edge product (any fixed reference orientation). The tournament Walsh basis is signed-permuted on precisely the ordinary graph supports. Each unsigned orbit contributes a one-dimensional invariant iff this sign character is trivial on its stabilizer. Therefore D_n counts orientation-odd graph orbits (the archive's shadow, or dark layer). A true twin edge is always dark, since its transposition changes the sign of that one selected edge while all other selected edges swap consistently.

Let U_n count dark graph classes with no true twin edge and V_n count extra marked twin orbits in dark graphs having twins, i.e. sum over such classes of number of true-twin edge orbits minus one. Then D_n-R_1(n)=U_n-V_n exactly. Both sides of the subtraction have the same leading *second*-defect coefficient:
```
 (n!/2^M) U_n = 6 C(n,4) 4^(-(n-2)) + O(n^20 2^(-5n/2)),
 (n!/2^M) V_n = 6 C(n,4) 4^(-(n-2)) + O(n^20 2^(-5n/2)).
```
The first term comes from a marked double transposition (ab)(cd). Its sign is negative exactly when one matched pair is an edge and the other is not. To avoid true twins the cross matrix must be checkerboard [[u,1-u],[1-u,u]]. Every outside contact must be uniform on each pair. These conditions have probability (2/16)(1/2)4^(-(n-4))=4^(-(n-2)) per named double transposition in the uniform labeled graph. There are 3 C(n,4), and generically Aut has order 2, giving the displayed coefficient for unlabeled classes. On four moved vertices the witness is literally the path P4, not two unrelated twins.

For V the two marked true-twin edges must lie in separate twin classes (overlapping true twins lie in a clique of identical closed neighborhoods; all its pair edges are exchanged by automorphisms and form just one orbit). The two disjoint true twin pairs must both be edges, and their cross matrix must be fully uniform. Thus probability per named matching is (2/16)(1/4)4^(-(n-4))=(1/2)4^(-(n-2)); typically the only automorphisms are the two independent swaps (order 4), giving exactly the same coefficient. There is one extra orbit mark.

To justify the word 'generically': any automorphism on >=5 moved names has probability bounded by 2^(-s(2n-s-2)/4) using unordered pair-orbit constraints, and the sum over such permutations is O(n^5 2^(-5n/2+O(1))). A 4-cycle has rank three among exterior contacts, so contributes O(n^4 8^-n). Any additional nontrivial automorphism with support at most four, unless generated by the designated matching swaps, joins a new equality among the outside-contact coordinates. The joint partition rank is at least three (it was two for the matching); this includes a true twin edge involving new vertices, one more twin class, or an exchange of the two marked pairs. Summing over finite choices of supports costs only O(n^8 8^-n). An overlapping triple of true twins gives only one twin-edge orbit unless another carrier exists; then the joined rank is at least three. To pass from labeled event probabilities to normalized class counts, weigh by |Aut|; expand that weight as a sum over permutations. The large-support terms obey the same tail bound, and small-support terms cost at most O(n^4). The statistic V is at most M, absorbed by the displayed polynomial error. This proves the asymptotic cancellation; the exact rank-three residual above is sharper than subtracting the two error bounds.

## 4. Finite and archive checks

| n | G_n | T_n | D_n | R_1(n) | D_n-R_1(n) |
|---:|---:|---:|---:|---:|---:|
|2|2|1|1|1|0|
|3|4|2|2|2|0|
|4|11|4|7|6|1|
|5|34|12|22|20|2|
|6|156|56|100|90|10|
|7|1044|456|588|544|44|
|8|12346|6880|5466|5096|370|
|9|274668|191536|83132|79264|3868|
|10|12005168|9733056|2272112|2208612|63500|

At n=40 the correct tournament count is
```
7793841145798991288339541567431082530560199377689930717403316856994498241370267414973048275931891882666312041777200765060752406653234738641596384861093820021561209315748075967788164841472
```
The partition replay checks 215,308 types through n=40 and the independently calculated ordered-root transforms r=1,2,3. A second literal orbit enumeration through seven vertices checks shadow membership by automorphism signs, actual true twin marks, and the cancellation identity. At n=4,5,6,7 the twin-free dark counts are 1,4,22,132; the extra orbit marks are 0,2,12,88. Thus the second correction is a cancellation of two substantial physical populations, not merely a rounding of an unsigned count.

Three archive lenses:
* [S261 dual systems](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/dual-systems-interaction-vs-self-loops.md) identifies the dark count; the new rooted transform prices actual twin-edge marks.
* [S20ga dark tournaments](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/dark_tournaments_s20ga.py) tried rooted **tournaments** versus the dark target. The appropriate close comparison is rooted **graphs of one fewer vertex**, with the exact correction above.
* [Gauss's defect clock](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md) supplies the odd-only decomposition; here even cycles and distinguished 2-cycle roots are retained instead.
* [Transfer 837's duplicate target correction](https://github.com/eliottcassidy2000/each-problem/commit/53d1916c2d616d8385036a95aa465734e8c1ee75) similarly shows the difference between a twin, a checkerboard carrier and a count of actual equivalence classes. No isomorphism of the graph and tournament metagraphs follows.

## Replay

```js
function* parts(n,max=n){if(!n){yield [];return}for(let j=Math.min(n,max);j>=1;j--)for(let p of parts(n-j,j))yield [j,...p]}
const gcd=(a,b)=>b?gcd(b,a%b):a, F=[1n];for(let n=1;n<=40;n++)F.push(F[n-1]*BigInt(n));
function data(p){let b=0,z=1n,m2=0,e=0,m=new Map;for(let i=0;i<p.length;i++){let a=p[i];b+=a>>1;for(let j=0;j<i;j++)b+=gcd(a,p[j]);m.set(a,(m.get(a)||0)+1);if(a%2===0)e++;if(a===2)m2++}for(let [a,k] of m)z*=BigInt(a)**BigInt(k)*F[k];return {b,z,e,m2}}
function rooted(n,r){let m=n-2*r;if(m<0)return 0n;let z=0n;for(let p of parts(m)){let d=data(p);z+=F[m]/d.z*(1n<<BigInt(d.b+r*p.length+r*(r-1)/2))}return z/F[m]}
let counts=[],checks=0;for(let n=0;n<=40;n++){let G=0n,T=0n,R=0n,tr=[0n,0n,0n,0n],rank3=0n;
for(let p of parts(n)){let {b,z,e,m2}=data(p),w=F[n]/z,x=w*(1n<<BigInt(b));G+=x;if(!e)T+=x;let r1=m2? w*BigInt(m2)*(1n<<BigInt(b+1-e)):0n;if(e){let d=x-r1;if(d<0n)throw Error("negative");R+=d;if(n-p.length===3)rank3+=d;if(n-p.length<=2&&d!==0n)throw Error("low rank")};
for(let r=1;r<=Math.min(3,m2);r++){let a=F[m2]/F[m2-r];tr[r]+=w*a*(1n<<BigInt(b+r*(r+1)/2-r*e))}checks++}
if(G%F[n]||T%F[n]||R%F[n])throw Error("int");for(let r=1;r<=Math.min(3,n>>1);r++)if(tr[r]!==rooted(n,r)*F[n])throw Error("root transform");
let g=G/F[n],a=T/F[n],dark=g-a,root=tr[1]/F[n],res=R/F[n];if(dark-root!==res)throw Error("identity");if(3n*R<tr[3])throw Error("R3 positive residual");if([0,1,2,3,4,5,6,7,8,9,10,15,20,30,40].includes(n))counts.push({n,g:String(g),a:String(a),dark:String(dark),root:String(root),res:String(res),rank3Rational:String(rank3)+"/"+String(F[n])})}console.log({counts,checks});
```

```js
function perms(n){return n===0?[[]]:perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]))}
function odd(x){let s=0;for(;x;x&=x-1)s^=1;return s}
let output=[];for(let n=2;n<=7;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let M=pairs.length,ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],r)=>ix[i][j]=ix[j][i]=r);let maps=perms(n).map(p=>({p,per:Uint32Array.from(pairs.map(([i,j])=>1<<ix[p[i]][p[j]])),rev:pairs.reduce((s,[i,j],k)=>s^((p[i]>p[j]?1:0)<<k),0)}));function app(x,g){let y=0;while(x){let b=x&-x;y^=g.per[31-Math.clz32(b)];x^=b}return y}
let visited=new Uint8Array(2**M),G=0,D=0,noTwin=0,marked=0,extra=0,first=[];for(let x=0;x<visited.length;x++)if(!visited[x]){G++;let A=[];for(let g of maps){let y=app(x,g);visited[y]=1;if(y===x)A.push(g)}let shadow=A.some(g=>odd(g.rev&x));if(shadow)D++;let twins=[];for(let k=0;k<M;k++)if(x>>k&1){let [u,v]=pairs[k];if(Array.from({length:n},(_,j)=>j).filter(j=>j!==u&&j!==v).every(j=>((x>>ix[u][j])&1)===((x>>ix[v][j])&1)))twins.push(k)}if(twins.length&&!shadow)throw Error("nonshadow twin");if(shadow&&!twins.length){noTwin++;if(first.length<5)first.push(x)}
let seen=new Set,O=0;for(let k of twins)if(!seen.has(k)){O++;for(let g of A)seen.add(31-Math.clz32(g.per[k]))}marked+=O;extra+=Math.max(0,O-1)}
if(D-marked!==noTwin-extra)throw Error("difference");output.push({n,G,D,noTwin,marked,extra,first})}console.log(output);
```
