# Even-admissible two-graphs: Burnside rank, complement obstruction, asymptotic rarity
Archive pass 790, frozen index4501, [Opus S404 THM-1430 and actual scripts/output](https://github.com/eliottcassidy2000/math/commit/412b6f90fb9e7ce8d49851c3eaab73d711687ba0). The source distinguished labeled even representatives from switching classes and left the order-eight census open. The following computes a refined census through order 24 without enumerating the individual graphs, also proving that the fraction of even-admissible classes decays exponentially in the order. The [switching atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/8b83dff946851a7e3a80f4e8d68ec808148b0141) distinguishes a class from its marked switching signs; here we mark degree parity rather than Seidel spectrum.

Let M=binom(n,2), E=F₂^M, B=cut space=im δ, Z=ker ∂ (even graphs), δx on edge ij equals x_i+x_j. For n even, ∂δx=(Σx_i)1. The even-admissible quotient is A=(Z+B)/B ≅ Z/(Z∩B), dimension M−2n+3, a subspace of the full two-graph quotient Q=E/B of dimension M−n+1. A class is admissible iff its degree parities are all the same: those all odd switch to all even by one odd cut. Exactly 2^(n−2) distinct *labeled* even representatives occur per admissible class and zero elsewhere. This is not the number of nonisomorphic representatives in that class.

## 1. Exact rank-Burnside compiler including complement
For g∈S_n and c∈{0,1}, solve over F₂ in (e,x)∈E⊕F₂^n
```
(g−I)e + δx = c J,     optionally ∂e=0,
```
where J is the all-one edge vector. If consistent let r be the coefficient rank. Then the number of Q elements fixed by g followed by c complements is 2^(M+n−r−n), because for each fixed class there are 2^(n−1) choices of e and two choices of x. In the restricted case divide by 2^(n−1) instead, since each A class has 2^(n−2) even representatives. The complement does act on A, since ∂J=1 for even n and J differs from an even graph by an odd cut. Inconsistency gives zero. Summing with the usual permutation cycle-type multiplicity n!/z_λ and dividing by n! gives four counts: all switching-iso classes, self-complementary ones, admissible classes, self-complementary admissible classes. For the c=1 count the trace of complement on the orbit-invariant permutation module is the average of traces of g times complement, i.e. exactly the number of self-complementary orbits, not the orbit count under the larger group.

## 2. Exact parity obstruction
For even n, the parity of the number of edges changed by a cut S is |S|(n−|S|)≡|S| mod2. If a class contains an even graph G and is complement-self-equivalent, a switch taking a relabeling of G to its complement must be odd (the complement's degree parities are all odd). But complementation changes edge-count parity by M≡n/2 mod2. Thus n/2 must be odd: **no even-admissible self-complementary class at n≡0 mod4**. Conversely for n=2m,m odd, take G=clique on one m-shore plus m isolated vertices. It is even, and the shore exchange followed by the cut switch between shores gives its complement. Thus existence is exactly n≡2 mod4. The unrestricted self-complement classes need not obey that obstruction.

## 3. Uniform asymptotic rarity
If a permutation moves s≥2 sites, let f=n−s. The rank R of (g−I) on E is at least s(2n−s−2)/4: at most binom(f,2)+s/2 edges are fixed (fixed endpoints or a transposed pair), and every moved orbit loses at least half its size. If f≥1, an admissible cut δx in the image of (g−I) must be zero on all fixed-fixed edges. Thus x is constant on the fixed sites, with at most s+1 free bits. This gives at most 2^(M−R+s+1) solutions (e,x) of the unrestricted homogeneous equation. The f−1 independent degree constraints from free fixed-fixed edges further lower the even solution exponent by f−1: adding any fixed-fixed edge changes exactly its two endpoint parities and leaves the equation unchanged, and such vectors span the entire even-sum parity space on these f sites. Divide by 2^(n−1) to see Fix_A(g)/|A|≤2^(−R+2s). If f=0, simply ignore the degree constraints and bound cuts by all n vertex bits, giving Fix_A(g)/|A|≤2^(−R+2n−2)≤2^(−R+2s). Analogously Fix_Q(g)/|Q|≤2^(−R+s) for f≥1 and ≤2^(−R+n−1) when f=0.
There are ≤n^s permutations of moved support s. Since R≥s(n−2)/4, the sum of all nonidentity relative fixed counts is at most Σ_(s≥2) [n·2^(−(n−10)/4)]^s=o(1). Therefore for even n→∞,
```
#A-classes = (1+o(1)) 2^(M−2n+3)/n!,
#Q-classes = (1+o(1)) 2^(M−n+1)/n!,
fraction = (1+o(1)) 2^(−(n−2)).
```
This quantitative scarcity is an asymptotic class statement, not merely the labeled dimension fraction.

## 4. Exact computation
Cycle-type census (four counts in order Q, self-Q, A, self-A):
4: 3, 1, 2, 0
6: 16, 4, 6, 2
8: 243, 19, 26, 0
10: 33120, 360, 436, 36
12: 87723296, 25112, 114228, 0
14: 3633057074584, 6975976, 937056556, 112484
16: 1967881448329407496, 7030565576, 121981082267560, 0
18: 13670271807937483065795200, 25473667704064, 209584265732777676928, 99733650944
20: 1232069666043220685614640133362240, 333377175390634880, 4706826003098062188329126304, 0
22: 1464616584892951614637834432454928487321792, 15881995583375102901824, 1397383750886961634369831672079509600, 15513026521058307360
24: 23331378450474334173960358458324497256118170821672192, 2775171714758797872451279104, 5563366583868452087042130910027960614033313280, 0

There are 4,112 partition types across these eleven orders, with four exact affine ranks per type. Independent generator-BFS on all 8, 1,024 and 2,097,152 root-normalized labeled switching classes for n=4,6,8 respectively confirms all four counts. In particular n=8 has 243 total, 19 self-complement, 26 admissible, and 0 self-admissible. n=10 gives 33,120, 360, 436, 36.

```js
function* parts(n,m=1,p=[]){if(!n){yield p;return}for(let i=m;i<=n;i++)yield*parts(n-i,i,[...p,i])}
const fact=n=>{let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z};
function zpart(p){let c={};for(let d of p)c[d]=(c[d]||0)+1;let z=1n;for(let [k,v] of Object.entries(c))z*=BigInt(k)**BigInt(v)*fact(v);return z}
function calc(n,p,even,comp){let E=[],ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j]);}
let N=E.length+n,g=[],k=0;for(let d of p){for(let i=0;i<d;i++)g.push(k+(i+1)%d);k+=d;}
let rows=E.map(([i,j],e)=>(1n<<BigInt(e))^(1n<<BigInt(ix[g[i]][g[j]]))^(1n<<BigInt(E.length+i))^(1n<<BigInt(E.length+j))^(comp?1n<<BigInt(N):0n));
if(even)for(let i=0;i<n;i++){let v=0n;for(let j=0;j<n;j++)if(j!==i)v^=1n<<BigInt(ix[i][j]);rows.push(v)}
let B=Array(N).fill(0n),rank=0,R=1n<<BigInt(N);for(let v of rows){for(let i=0;i<N;i++)if(v&(1n<<BigInt(i))){if(B[i])v^=B[i];else{B[i]=v;rank++;v=0n;break}}if(v===R)return 0n;}
return 1n<<BigInt(N-rank-(even?n-1:n))}
for(let n=4;n<=24;n+=2){let F=fact(n),s=[0n,0n,0n,0n];for(let p of parts(n)){let a=F/zpart(p);for(let e=0;e<2;e++)for(let c=0;c<2;c++)s[2*e+c]+=a*calc(n,p,e,c)}if(s.some(v=>v%F!==0n))throw Error("noninteger");console.log(n,s.map(v=>String(v/F)))}
```
The independent generator BFS uses adjacent transpositions on root-normalized edges e, with action e'_(ij)=e_(g(i)g(j))+e_(g(i)g(root))+e_(g(j)g(root)); e on edges incident to root is zero. Admissibility is simply even degree in that normalization and complement toggles every nonroot edge. This checks counts via completely different orbit enumeration.

Three archive lenses: [even-order cut/cycle caveat](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [binary cut/Smith quotient](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [marked orbit loss](https://github.com/eliottcassidy2000/each-problem/commit/8062615e29149697b9c1a6e769c9a83e816c2615). Nemenyi's unweighted waggly threshold and Hardy's integral observer distinguish the quotient from a labeled read; this count likewise does not assert a canonical even representative at even order or a tournament switching identification.
