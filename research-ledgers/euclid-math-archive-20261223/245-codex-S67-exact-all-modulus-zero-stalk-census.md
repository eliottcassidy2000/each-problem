# Pass 245 — July17 Codex S67: exact all-modulus aligned census

Source [actual session b91c8295589aa1191caf10dbe3d81b217c61c5db](https://github.com/eliottcassidy2000/math/commit/b91c8295589aa1191caf10dbe3d81b217c61c5db) and pinned `LRCZeroColorGluing.lean`, `LRCAlignedStalkGluing.lean`, `LRCZeroColorStalkFork.lean`. The archived top-window q≤98 bound is extended to an exact activity count at every q.

For any nonempty fixed named subset T of nonzero integer speeds, let g=gcd(|v_i|:i∈T), W=max|v_i|/g. At rational time t=p/q, call T aligned-bad if each runner is strictly bad (||v_it||<1/14) and all nearest-integer witness slopes n_i/v_i agree. This is exactly the connected/complete zero-color bad-stalk event in the source. Bezout on the reduced magnitudes implies all n_i=(v_i/g)r for an integer r. Hence the event is equivalent to

    ||g p/q|| < 1/(14W).

The converse is essential: choose the nearest integer r to gp/q, then all (v_i/g)r are legitimate nearest integers because their errors are <1/14<1/2. No other nearest-integer convention affects the event.

Let d=gcd(g,q), D=q/d, K=floor((D−1)/(14W)). Among 1≤p<q the exact activity is

    N_q(T)=d(1+2K)−1.

Indeed the residues of gp mod q are d times all residues mod D, each with d preimages on the full p mod q grid. Retain zero and the K smallest nonzero residues on each side, subtract p=0. On primitive p, reduction modulo D maps the units onto the units with uniform fiber φ(q)/φ(D). If D=1 activity is φ(q); otherwise

    N_q^*(T)=2 φ(q)/φ(D) · #{1≤r≤K:gcd(r,D)=1}.

This can be computed by Σ_{b|D} μ(b) floor(K/b). In particular if D>1 then primitive activity is zero iff K=0, equivalently D≤14W. This is sharper than q≤98 at seven distinct magnitudes (W≥7): even very large q may have no nonresonant primitive event if its reduced quotient D is sufficiently small. For the top-window case K=0, exact N=d−1, not just the archived upper bound. The sharp example q=99,g=98,W=7 yields d=1,D=99,K=1, exactly two aligned multipliers. The same formula holds for any size, signs, or repeated labels (W≥1).

## Simultaneous root-star census
If two aligned-bad stalks meet, their shared runner's nearest-integer slope is unique, so their intersection event is exactly the aligned-bad event of their union. Therefore fixed-root stalks form a union-closed intersection family, despite distinct gcd clocks. In particular the **entire fixed-root component-size histogram** is reconstructible from the above formula with no numerical multiplier scan and no top-window restriction.

For root i, let X_j be the number of p for which its bad zero-color component has size j≥1 (0 if root good). Define F_s=Σ_{T∋i,|T|=s}N_q(T). Then F_s=Σ_{j≥s} binom(j−1,s−1) X_j. Binomial inversion gives

    X_j=Σ_{s≥j} (−1)^(s−j) binom(s−1,j−1) F_s.

Replace N by N* for the primitive version. Summing over all roots and dividing by j returns the exact total number of size-j aligned-bad components across p, and hence the exact sum of binom(j,7) aligned seven-stalk uses. This supplies the aligned part of the rooted census without the `q<=98` or top-window socket. It does not count colored edges between components, recover the full joint partition law, or bound the remaining live-versus-deep debt. Disjoint stalks need a separate simultaneous congruence; do not infer independent clocks.

Exact replay: 125 signed seven-speed rows and q≤201, directly enumerate every p and every nonempty named subset; 15,875 all/primitive count comparisons and 875 fixed-root histogram inversions. Integer checks use nearest integer and verify strict badness; ties never occur for a bad runner.
```js
let seed=4831;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);let checks=0,rootchecks=0;
for(let k=0;k<125;k++){
 let q=2+rand(200),v=Array.from({length:7},()=> (rand(80)+1)*(rand(2)?1:-1));
 let sub=Array(128).fill(0),pri=Array(128).fill(0),root=Array(8).fill(0);
 for(let p=1;p<q;p++){
  let bad=v.map(x=>14*Math.abs(x*p-Math.round(x*p/q)*q)<q),w=v.map(x=>Math.round(x*p/q));
  let rootSize=bad[0]?v.filter((a,i)=>bad[i]&&a*w[0]===v[0]*w[i]).length:0;root[rootSize]++;
  for(let m=1;m<128;m++){let i=0;while(!(m>>i&1))i++;
   if(v.every((a,j)=>!(m>>j&1)||(bad[j]&&a*w[i]===v[i]*w[j]))){sub[m]++;if(gcd(p,q)===1)pri[m]++}}
 }
 let F=Array(8).fill(0);
 for(let m=1;m<128;m++){
  let A=v.filter((_,j)=>m>>j&1),g=A.reduce(gcd,0),W=Math.max(...A.map(x=>Math.abs(x/g))),d=gcd(g,q),D=q/d,K=Math.floor((D-1)/(14*W)),N=d*(1+2*K)-1;
  let phi=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length;
  let P=D===1?phi(q):phi(q)/phi(D)*2*Array.from({length:K},(_,i)=>i+1).filter(i=>gcd(i,D)===1).length;
  if(sub[m]!==N||pri[m]!==P)throw Error([v,q,m]);checks++;if(m&1)F[A.length]+=N;
 }
 let C=(n,r)=>r===0?1:r>n?0:C(n-1,r-1)+C(n-1,r);
 for(let j=1;j<=7;j++){let out=0;for(let s=j;s<=7;s++)out+=(-1)**(s-j)*C(s-1,j-1)*F[s];if(out!==root[j])throw Error("root");rootchecks++}
}
console.log(checks,rootchecks);
```

Peer [physical tiling bijection/reflection](https://github.com/eliottcassidy2000/each-problem/commit/33af069b99e2d036662bc4e3479fd8a2f3dc8118) shows why counting without the actual involution can be misleading. Here root names impose a literal intersection law, not merely a scalar matching. Earlier primitive multiplier stabilizer also applies to sets permuted by the unit action; it is complementary to the fixed-stalk clock and not presumed to preserve any given named root.
