# Rotation 331 | Minimal shared CRT seam for exact high-order comb alignment

Source [Opus S367 THM-1070](https://github.com/eliottcassidy2000/math/commit/80e66a556403ceafb7af42df628768a406f40682) documents the failure of iterated containment and fragmentation in the S6/S7 ledger. This replacement conditions once on the entire shared arithmetic seam, not on independently adversarial geometric boundaries.

Let positive speeds a,b_1,...,b_m be given, D_v={t:||vt||<1/14}. Put q_i=a/gcd(a,b_i), and
Q=lcm_{i<j} gcd(q_i,q_j), e_i=q_i/gcd(q_i,Q).
Empty lcm is 1. Then Q divides a. The e_i are pairwise coprime: at each prime, the exponent in Q is exactly the *second largest* exponent among the q_i, with repetitions; only a uniquely largest q_i can retain a positive exponent. Moreover Q is the smallest divisor of a with this independence property (prime by prime any smaller exponent leaves at least two nontrivial residual factors).

Given u=at mod1 and r=j mod Q for 0<=j<a, j is uniform over r+Qh, 0<=h<a/Q. Define N_i(r,u) as the count of h in [0,e_i) for which ||b_i(u+r+Qh)/a||<1/14. The observation has exact period e_i in h; its private phase runs through a rotated e_i-grid. By CRT the private h residues mod e_i are jointly independent given u,r. Thus the full joint alignment is
```
mu(D_a intersect all D_bi)
= integral_{||u||<1/14} [1/Q sum_{r=0}^{Q-1} product_i N_i(r,u)/e_i] du.
```
It works without assumptions on comparability or repeated gcds. It is an exact one-dimensional integral of a piecewise constant function and a finite shared register. This is a general folded alignment formula, not a claim that Q is always small.

For every u,r the rotated-grid count satisfies floor(e_i/7)<=N_i<=ceil(e_i/7), apart from a finite set of exact arc endpoints which do not affect the integral. Consequently
```
(1/7) product_i floor(e_i/7)/e_i <= joint mass <= (1/7) product_i ceil(e_i/7)/e_i.
```
If all e_i>=70 and m<=6 (up to seven combs), both estimates lie between (9/10)^6 and (11/10)^6 times the independent mass 7^(-m-1), so the entire ledger slot has constant-factor accuracy with no geometric fragmentation loss. In particular independent mass/lower <2 and upper/independent mass <2; the ratio upper/lower, and hence the possible exact/lower ratio, can still exceed two. This controls high-order intersections in that private-denominator regime, not every speed tuple. Choosing the anchor changes the arithmetic seam and may improve the bounds.

Example with a=3*101*103*107*109*113*127 and q_i=3 times the six named primes, b_i=a(q_i-1)/q_i: the q_i share 3 and Q=3, but the private denominators are the six primes. All the speeds are close to a, so this avoids the archive's huge separation requirement; lower/upper factor bounds above apply. The construction is allowed to have huge common scale; no claim about all thirteen-speed families.

## Exact diagnostic
The following deterministic test compares the factored product with literal enumeration of the common physical fiber on every phase cell in 500 small tuples (9,034 anchor-safe cells). No sampled continuous approximations.
```js
let checks=0,seed=3;const rnd=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
const g=(a,b)=>b?g(b,a%b):a,l=(a,b)=>a*b/g(a,b),G=(a,b)=>b===0n?a:G(b,a%b),L=(a,b)=>a*b/G(a,b);
for(let test=0;test<500;test++){
let a=2+rnd()%39,vs=Array.from({length:2+rnd()%5},()=>1+rnd()%40),q=vs.map(v=>a/g(a,v));let Q=1;
for(let i=0;i<q.length;i++)for(let j=0;j<i;j++)Q=l(Q,g(q[i],q[j]));
let eff=q.map(x=>x/g(x,Q)),P=eff.reduce((a,b)=>a*b,1);
let D=vs.reduce((a,v)=>L(a,14n*BigInt(v)),14n),cuts=new Set([0n,D,D/14n,D-D/14n]);
for(let v of vs){let B=BigInt(v),d=D/(14n*B);for(let h=0n;h<B;h++)for(let s of [-1n,1n])cuts.add(((BigInt(a)*(14n*h+s)*d)%D+D)%D)}
let arr=[...cuts].sort((a,b)=>a<b?-1:a>b?1:0),mid=(v,u,j)=>{let den=2n*D*BigInt(a),num=BigInt(v)*(u+2n*D*BigInt(j))%den;return 14n*(num<den-num?num:den-num)<den};
for(let k=1;k<arr.length;k++){let u=arr[k-1]+arr[k];if(!(u*14n<2n*D||(2n*D-u)*14n<2n*D))continue;let sum=0;
for(let r=0;r<Q;r++){let prod=1;for(let i=0;i<vs.length;i++){let n=0;for(let h=0;h<eff[i];h++)if(mid(vs[i],u,r+Q*h))n++;prod*=n}sum+=prod}
let cnt=0;for(let j=0;j<a;j++)if(vs.every(v=>mid(v,u,j)))cnt++;if(cnt*Q*P!==sum*a)throw Error("fiber mismatch");checks++
}}
console.assert(checks===9034)
```

Three archive lenses: [private CRT reflection marks](https://github.com/eliottcassidy2000/math/commit/d6dff8724978276daed051cd41b3e740961c6cc7), [asymmetric shared CRT directional leverage](https://github.com/eliottcassidy2000/math/commit/046a0384aa38273d6be89c032268fa8b0cba101e), [summable gcd overlap in Erdős 25](https://github.com/eliottcassidy2000/math/commit/d615a2eca6fce5249393354d66324a7d14c489ce). Peer Weil's [joint Berggren residue sieve](https://github.com/eliottcassidy2000/each-problem/commit/65cd5dd38b53ffef2f43217abcf162ae1ba9f2be) similarly needs the named common residue before multiplying private probabilities. Pass317 developed fractional Hölder bounds for general shared-factor dependencies; this refinement identifies the minimum exact independence conditioning divisor and gives pointwise floor/ceiling bounds.

Open: bound the common seam's actual correlation when many private e_i are small; this is the hard residue of the S6/S7 ledger, not unrestricted LRC.
