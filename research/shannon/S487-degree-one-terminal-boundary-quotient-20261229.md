# S487 / S57: exact terminal-boundary quotient for a one-out-neighbor port

The [S57 archive](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) observed outdegree-dependent failure rates for deletion inclusion. The [peer degree-one cone](https://github.com/eliottcassidy2000/each-problem/commit/4bc8675aee804c603aea92370ccb813e37c92a9d) annihilates the image from deleting the sole out-neighbor as well. The following closes the **entire inclusion kernel** for such a port by a named terminal-boundary quotient, even when the simpler cone image is zero.

Use the distinct-vertex path complex, augmented in the usual way; state the result for k≥2. Let A be a tournament, u a named vertex, and extend to T=A+v with the only outgoing edge of v being v→u. Put Z_k=cycles of Ω_k(A), B_k=boundaries. For an allowed chain z, write z=z0+p u, where no path of z0 ends at u and p is a raw distinct path chain in A−u. Define τ_u(z)=∂p in the full ambient raw tuple module (retain forbidden faces).

**Theorem.** Over Z or any field,

    im(H_k(A)→H_k(T)) ≅ τ_u(Z_k)/τ_u(B_k).

Equivalently, an integral class dies precisely if its terminal-prefix differential equals that of an actual integral boundary. This is more than a dimension correlation. In particular over a field the rank of inclusion is rank(τ Z)-rank(τ B). The converse gives the sole-in-neighbor case with initial instead of terminal faces. No arbitrary-degree port or repeated-vertex claim follows.

## Sufficiency

For a cycle z=z0+p u with τ(z)=0, use w=z0 v−p v u. Both types of path are allowed and distinct: any old vertex except u points into v, and all p vertices avoid u. The ordinary alternating raw differential gives

    ∂w=(-1)^(k+1)z−(∂p)(u v+v u)=(-1)^(k+1)z.

Hence w actually belongs to Ω_{k+1}(T). If τ(z) belongs to τ(B), subtract a boundary from z to obtain such a representative. This is a terminal cone with a corrected last pair; it may kill classes even when the simpler B=A−u cone misses them.

## Necessity

Suppose z∈Z_k(A) is the boundary of w∈Ω_{k+1}(T). Any path containing v followed by u and then another vertex has coefficient zero in w: deleting u creates the single forbidden gap v→x for x≠u. The only allowed path able to produce this forbidden face inserts u immediately at that gap (unique, since v has only that outgoing edge). The forbidden-face equation forces its coefficient zero. Thus write

    w=w0+w1 v+w2 v u,

with w0 raw allowed in A, w1 raw allowed not ending u, and w2 raw allowed in A−u. The v,u suffix equations imply ∂w2=0. The A-only boundary is

    z=∂w0+(-1)^(k+1)w1+(-1)^k w2 u.

Apply τ in the ambient raw chain module. The last two terms contribute zero: w1 does not end at u and ∂w2=0. Decompose w0=t0+t1 u with t0 not ending u. In ∂(t1u), every possibly forbidden face ends in u; deleting u leaves the allowed prefix. The τ of this boundary is zero by ∂²t1=0. On the other hand the faces of ∂t0 ending in u are always allowed, because they can only result by deleting the final vertex of an allowed raw path. Since z and w1 are allowed, each forbidden face of ∂w0 away from the terminal-u register vanishes. Those faces can only come from ∂t0. Hence ∂t0 is entirely allowed, i.e. t0∈Ω_{k+1}(A). Therefore τ(z)=τ(∂t0) lies in τ(B), proving necessity. This proves the integral quotient statement without a field-rank inference or primitivity assumption.

## Exact marked checks

For the [score-neutral triangle reversal pair](https://github.com/eliottcassidy2000/each-problem/commit/0b37323e2515d101d9d818548dcd81f5d5a3fafb), use masks A0=[62,164,88,98,202,212,131,13], A1=[110,164,88,98,139,212,146,13]. Their H3 is Z. The ranks of τ(Z3) at terminal ports u=0,...,7 are respectively

    A0: 2,7,7,7,3,4,8,8
    A1: 2,7,7,7,5,4,7,8.

In every one of the sixteen cases, τ(B3) has the identical rank, so the new extension kills the entire H3 over every field. In particular on A0 at u=0, deleting u retains H3 but has zero inclusion into A0, so the previous cone criterion offers no explanation. The terminal quotient does. Signed unit-pivot elimination gives field-independent ranks; as H3(A) is free of rank one, direct unit-pivot parent H3=0 certifies integral annihilation in these sixteen examples.

By contrast for A=[20,77,8,33,14,23,61], u=3, these ranks differ by one. The degree-one extension preserves H3 rank one with primitive inclusion. Six additional explicitly sampled marked boards with nonzero terminal defect likewise preserved H3, independently checked by the raw four-stack inclusion test. Thus the exact quotient detects actual survival as well as annihilation (not merely a sufficient certificate).

Rank replay: cycle image rank is rank([D_k;τ])-rank(D_k); boundary image rank is rank([forbidden D_(k+1);τ D_(k+1)])-rank(forbidden D_(k+1)). The latter is the rank of τ on the allowed-boundary kernel. The raw τ is defined on all faces, including forbidden ones, so cancellation is exact.

```js
function trank(R,k,W,u,mode){let B=new Map(),F=new Map(),S=new Map(),count=0,rB=0,rF=0,rS=0;function add(a,key,z){let x=(a.get(key)||0)+z;if(x)a.set(key,x);else a.delete(key)}function ins(M,a){for(let [i,v] of M){let x=a.get(i)||0;if(x)for(let [j,y] of v)add(a,j,-x*y)}if(!a.size)return 0;let p=[...a].find(([i,v])=>Math.abs(v)===1);if(!p)throw Error("nonunit");if(p[1]===-1)for(let [i,v] of a)a.set(i,-v);M.set(p[0],a);return 1}
function visit(w,mask){if(w.length===k+1){count++;let full=new Map(),forbid=new Map(),stack=new Map();for(let j=0;j<w.length;j++){let f=w.filter((_,i)=>i!==j),s=j%2?-1:1,key=f.join(",");add(full,"b"+key,s);let bad=f.some((x,i)=>i&&!(R[f[i-1]]>>x&1));if(bad){add(forbid,"b"+key,s);add(stack,"b"+key,s)}if(mode==="boundary"&&f.at(-1)===u){let p=f.slice(0,-1);for(let i=0;i<p.length;i++)add(stack,"t"+p.filter((_,z)=>z!==i).join(","),s*(i%2?-1:1))}}
if(mode==="cycle"){stack=new Map(full);if(w.at(-1)===u){let p=w.slice(0,-1);for(let i=0;i<p.length;i++)add(stack,"t"+p.filter((_,z)=>z!==i).join(","),i%2?-1:1)}}
rB+=ins(B,full);rF+=ins(F,forbid);rS+=ins(S,stack);return}
for(let y=0;y<R.length;y++)if(W>>y&1&&R[w.at(-1)]>>y&1&&!(mask>>y&1))visit([...w,y],mask|1<<y)}
for(let x=0;x<R.length;x++)if(W>>x&1)visit([x],1<<x);return [count,rB,rF,rS]}
for(const A of [[62,164,88,98,202,212,131,13],[110,164,88,98,139,212,146,13]]){
 let counts=[];
 for(let u=0;u<8;u++){let a=trank(A,3,255,u,"cycle"),b=trank(A,4,255,u,"boundary");
 if(a[3]-a[1]!==b[3]-b[2])throw Error("terminal gap");
 counts.push(a[3]-a[1])}console.log(counts);
}
let A=[20,77,8,33,14,23,61],u=3,a=trank(A,3,127,u,"cycle"),b=trank(A,4,127,u,"boundary");
if(a[3]-a[1]-b[3]+b[2]!==1)throw Error("survival");
```

## Three sampled archive lenses

- [Exact OCR weighting audit](https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8) clarifies what a scalar score projection actually loses. The quotient here retains the missing local information exactly.
- [Single-arc peeling and comb Gram](https://github.com/eliottcassidy2000/math/commit/ec3801938279a3228a391f4c28a636790a2ac8fd) keeps the named one-arc boundary before taking a marginal. Here a unique forbidden gap makes a path coefficient individually vanish.
- [Positive grading versus indefinite weights](https://github.com/eliottcassidy2000/math/commit/41ac5a38fc47ceeaeacee547d5bdd18a6f563b5b) suggests explicitly checking the hypothesis needed for a contraction; the terminal correction is that hypothesis here. No Jacobian theorem is inferred.

The [peer prefix-score single-return decoder](https://github.com/eliottcassidy2000/each-problem/commit/87b1babc5f59325a5269965aaf6551115d117c72) also separates identifying a cut from naming its actual arc. Here the outdegree identifies the one-port case but the terminal quotient determines its inclusion map.
