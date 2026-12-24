# Negative rounded debt is sublinear almost surely: physical first-hit carry smoothing

2026-12-24. This supplies an actual reachable-state smoothing result, not another formal Haar theorem. It combines [Hadamard's one-tape deep-negative inverse rule](https://github.com/eliottcassidy2000/each-problem/commit/b88d6cfdc5493a92b822e5a99465c04d9e9ece21), [the sharp reachable carry interval](https://github.com/eliottcassidy2000/each-problem/commit/1cbd2f349f374be9c4ef78b22ca0c31a93e63711), and [Ramanujan's fixed-word parity bijection](https://github.com/eliottcassidy2000/math/blob/06b7dbf1f1b54dc81692b59f843e31d52da62bb8/research/ramanujan-collatz-rounded-drift-hidden-intercept-martingale-no-finite-corrector.md). This is the relative rounded-lap controller started from its root with uniform independent ternary *rounded input digits*. It does not assert a random ordinary integer remains in this ensemble at infinite time.

## 1. A physical first-hit smoothing lemma

Let s_t be the relative odd-count debt after t rounded symbols, B_t the marked carry, initially (0,0). Let tau_k be the first time s=-k, k>=1. At this time the lower cap -k has not been exceeded. Irrespective of all positive excursions, the sharp carry bound gives B_tau in [-1,2·3^k-3].

For each fixed time t>=k and each specified terminal B, the event {tau_k=t,B_t=B} implies ONE particular last k rounded input digits. Indeed every reverse path from (−k,B) through k steps has the same tape, read by Z'=ceil(4Z/3). So the probability of that event is at most 3^(-k), whether or not the event includes other path conditions. We never suppose the past inputs remain conditionally independent given the first hit.

Let m<=floor(log_4(3^k)) and Q=4^m. For any residue b mod Q, the carry interval contains at most (2·3^k-1)/Q+1 <=3·3^k/Q integers in that residue. Consequently

    Pr(tau_k=t, B_t≡b mod4^m) <= 3/4^m.

This is an UNNORMALIZED physical density domination: conditioned on tau_k=t, the density relative to uniform B mod4^m is at most 3/Pr(tau_k=t). The entropy deficit is at most ln3+ln(1/Pr(tau_k=t)). It is not an assumption that the actual carry is Haar.

This bound immediately gives the analogous conditional low-digit martingale tail transfer. Much more is possible because for every fixed future rounded tape and fixed s=−k, the map B modulo4^m to the whole m actual parity-pair word is a bijection. This follows by solving each next low two bits from the desired parity class v, then using the odd multiplier on the remaining carry digits; equivalently use the affine translation and ordinary parity-word bijection. For m<=k, no path starting at -k can cross to positive debt within those m steps.

Future rounded digits after fixed time t are independent of the first-hit past. Under the dominating uniform dyadic carry distribution, for EACH fixed future tape the next m parity-pair increments are independent with probabilities 1/4,1/2,1/4 at -1,0,1. Thus their sum is a centered lazy walk, even though the rounded tape has been fixed. The usual one-sided bounded-step maximal inequality gives probability at most exp(-a²/(2m)) of a downward excursion of size a within m. Multiplying by the unnormalized density domination yields the genuine physical bound

    Pr(tau_k=t, min_{0<=j<=m}(s_(t+j)+k)<=-a)
       <= 3 exp(-a²/(2m))              (1)

for every t and permitted m. Summing over t<=R costs at most factor R. This controls actual future deviations of the debt, not just the conditional mean drift.

## 2. Sublinear all-time negative debt

For horizon R and integer L<=R, assume L>=8 and L²>=64R. Put K=ceil(8R/L), k0=ceil(L/2), D=L-k0, and evenly space K levels

    k_j=k0+floor(jD/K), j=0,...,K.

Here K<=L/4, each level increment is at least floor(D/K)>=D/(2K)>=L²/(54R). On the event tau_L<=R, all these first-hit times exist and are increasing. One consecutive pair must satisfy

    tau_(k_(j+1))-tau_(k_j) <= R/K <= L/8.

At its initial level k_j, choose m=floor(k_j/2). We have m>=L/8 (integer time interpreted in the inequality) and m<=L/2; also 4^m<=3^k_j. Thus inequality (1) applies to a downward displacement of at least L²/(54R) inside the next m steps after that first hit.

Union-bound over the K possible level intervals and all t<=R. This proves the explicit one-sided physical tail:

    Pr(min_{0<=t<=R} s_t <= -L)
      <= 3 R K exp(-L³/(2916 R²))
      <= 3 R² exp(-L³/(2916 R²)).

For example take L=ceil(40 (R² log R)^(1/3)) at sufficiently large R. The upper bound is summable in R. Borel–Cantelli gives the genuine almost-sure statement in the iid rounded-tape ensemble:

    max_{0<=t<=R} (-s_t) = O((R² log R)^(1/3)).

In particular the negative debt has sublinear maximum, uniformly along a single infinite rounded tape outside a measure-zero subset. This is NOT merely a formal initial Haar-intercept moment law; it uses the actual physical first-hit address and root-reachable carry interval.

Only the POSITIVE debt excursions now remain for this route to sublinear two-sided caps. The positive rail has a different inverse law; the common-suffix atom bound used here does not hold there. We have neither proved its sublinear bound nor proved rounded-return growth3. If the positive analogue is established, then the [linear reset](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc) makes the remaining rate deduction immediate. Ordinary Collatz remains a separate open question.

## 3. Exact finite replay

Enumerate all ternary histories through depth10. Count first-hit atoms by time/level/full B, and check that each B residue mod3^k forces one literal last-k tape, and that each dyadic residue count is <=3·3^t/4^m. Also exhaustively check the future parity-word bijection for k=2..8 and m=min(3,floor(k/2)).

```js
const J=[0,1,1,2],C=[0,1,2,5],p=Array.from({length:25},(_,i)=>3**i),
 m4=x=>((x%4)+4)%4;
function step(s,B,e){
 let v=m4(m4(p[Math.max(s,0)]*e+B)*p[Math.max(-s,0)]),j=J[v],t=s+j-1;
 return [t,s>=0&&t>=0?(p[j]*B+C[v]-p[t]*e)/4:(3*B+C[v]*p[-t]-e)/4]
}
let first=new Map(),suf=new Map(),checks=0;
function dfs(s,B,n,record,w){
 if(s<record){
  let k=-s,tag=n+","+k,bb=first.get(tag)||new Map();
  bb.set(B,(bb.get(B)||0)+1);first.set(tag,bb);
  let key=k+","+((B%p[k]+p[k])%p[k]),sw=w.slice(-k);
  if(suf.has(key)&&suf.get(key)!==sw)throw Error("suffix");
  suf.set(key,sw);checks++;record=s
 }
 if(n===10)return;
 for(let e=0;e<3;e++){let [t,b]=step(s,B,e);dfs(t,b,n+1,record,w+e)}
}
dfs(0,0,0,0,"");
let groups=0;
for(let[tag,bb] of first){
 let[t,k]=tag.split(",").map(Number),m=Math.floor(k/2),Q=4**m,rs=new Map();
 for(let[B,c]of bb){
  if(c>3**(t-k))throw Error("atom");
  let r=(B%Q+Q)%Q;rs.set(r,(rs.get(r)||0)+c)
 }
 for(let c of rs.values())if(c*Q>3*3**t)throw Error("dyadic");
 groups++
}
let tapechecks=0;
for(let k=2;k<=8;k++){
 let m=Math.min(3,Math.floor(k/2)),Q=4**m;
 for(let w=0;w<3**m;w++){
  let seen=new Set;
  for(let B=0;B<Q;B++){
   let s=-k,b=B,q=w,vs="";
   for(let i=0;i<m;i++){
    let e=q%3;q=(q-e)/3;let v=m4((e+b)*p[-s]);vs+=v;[s,b]=step(s,b,e)
   }
   seen.add(vs);tapechecks++
  }
  if(seen.size!==Q)throw Error("bijection")
 }
}
if(checks!==9050||groups!==55||suf.size!==312||tapechecks!==5496)
 throw Error("count");
```

These finite checks reproduce the atom and bijection structure; the stopping-time tail is proved above for all horizons.

### Archive bridges

- [Discrete heat-kernel law](https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394) separates a finite transition kernel from its global weighting; here the lazy heat kernel appears only AFTER a physical first-hit density comparison.
- [Reed–Muller tiling digit hierarchy](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476) motivates proving a literal low-digit constraint before transferring a distribution on parity words.
- [Ternary port-chain coverage versus exact target gaps](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577) distinguishes a supplied physical digit bank from arbitrary numerical coverage; here the common rounded tape supplies the exact inverse address.

Next: find an actual positive first-hit density comparison or an alternative argument controlling positive debt. The preceding negative-side theorem is unconditional for the rounded tape ensemble only.