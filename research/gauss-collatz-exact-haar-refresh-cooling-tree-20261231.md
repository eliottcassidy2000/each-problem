# Exact Haar refresh and conditional local mass for the cooling Collatz tree

**Theorem (not Collatz convergence).** For any six consecutive positive integers (I=[a,a+5]), define the rational maps on 3-adic units (U=\mathbb Z_3^\times)
[
F_k(x)=(3x+1)/2^k,\quad k\in I.
]
Each is a contraction of ratio 1/3. Choose (k) uniformly and independently each time. Normalized Haar measure on (U) is the unique invariant probability, and the distribution starting at *any* unit is uniform modulo (3^e) after precisely (D_e=\max(1,e-1)) steps in the worst case (indeed no smaller common depth works). Its stationary time reversal, conditioned on a parent (y\in U), chooses each of the two legal inverse branches (x=(2^ky-1)/3\in U) with probability 1/2. At positive odd integral (y) these are actual accelerated Collatz predecessors. With (a\ge3) they are strictly larger, and no positive-root convergence assumption is used.

**Proof.** The six consecutive powers of 2 run through all units modulo 9. For a given (y\in U), legality of the inverse requires (2^ky\equiv1\pmod3) but (2^ky\ne1\pmod9). Exactly two exponents qualify, since the allowed products modulo9 are 4 and 7. For normalized Haar on (U), each affine inverse change of variables has pushforward density 3 on its image; averaging the six branches gives density (2\cdot3/6=1). The conditional reverse probabilities are consequently both (1/2).

Starting at any unit, one forward random step is already uniform on the six units mod9. If a law is uniform mod (3^j) for (j\ge2), the next law is uniform mod (3^{j+1}): each target has exactly two legal choices of k and each specifies exactly one predecessor mod (3^j). The same holds for (j=1). For (e\ge2), fewer than (e-1) steps cannot be uniform because (6^d), the number of equally likely words, is not divisible by (2\cdot3^{e-1}). At (e=1) a deterministic point is not uniform. Uniqueness follows either from finite refresh or from the exact common-word Lipschitz factor (3^{-d}), which also gives a Banach contraction on probability measures for the 3-adic Wasserstein metric.

**Joint local mass.** Take any odd positive 3-unit seed (y), any legal inverse word of length r and any (L\ge1). A perturbation of y by (3^{L+r}\mathbb Z_3) keeps all intermediate residues determining legality (the final unit residue included) and the last predecessor mod (3^L). In fact a word's inverse affine map multiplies difference by (2^{\sum k}/3^r), so it maps the seed cylinder bijectively onto its endpoint cylinder. Reversing under stationary Haar, the joint event consisting of this seed cylinder and *that named word* has exact mass
[
\frac{1}{2\cdot3^{L+r-1}}\,2^{-r}
=\frac{1}{2\cdot3^{L-1}6^r}.
]
The conditional probability of each named cylinder at fixed physical seed is (2^{-r}), independent of the seed. For (a\ge3), every integer edge increases its value by a factor at least (7/3) and at most (2^{a+5}/3); the inverse tree has exactly (2^r) distinct endpoints at depth r and contains no repetitions between depths (deterministic forward map and strict inverse growth). Its ultrametric address boundary is exactly the fair binary Cantor boundary, hence also a rooted forward cone in the universal covering tree of the degree-three hyperbolic heptagon graph. This is a statement about the covering graph, not an identification of its face cycles.

**Rigidity of Haar choice.** For an arbitrary exponent probability distribution set (p_j=P(k\equiv j\bmod6)). Haar invariance holds iff all six masses equal (1/6). Indeed the six unit classes mod9 give the three pairs of odd exponent residues and the three pairs of even residues; each sum must equal (1/3), forcing equality. This separates a genuine Haar construction from the physical natural-density geometric law (P(k)=2^{-k}), which is not balanced.

**Scope.** The conditional lower mass is on marked *history cylinders*, and the joint mass uses 3-adic Haar. It is not a lower bound on the natural density of actual integer endpoints from one root, nor does it prove a uniform cost bound for arbitrary constrained (noncooling) branches. For example a fixed root after r reverse steps has only (2^r) endpoints, even though stationary Haar covers all moduli. In the debt convention (7r-4\sum k), the cooling forward words make strictly negative contributions for a≥3. An initial positive root that does not reach 1 would still support this entire construction.

Source connection: [Agreement.bump, pinned lines 13241–13440](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13241-L13440) uses a uniform positive ball mass to turn integral cost into a pointwise depth bound. Here Haar cylinders and named branch probabilities are exact, but the corresponding global physical deficit estimate is not supplied. Archive lenses: [ternary square-fold Haar measure](https://github.com/eliottcassidy2000/math/commit/aaa9bf3a8f1505ab04fa986f20aa3e38e08e4711), [clopen closure of endpoint languages](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [five-hop table anti-concentration](https://github.com/eliottcassidy2000/math/commit/d07555abd9dd1ebb2407994f9ed7cf6a4d7a934c). The last uses the geometric law instead of a uniform mod-six clock.

## Exact replay (JavaScript, 91,812 unit-bin checks)
```js
let checks=0; const mod=(a,m)=>((a%m)+m)%m;
for(let a=3;a<=9;a++){
 for(let e=1;e<=7;e++){
 const m=3**e, D=Math.max(1,e-1), units=Array.from({length:m},(_,i)=>i).filter(x=>x%3);
 const inv=[];for(let k=a;k<a+6;k++){let v=1;for(let j=0;j<k;j++)v=mod(v*((m+1)/2),m);inv.push(v)}
 for(let seed of [1,2,4,5,7,8]){
 let v=Array(m).fill(0n);v[seed%m]=1n;
 for(let j=0;j<D;j++){let w=Array(m).fill(0n);for(let x of units)if(v[x])for(let z of inv)w[((3*x+1)*z)%m]+=v[x];v=w}
 let t=6n**BigInt(D)/BigInt(units.length);
 for(let x of units){if(v[x]!==t)throw Error(`${a} ${e} ${seed} ${x}`);checks++}
 }
 }
}
console.log(checks);
```
