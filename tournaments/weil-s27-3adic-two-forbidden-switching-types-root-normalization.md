# Transfer 701 (index 5348, kind-pasteur S27): chart membership via one named root

Source: [S27's exact spectrum and 375 cutoff](https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff) and [S312's literal 3-adic carrier](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md). Let G be the nonempty ordinal/C3 substitution grammar, and C its vertex-switching closure, equivalently the Q_3 rank-two determinant-sign tournaments.

## 1. Root normalization is exact, with no search over switches

For any named root r, let S be the +/-1 skew matrix of T, and set N_r(T)_{ij}=S_{ri}S_{ij}S_{rj} for i,j != r. This is the switch making r a universal source, followed by deletion of r. Then

    T in C iff N_r(T) in G.

Necessity: in a rank-two 3-adic representation choose a determinant-one projective coordinate change sending the root direction to infinity. All other projective points are finite. Write representative columns s_i(1,x_i); the root is (0,c). The sign of det(v_r,v_i) is the sign of -c*s_i. Switching to a universal source multiplies each nonroot column by that sign. Thus the residual scalar signs are all the same and cancel in every nonroot determinant. The remaining arcs are precisely the signs of x_j-x_i. Recursively split by the first differing ternary digit: two occupied residues yield an ordinal join, three a cyclic join. Conversely any G chart is representable in this affine form, and adding (0,-1) as a source represents the extended tournament. Reverse the normalization switch to recover T.

This works for EVERY root, not merely some root. It gives a direct one-root recognition route and is invariant under vertex switching before deletion.

## 2. Exactly two minimal forbidden switching types, both on six vertices

The grammar G is exactly the tournaments with no indecomposable five-vertex subtournament. One direction follows because in an ordinal or C3 substitution any indecomposable induced set of size >=5 must lie in one child. Conversely if T has a proper nonsingleton module, its contraction to one representative and its internal tournament are smaller induced subtournaments, and G is substitution-closed. Iterate. All indecomposable tournaments of size <=4 lie in G (singleton, the two-vertex ordinal join, and C3; directly inspect the four-vertex classes); [Schmerl-Trotter, Discrete Mathematics 113 (1993), 191-205](https://www.sciencedirect.com/science/article/pii/0012365X9390516V) proves that each indecomposable tournament of order >=7 has an indecomposable subtournament two smaller and that no even-order tournament >=6 is critically indecomposable. Together these imply every indecomposable tournament on >=5 vertices contains an indecomposable five-card. (For even order 6, a noncritical deletion gives 5.)

Hence T violates C iff some six-vertex induced card violates C, and all smaller tournaments belong to C. Its forbidden cards are switches of source+one of the three prime five-vertex classes. Indeed an arbitrary fixed root of a violating six-card normalizes to a prime five-card, and the converse holds.

Exact canonical enumeration reduces those three pointed types to TWO unpointed switching types. Encode an upper-triangular orientation by the integer whose lexicographic pair bit is 1 for forward; minimize over all label permutations. The prime five-card codes are 10,41,76, with labeled multiplicities 120,120,24. After adjoining a source to each, normalize at all six roots and canonicalize the remaining five:
    10: [10,76,10,10,10,10]
    41: [41,41,41,41,41,41]
    76: [76,10,10,10,10,10].
The first and third are therefore the same unpointed switching type A; the second is type B. This proves a literal finite obstruction bank for all n, not only a small-order experiment.

## 3. Exact counts and first Hamilton obstruction

For labeled n, choose a fixed root. Its residual G board and n-1 freely chosen root-arc signs reconstruct T uniquely. Thus c_n=2^(n-1)g_(n-1), where g_m counts labeled G tournaments (g_0=1). This does not divide by unlabeled stabilizers.

The strongly connected G components are singletons or C3[X,Y,Z], with three nonempty unique maximal proper modules. Uniqueness is direct: any proper module meeting two original shores must meet the third since that shore's external vertices distinguish them, and if it meets all three but omits any vertex, the omitted vertex sees two other shores oppositely. Thus any proper module lies within one shore. Ordered SCC decomposition is unique. Let U(z) be the EGF of nonempty G, R(z)=z+U(z)^3/3 its nonempty strongly connected EGF. Then U=R/(1-R), i.e.
    z= U/(1+U)-U^3/3,
    g_m=(m-1)! [u^(m-1)] ((1+u)^(-1)-u^2/3)^(-m)  (m>=1).
First g_1..g_7 = 1,2,8,64,760,11360,205520. The count c_1..c_7 = 1,2,8,64,1024,24320,727040. In particular the 8448 forbidden labeled six-boards are exactly 4608 of type A and 3840 of type B.

The exact six-card Hamilton spectra by forbidden switching type (labeled counts) are
    A: H=9:1440,15:288,23:1440,37:1440
    B: H=13:1440,17:720,31:1440,45:240.
Thus the archive's first ordinary-but-unchartable Hamilton count 31 is entirely localized in B at order six. This does not assert that all larger counts of type B are omitted, nor that Mersenne primes are excluded globally. The full S27 omissions rely on its stronger order cutoff.

## Replay (standalone JS)

```javascript
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]))}
const p5=perms([0,1,2,3,4]);
function mat(n,m){let B=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){B[i][j]=m>>b&1?1:-1;B[j][i]=-B[i][j];b++}return B}
function code(B,p){let m=0,b=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)m|=(B[p[i]][p[j]]===1?1:0)<<b++;return m}
function canon(B){return Math.min(...p5.map(p=>code(B,p)))}
function prime(B){let n=B.length;for(let s=1;s<(1<<n)-1;s++){let a=Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1);if(a.length<2)continue;let t=Array.from({length:n},(_,i)=>i).filter(i=>!(s>>i&1));if(t.every(j=>a.every(i=>B[j][i]===B[j][a[0]])))return false}return true}
let hist={A:{},B:{}},types={};for(let m=0;m<1024;m++){let B=mat(5,m);if(!prime(B))continue;let c=canon(B);types[c]=(types[c]??0)+1;let T=[[0,1,1,1,1,1],...B.map(row=>[-1,...row])],h=hist[c===41?"B":"A"];for(let mask=0;mask<32;mask++){let q=[1,...Array.from({length:5},(_,i)=>mask>>i&1?-1:1)];let dp=Array.from({length:64},()=>Array(6).fill(0));for(let i=0;i<6;i++)dp[1<<i][i]=1;for(let s=1;s<64;s++)for(let i=0;i<6;i++)if(dp[s][i])for(let j=0;j<6;j++)if(!(s>>j&1)&&T[i][j]*q[i]*q[j]===1)dp[s|1<<j][j]+=dp[s][i];let v=dp[63].reduce((a,b)=>a+b,0);h[v]=(h[v]??0)+1}}
console.log(types,hist);
for(let c of Object.keys(types).map(Number)){let T=[[0,1,1,1,1,1],...mat(5,c).map(row=>[-1,...row])];console.log(c,Array.from({length:6},(_,r)=>{let o=[0,1,2,3,4,5].filter(i=>i!==r);return canon(o.map(i=>o.map(j=>T[r][i]*T[i][j]*T[r][j])))}))}
let count=0;for(let m=0;m<32768;m++){let B=mat(6,m);let good=true;for(let r=0;r<6&&good;r++){let a=[0,1,2,3,4,5].filter(i=>i!==r);if(prime(a.map(i=>a.map(j=>B[i][j]))))good=false}if(good)count++}console.log(count); //11360
```

Archive lenses: [unknown reference raw residue bank](https://github.com/eliottcassidy2000/math/commit/e4a195260120776e7ed0394a4e6268df72aa974f) distinguishes normalizing one reference from losing its bits; [Rule30 minimal forbidden quartets](https://github.com/eliottcassidy2000/math/commit/2abbe5c61dae47dab8637a02c5241240e549460e) replaces large searches by actual minimal excluded supports; [ordered SCC spectrum factorization](https://github.com/eliottcassidy2000/math/commit/ae56f34f5fdb0492dce3b2e3ff33f5597ecd0aa8) provides the unique ordered decomposition. The [named deletion matching score code](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a) likewise retains the physical reference. No proof of unrestricted Chan-Pak.
