# Planar Keller maps: two-grade rigidity and a genuine degree-two feedback obstruction

## Source, actual starting map, and scope

Following Eliott's Jan 1 request to connect the planar Jacobian problem to the higher-dimensional counterexamples and Moore degree branching, read the pinned [explicit cubic homogeneous reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md) and its [actual 24 components](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/cubic_map.txt). Independently expanded the 3-variable starting determinant as a sparse integer polynomial: its sole coefficient is the constant −2. Direct exact dyadic rational substitution at the three displayed points gives (−1/4,0,0) each time. This verifies that specific starting algebraic identity and collision, not the whole reduction's nilpotency index or a claim about every counterexample.

The earlier [planar nilpotent-Jacobian shear theorem](https://github.com/eliottcassidy2000/each-problem/commit/e5f2db0ce5bdca2e01c52cc87ea288e704900892) proves that if JH is nilpotent for an arbitrary polynomial H in dimension two over a characteristic-zero field K, H=c+u f(l), l(u)=0, and Id+H has an explicit polynomial inverse. The proof uses a stream potential and an elementary rational Burgers direction lemma. It also closes the sum-free grade sector of general normalized Keller maps. We now close the first genuine grade resonance, and separately transfer the nilpotent result to actual feedback rings in higher dimensions. Neither theorem asserts the unrestricted planar conjecture.

## 1. Every planar Keller map with at most TWO nonlinear homogeneous degrees is a shear

Normalize by invertible affine transformations to F=Id+H, H(0)=JH(0)=0. The normalized identity is tr JH + det JH = 0. Suppose H has at most two distinct nonlinear homogeneous degrees d<e, d≥2.

If derivative grades d−1,e−1 are sum-free, trace and determinant vanish separately by disjoint degree supports and the preceding theorem applies. The only possible resonance for two positive grades is e−1=2(d−1), i.e. e=2d−1. Write H_d=(P,Q), H_e=(R,S). Homogeneous coefficient comparison gives
    tr JH_d=0,
    tr JH_e+det JH_d=0,
    det JH_e=0,
    det(JH_d+JH_e)−det JH_d−det JH_e=0.
The degrees are d−1, 2d−2, 4d−4 and 3d−3 respectively.

Two nonzero homogeneous forms R,S of the same degree with zero Jacobian bracket are proportional: writing them as x^e r(y/x), x^e s(y/x), their bracket vanishes iff r s'−r' s=0. Thus after a simultaneous invertible linear conjugation, H_e=(0,h) for a nonzero homogeneous h. The mixed determinant equation becomes J(P,h)=0.

If P=0, tr JH_d=0 forces Q_y=0, so Q=q x^d. Then det JH_d=0 and the middle equation forces h_y=0. The entire map is a shear.

If P≠0, use the homogeneous dependency lemma: for homogeneous binary forms P,h of degrees d,e=2d−1, J(P,h)=0 implies h^d/P^e is constant in the rational function field. This follows from the same dehomogenization (d P h'−e P' h=0 in one variable). Over an algebraic closure, unique factorization and gcd(d,e)=1 now force P=A l^d, h=B l^e with l=αx+βy linear and A,B nonzero. The following contradiction can be made over that closure, so is also valid over K.

* If β=0, absorb α into the constants. Divergence zero gives Q=−dA x^(d−1)y+C x^d. Then det JH_d=−d² A² x^(2d−2), whereas tr JH_e=h_y=0. Contradiction.
* If β≠0, divergence zero integrates to Q=−Aα/β l^d+C x^d. The determinant is −d²ACβ x^(d−1) l^(d−1), while tr JH_e=eBβ l^(2d−2). The middle equation reduces after cancellation to eB l^(d−1)=d²AC x^(d−1). Since β≠0 and B≠0 this is impossible, even when C=0.

Thus P must vanish; the resonant two-grade case is a shear as claimed. The original inverse descends to K since the normalized formal inverse over K is unique and agrees with the polynomial inverse over the closure.

**Consequence:** every genuine planar Keller counterexample, in any normalized affine coordinate frame, must have at least THREE distinct nonlinear homogeneous degrees, AND a grade resonance. The first degree 2→3 transition here is not total polynomial degree or generic sheet number: it counts the number of interacting homogeneous pieces. Even the first permitted resonance by itself cannot produce nonnilpotence. This covers all normalized degree≤3 planar Keller maps and all two-grade pairs, no matter how high their degrees. It does not cover arbitrary maps with three or more grades. Compositions of nonlinear triangular shears show that several interacting grades can occur in perfectly invertible maps.

## 2. Exact internal branching gate for unipotent polynomial maps

Let F=Id+H be a polynomial map in n variables over a characteristic-zero field, with JH nilpotent over the rational function field. In particular this holds for a homogeneous nonlinear Keller map by scaling: det(I+t JH)=1 identically in t. Define the **directed off-diagonal dependency graph** with arc i→j, i≠j, if H_i depends on x_j. Self derivatives are explicitly kept as diagonal entries, not counted as graph edges.

Suppose every strongly connected component of this graph is a singleton or a directed simple cycle. Equivalently, no nontrivial component has internal outdegree >1. Then F is a polynomial automorphism.

Order strongly connected components so the map is block triangular with already solved variables as external parameters. Every diagonal block of JH is nilpotent. Over the fraction field K of the polynomial ring of earlier variables, a singleton block is a translation; a two-variable block has a nilpotent planar Jacobian, so the cited shear theorem applies even when its H is inhomogeneous in those two variables.

Consider a ring of size m≥3. Each row depends internally only on x_i and x_(i+1) cyclically. Put a_i=∂H_i/∂x_i, b_i=∂H_i/∂x_(i+1). By definition every b_i is a nonzero polynomial. Its characteristic determinant is
    det(tI−JH_block)=prod_i(t−a_i)−prod_i b_i.
Nilpotence thus gives prod_i(t−a_i)=t^m+prod_i b_i. Every a_i is nonzero (the constant product b_i is nonzero), and every a_i^m is the same nonzero polynomial. All ratios a_i/a_j are mth roots of unity; after extending the parameter field to contain those roots, the ratios are constants in the internal variables. But a_i has internal support only in {x_i,x_(i+1)}. The intersection of these support sets is empty for m≥3, so every a_i is independent of all internal variables. Now prod_i b_i is independent of the internal variables; in K[x_1,...,x_m] that means the nonzero factors b_i are units too, hence all b_i independent of them. Thus the block H is affine-linear in its own variables. Its F block has determinant one, so is invertible.

In fact over a real coefficient field evaluated at real variables, such a nontrivial ring of length m≥3 cannot occur: tr(JH_block²)=Σ a_i²=0 because no off-diagonal pair is reciprocal. This forces all a_i=0 and then the nonzero product b_i contradicts nilpotence. The complex case allows nilpotent linear feedback but not nonlinear obstruction.

To justify the inverse over the polynomial parameter ring rather than just K: for each block let R be that ring. Its own-coordinate constant term and linear part have entries in R, and its linear part has determinant one because the block Jacobian determinant is one identically. Normalize in R to identity linear part. The formal inverse coefficients obtained recursively by homogeneous degree lie in R. Over K the inverse is already proved polynomial; uniqueness of the formal inverse shows it terminates over R as well. Solve successively to get a global polynomial inverse.

**Consequence:** a noninvertible unipotent map must have a component with internal outdegree≥2 (and thus a vertex of total directed internal valence≥3, counting incoming plus outgoing). This is a literal branching obstruction analogous to a degree-two ring versus a degree-three network. It is NOT the statement that underlying undirected maximum degree two suffices: reciprocal arcs and extra self derivatives matter. It is invariant only under the stipulated coordinate chart. Similarly if the constant linear span of the values of H has dimension≤2, conjugate it into the first two coordinates, regard all others as parameters, and apply the same planar nilpotent proof and polynomial-parameter argument. So cubic-homogeneous reduction to a nonlinear image space of dimension at most two cannot retain a counterexample.

### The actual 24-variable support

Parsing the pinned actual cubic_map.txt yields one strongly connected component of size 23 (coordinates 1..23) and one singleton (24). There are 96 distinct directed off-diagonal dependencies. Within the size-23 component, row internal outdegrees are
    4,7,9,3,2,1,2,1,3,2,4,2,5,2,1,1,1,7,9,4,4,3,2.
So the actual construction is NOT a ring of one-successor blocks. Its passive homogenizing coordinate is not an independent feedback branch. The original 3-variable map has full directed dependency on all three variables (underlying simple triangle); this is a particularly important guard against the naive inference that ambient Moore degree or just the displayed number of vertices detects the obstruction.

## 3. Replay and research direction

The two-grade proof is all-order. Independent coefficient replay using ternary coefficients {-1,0,1} in each binary homogeneous coordinate: after discarding pairs failing the lowest divergence and highest determinant equations, there were 9×321=2,889 remaining candidate pairs for d=2,e=3, and 27×2913=78,651 for d=3,e=5. Precisely 17 and 34 satisfy all Keller equations, including respectively 8 and 16 with both grades nonzero. Every one has separately vanishing trace and determinant of JH. The replay below uses exact integer arithmetic.

```js
function dx(f){let d=f.length-1;return f.slice(0,-1).map((v,i)=>v*(d-i))}
function dy(f){return f.slice(1).map((v,i)=>v*(i+1))}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function sum(a,b,k=1){return a.map((v,i)=>v+k*b[i])}
function det(P,Q){return sum(mul(dx(P),dy(Q)),mul(dy(P),dx(Q)),-1)}
function trace(P,Q){return sum(dx(P),dy(Q))}
function zero(a){return a.every(x=>x===0)}
function* arrays(n){for(let m=0;m<3**n;m++){let t=m,a=[];for(let i=0;i<n;i++){a.push(t%3-1);t=Math.floor(t/3)}yield a}}
for(let d=2;d<=3;d++){
 let lo=[],hi=[];
 for(const a of arrays(2*(d+1))){let P=a.slice(0,d+1),Q=a.slice(d+1);if(zero(trace(P,Q)))lo.push([P,Q])}
 for(const a of arrays(4*d)){let R=a.slice(0,2*d),S=a.slice(2*d);if(zero(det(R,S)))hi.push([R,S])}
 let count=0,two=0;
 for(const [P,Q] of lo)for(const [R,S] of hi){
  if(!zero(sum(trace(R,S),det(P,Q))))continue;
  let mix=sum(sum(mul(dx(P),dy(S)),mul(dx(R),dy(Q))),sum(mul(dy(P),dx(S)),mul(dy(R),dx(Q))),-1);
  if(!zero(mix))continue;
  count++;if(!zero(trace(R,S))||!zero(det(P,Q)))throw Error("not nilpotent");
  if(!(zero(P)&&zero(Q))&&!(zero(R)&&zero(S)))two++;
 }console.log(d,lo.length,hi.length,count,two)
}
```

Three archive lenses: [sum-free degree gate and rational Burgers](https://github.com/eliottcassidy2000/each-problem/commit/e5f2db0ce5bdca2e01c52cc87ea288e704900892), [physical comparison transport and one degree-three shortcut](https://github.com/eliottcassidy2000/each-problem/commit/6cbe7d357c960c0b8b44ef3d5bf2354af7b85a5f), [all affine planar slices of the supplied counterexample](https://github.com/eliottcassidy2000/each-problem/commit/435e5b043b47f21b05f47d9dd2b97424a77ebd3e). Hardy's contemporaneous [tangent-sweep obstruction](https://github.com/eliottcassidy2000/each-problem/commit/dc467e9a5723e6e84f7f4ac936f39157c2109b6d) addresses a different geometric class. The next planar target is a connected three-grade resonance graph: highest-degree rank-one direction remains available, but the mixed determinant equations can now cancel against one another. This is the genuine degree-three interaction to price. Arbitrary bivariate Keller maps remain beyond this argument.
