# S140: a mod-27 prefix-free reverse-growth certificate

Chronological receipt 511/5415, index 5156. Source: [S140 geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/SYNTHESIS.md). It proves 2^r unit-surviving predecessors at ordinary time 5r (shortcut 4r). The following finite-state weighted branching theorem improves the uniform exponent, not the sharp two-predecessor clock.

Let B_L(n) count distinct positive ancestors at exactly L inverse steps of a positive 3-unit n, all intermediate states 3-units, using either ordinary or shortcut Collatz.

**Theorem.** For every n not divisible by 3 and all L>=0,

 Ordinary: B_L(n) >= (1/10)(1.247)^L * w_o(n mod 9),
 Shortcut: B_L(n) >= (1/10)(1.303)^L * w_s(n mod 9),

where the weights, in residue order 1,2,4,5,7,8, are the following integer numerators divided by 100000:

 w_o=(100000,124700,79166,80192,64308,98720),
 w_s=(100000,130300,76436,76746,58899,99596).

Consequently both undirected components have exponential ball lower bounds with these rates, without assuming convergence. If an injective realization in R^d is uniformly separated by s>0, along these predecessor paths the maximum single-edge length through depth L is Omega(s lambda^(L/d)/L). For a uniformly separated realization in H^d of curvature -kappa (d>=2), if every edge is of length at most D, necessarily D >= log(lambda)/((d-1)sqrt(kappa)). These estimates are necessary, not realization theorems.

## Prefix code and exact rational certificate

At root n, select the two k in {1,...,6} with 2^k n mod 9 in {4,7}. (Powers of 2 cycle through all six units.) These produce y_k=(2^k n-1)/3 positive odd and not divisible by 3. The shortcut reverse route first doubles k-1 times then takes the inverse odd branch; its length k. In the ordinary graph first double k times then take the inverse odd branch; its length k+1. All intermediate vertices are units.

Let ell(k)=k or k+1 accordingly and K=max ell(k) for the two chosen k. Use these two routes and the all-doubling route of length K. They are prefix-free: the first inverse odd step occurs at different positions for each of the first two routes, and the third has no odd inversion through length K. Distinct routes cannot have the same extended ancestor at fixed depth because the forward map is deterministic. This argument holds even for roots on a cycle.

The child residues y_k mod9 depend only on n mod27, and the pure-doubling destination has residue 2^K n mod9. Thus it suffices to check 18 root residue classes in each graph. The exact discounted weight of the three routes is >= the parent's weight, with lambda as listed. Here is a reproducible integer certificate (no floating point):

```js
const units=[1,2,4,5,7,8];
for (const [ordinary,A,W] of [
 [false,1303n,[100000,130300,76436,76746,58899,99596]],
 [true,1247n,[100000,124700,79166,80192,64308,98720]]
]) {
 const B=1000n, Kmax=ordinary?7:6;
 let least;
 for (let n=1;n<27;n++) if(n%3) {
  const routes=[];
  for(let k=1;k<=6;k++) {
   const a=2**k*n-1;
   if(a%3===0 && a%9!==0)
    routes.push([k+(ordinary?1:0),units.indexOf((a/3)%9)]);
  }
  if(routes.length!==2) throw Error("unit sites");
  const K=routes[1][0];
  routes.push([K,units.indexOf((2**K*n)%9)]);
  const s=routes.reduce((s,[k,j])=>s+BigInt(W[j])*B**BigInt(k)*A**BigInt(Kmax-k),0n)
           -BigInt(W[units.indexOf(n%9)])*A**BigInt(Kmax);
  if(s<=0n)throw Error("certificate");
  if(least===undefined||s<least)least=s;
 }
 console.log(least.toString());
}
```

Outputs 15343988515938248029 and 486085683500275442236596. After dividing by A^Kmax and the common weight scale these are strictly positive slack. The weights were obtained by a numerical search, but the inequalities and theorem are certified by these exact integer checks.

For L<Kmax, B_L>=1 by pure doubling and (1/10)lambda^L max(w)<1. For L>=Kmax, use the three prefix branches and the inductive hypothesis at each remaining depth. Their disjoint endpoints give B_L>=sum_j B_(L-ell_j)(child_j)>= (1/10) lambda^L sum_j lambda^-ell_j w(child_j)>= (1/10)lambda^L w(n). No cross-lift independence is assumed: all possible actual n mod27 were checked uniformly. Distinct endpoints not at distinct depths suffice for ball growth.

For Euclidean packing, all B_L endpoints lie within distance L times the maximal used edge length from the root; disjoint balls of radius s/2 give the stated bound. In hyperbolic space the volume growth is exp((d-1)sqrt(kappa)R), so bounded edge lengths and disjoint balls force the curvature-dependent inequality by logarithms and letting L grow. This is the exact capacity analogue of the user's 80/2000 discrete projection question, not an argument that hyperbolic placement forces descent.

## Archive connections
* [S140 prefix clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S140.md) supplies the earlier fixed-clock pair.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) keeps the first incoming edge, enabling disjoint extension.
* [Hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) retain the physical duration.
* Peer [missing-leaf graft](https://app.slack.com/archives/C0CR5PHT4LR/p1798505926389869) similarly uses exact prefix structure, but our routes are actual Collatz inverse transitions, not iid symbols.

The rates are certified uniform lower bounds (not optimal). They certify inverse branching, not forward termination or an actual nontrivial positive orbit.
