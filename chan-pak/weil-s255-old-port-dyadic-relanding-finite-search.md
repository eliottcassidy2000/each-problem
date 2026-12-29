# S255 / transfer 625: old-port dyadic re-landing has an effective finite search
2026-12-29, chronological index 5272, kind-pasteur S20 ([source](https://github.com/eliottcassidy2000/math/commit/da39e7ec3ab6fdcd18906fcd3292036ca38881dc), THM-5109). The source excludes chaining when both re-landings are inside their attached transitive gadgets, while old-vertex re-landings exist and their repeated use is open. We give an exact old-vertex transfer and a uniform, effective polynomial cutoff in the size of the fixed founder, not an exclusion of all chains.

Let T be an n-site tournament with named bridge port v and candidate old exit z. Append the transitive gadget g_1 -> ... -> g_m, all old vertices dominating all new, except reverse v -> g_p to g_p -> v. Take p>=2 (cone). Let R_z be the ordered two-path cover count with first path nonempty starting z, second allowed empty. Put A=R_z(T). Define B to count those covers in which one path ends v. Define C by splitting T into three ordered directed paths D,X,Y, where D starts at v and is nonempty; exactly one of X,Y starts z. Here X and Y are ordered by their role: X is the portion before the reverse arc, Y is the other path. More precisely there are two tagged cases: X is nonempty starting z (reverse arc is in the first path) and Y is arbitrary including empty; or Y is nonempty starting z (reverse arc is in the second path) and X is arbitrary including empty. If z=v neither is possible. Every old vertex occurs exactly once.

**Exact old-port law**
```
R_z(N)=2^(m-p) [A 2^p - B + C 3^(p-1)].
```
Proof: discard the final m-p gadget sinks temporarily; each doubles the response at an old root because it may be appended to either of the ordered paths, including an empty second path. On the initial p-site gadget the fully forward join has A2^p covers, one binary assignment of every new vertex to the two increasing tails. The covers that use the deleted v->g_p are exactly B: one old path ends at v and receives g_p alone, the other receives every earlier gadget site. Covers using the new g_p->v consist of X followed by an increasing subset of g_1,...,g_(p-1), then g_p, then D, then another increasing subset. The other path is Y followed by the remaining increasing subset. Each earlier gadget vertex chooses one of these three tags independently. The port z must begin whichever old prefix is in the first path; the tagged cases give exactly C. This proves the formula, without a root-change approximation.

For z=v, C=0 and B=H(T-v) is odd; since 1<=B<=A, A2^p-B is odd and >1. The stationary old port never re-lands dyadically in a cone. For z!=v, C>=1 by taking D=(v), Y=(z), X any Hamilton path of the rest (or empty). There are A>=1, 0<=B<=A. Thus the bracket is >2^p for p>=2. If it is 2^j, j>p, and
```
C 3^(p-1) ≡ B (mod 2^p).
```

## Elementary dyadic gap
If B=0 then p<=v2(C). Otherwise every successful p>max(v2(B),v2(C)) forces their valuations equal t. Two such successful p<q with p>=t+3 satisfy
```
2^(p-t-2) | (q-p).
```
Indeed cancel the common power and the odd part of C in the two congruences modulo 2^(p-t); LTE gives v2(3^d-1)=1 for d odd, 2+v2(d) for even d. This makes high-index successful entries exponentially separated on each fixed (T,v,z) chart. This part is elementary and does not assume that a second cone lies on the same founder.

## Effective all-founder size cutoff
A further explicit qualitative bound follows from [Matveev's linear-form theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314), using at most three logarithms of positive rationals in degree one. If z!=v and the response is dyadic, then
```
Lambda=j log 2 -(p-1) log 3 - log C
      =log(1+(A2^p-B)/(C3^(p-1))) >0.
Lambda <= (3A/C)(2/3)^p.
```
All coefficients A,B,C are at most 2(n+1)^2 n!: encode an ordered two- or three-path cover by a permutation and delimiter positions; there are two tags for C. In particular log A and log C are O(U), U=n log(n+2). Also j=O(p+U) by the exact law, and if C=1 we simply omit that logarithm. Matveev in this fixed dimension gives log Lambda >= -K max(1,log C) log(2+j+p) with an absolute effectively computable K (the heights of 2 and 3 are fixed). Comparing upper/lower bounds yields
```
p log(3/2) <= O(U) + O(U) log(2+p+U),
p <= O(U log(U+2)) = O(n log^2(n+2)).
```
The implied constant is absolute and effective, not asserted small. Thus for each order n one has a provable finite bank of entry positions p covering **every old-port dyadic re-landing**, independent of how long the final sink suffix is. The old-port route is not dependent on an empirical cap at m<=4. This bound does not close a chain with changing founder orders, nor address a new-source reroot outside the board.

## Literal checks
Independent enumeration of paths and ordered path covers on every labeled core of order 1..4, all pairs (v,z), and p=2,3,4: 3315 exact comparisons.
```js
function paths(A,mask){if(!mask)return [[]];let P=[];function rec(p,s){if(s===mask){P.push(p);return}for(let z=0;z<A.length;z++)if((mask>>z&1)&&!(s>>z&1)&&(!p.length||(A[p.at(-1)]>>z&1)))rec([...p,z],s|1<<z)}rec([],0);return P}
function coeff(A,z,v){let n=A.length,M=(1<<n)-1,bank=Array.from({length:M+1},(_,s)=>paths(A,s)),a=0,d=0,c=0;for(let s=1;s<=M;s++)if(s>>z&1)for(let P of bank[s])if(P[0]===z)for(let Q of bank[M^s]){a++;if(P.at(-1)===v||Q.at(-1)===v)d++}
for(let D=1;D<=M;D++)if(D>>v&1)for(let P of bank[D])if(P[0]===v){let r=M^D;for(let S=r;;S=(S-1)&r){for(let X of bank[S])for(let Y of bank[r^S]){if(X[0]===z)c++;if(Y[0]===z)c++}if(!S)break}}
return [a,d,c]}
function response(A,z){let M=(1<<A.length)-1,dp=Array(M+1),h=Array(M+1).fill(0);h[0]=1;for(let s=1;s<=M;s++){dp[s]=Array(A.length).fill(0);if((s&(s-1))===0)dp[s][31-Math.clz32(s)]=1;else for(let j=0;j<A.length;j++)if(s>>j&1){let r=s^1<<j;for(let k=0;k<A.length;k++)if((r>>k&1)&&(A[k]>>j&1))dp[s][j]+=dp[r][k]}h[s]=dp[s].reduce((a,b)=>a+b,0)}
let f=Array(M+1).fill(0);f[1<<z]=1;for(let s=1;s<=M;s++)if(s>>z&1){if(s==1<<z)continue;let P=paths(A,s);for(let p of P)if(p[0]===z)f[s]++}let r=0;for(let s=1;s<=M;s++)r+=f[s]*h[M^s];return r}
function attach(A,v,p){let n=A.length,B=A.map((a,i)=>a|(((1<<p)-1)<<n) & ~(i===v?1<<(n+p-1):0));for(let j=0;j<p;j++){let a=0;for(let k=j+1;k<p;k++)a|=1<<(n+k);if(j===p-1)a|=1<<v;B.push(a)}return B}
let checks=0;for(let n=1;n<=4;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);for(let mask=0;mask<1<<edges.length;mask++){let A=Array(n).fill(0);for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(mask>>e&1)A[i]|=1<<j;else A[j]|=1<<i}for(let z=0;z<n;z++)for(let v=0;v<n;v++){let [a,b,c]=coeff(A,z,v);for(let p=2;p<=4;p++){if(response(attach(A,v,p),z)!==a*2**p-b+c*3**(p-1))throw Error(JSON.stringify({A,z,v,p,a,b,c}));checks++}}}}console.log(checks)
```

Three archive lenses: [S20 Pillai/critical sheets](https://github.com/eliottcassidy2000/math/commit/da39e7ec3ab6fdcd18906fcd3292036ca38881dc), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [local skein difference](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). Comparison: [the peer's deep-excursion tariff](https://github.com/eliottcassidy2000/each-problem/commit/911e1c551dea9c165938a97bf17a3cfbe1b242b3) and Heraclitus's later two-log refinement likewise force a quantitative physical scale by comparing an exact multiplicative ratio with a nonzero linear form. Here the third logarithm is an actual path-partition coefficient; removing it would lose the old-port distinction. Neither general channel coverage nor existence of two consecutive re-landings is settled.
