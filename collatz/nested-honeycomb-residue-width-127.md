# Nested ordinary Collatz honeycombs at a 1.27 wire base

This answers the [nested inverse-tree layout question](https://github.com/eliottcassidy2000/each-problem/commit/f920d08e62f2f43e6310dfc89569ea3f90fc5871) using the named ternary prefix, not the full binary envelope. The elementary inverse transformation is classical; see [Applegate and Lagarias's backward-tree setup](https://websites.umich.edu/lagarias/doc/3x%2B1bound.pdf#page=5) for the generally different shortcut clock. The bound below counts **ordinary** map steps, with 3x+1 and halving each counted as one. No priority claim for the population bound is needed. No Collatz convergence inference is made.

## 1. A finite certificate of an infinite ordinary-step population bound

From a positive odd unit x (unit means 3∤x), let e be the number of inverse doubling steps preceding the next inverse odd step. The next odd ancestor is y=(2^e x−1)/3. Allowed e=e0+2j, j≥0, where e0=2 for x≡1 mod3 and e0=1 for x≡2 mod3. The ordinary cost is e+1. A nonunit next root can only double thereafter. For z=100/127 define an operator on functions of live odd roots by

    (Kf)(x) = Σ_(j≥0, 3∤y_j) z^(e0+2j+1) f(y_j).
    v(0)=0, v(1)=z, v(2)=1 mod3.

The finite certificate is K^10 v≤0.987 v everywhere. To evaluate K^k v exactly as a rational series, the next buffer needs roots mod 3^(k+1). If the previous buffer reads y mod 3^k, form a=2^e x mod 3^(k+1), with a≡1 mod3, and y mod 3^k=(a−1)/3. As e increases by two, a advances around the orbit of multiplication by 4 on numbers 1 mod3, of length 3^k. The latter follows from v₃(4^(3^j)−1)=1+j by cubing, so the period contains every such number. For one orbit a_j, compute the weighted suffix sums by g_j=f((a_j−1)/3)+z²g_(j+1), with cyclic indices. Seed g_0 by taking the first 80 terms and adding a certified upper bound for the rest, then propagate backward to recover all other g_j. The replay below uses scaled integer *upper* bounds throughout.

Positivity and the certificate bound K^(10h+r)v by 0.987^h K^r v for 0≤r<10 (or use K^rv≤C_r v and apply K^(10h)). Thus the total weighted mass of all finite live odd histories is bounded uniformly in the initial odd unit. Since v≥z on live roots, this gives a uniform total mass even without the endpoint weight. Extending any such history by a terminal run of doublings costs at most 1/(1−z). Extending by doublings then one inverse odd edge to a nonunit, then terminal doublings, costs at most z/(1−z)², by summing all possible costs and forgetting divisibility. An initial even value is handled by the same crude first-run bound. A root divisible by 3 has only the doubling chain. Thus, with W_t the number of actual depth-t ancestors,

    sup_root Σ_(t≥0) W_t z^t < ∞,   hence W_t=O((127/100)^t).

For nonperiodic roots the inverse ancestor graph is a tree and each valid history gives a distinct vertex. The upper bound on histories remains true even when a periodic root is treated as an unfolded path tree.

### Ceiling-arithmetic certificate

Every entry is an upper bound in units of 10^−7. The suffix after 80 terms costs <1 unit: the previous buffer is bounded by 100 scaled units of value 1, and z<4/5 gives 100(4/5)^160/(1−(4/5)^2)<10^−7. The latter bound is checked with integers. Single-orbit recovery is checked at each level.

```javascript
const S=10000000n, P=100n, D=127n;
const up=(a,b)=>(a+b-1n)/b;
const q=up(P*P*S,D*D);
if(100n*S*4n**160n*25n>=9n*5n**160n)throw Error("tail");
let v=[0n,up(P*S,D),S],M1=0n,M2=0n;
for(let k=1;k<=10;k++){
  const m=3**k,n=3*m, orbit=[], g=Array(m);
  let a=1;
  for(let j=0;j<m;j++,a=4*a%n)orbit.push((a-1)/3);
  if(a!==1||new Set(orbit).size!==m||v.some(x=>x>=100n*S))throw Error("orbit");
  let value=1n;
  for(let j=79;j>=0;j--)value=v[orbit[j%m]]+up(q*value,S);
  g[orbit[0]]=value;
  for(let j=m-1;j>=1;j--){value=v[orbit[j]]+up(q*value,S);g[orbit[j]]=value;}
  const out=Array(n).fill(0n); M1=0n; M2=0n;
  for(let x=1;x<n;x++)if(x%3){
    const e=x%3===1?2:1, e1=BigInt(e+1),a=(x*(1<<e))%n;
    const f=up(g[(a-1)/3]*P**e1,D**e1);out[x]=f;
    if(e===2&&f>M1)M1=f;
    if(e===1&&f>M2)M2=f;
  }
  v=out;
}
if(M1!==7770007n||M2!==9867909n||
   1000n*M1*D>987n*S*P||1000n*M2>987n*S)throw Error("ten-stop certificate");
```

## 2. Width-adaptive, nested routing

At level t order only the actual vertices of this tree, in inherited ordered-child order, and put parent j at x=4j+2. Every parent has at least its doubling child. Send its first (or only) wire to x_s=4j+1 and, if present, its second to x_s=4j+3. Give child number k destination x_d=4k+2. Because every earlier parent has a child, j≤k (strict for the second child), so all x_s<x_d. Source and destination orders agree. Make the strip W_(t+1)+1 rows tall and shift the wires rightmost first, each on a separate fresh row, as in the peer's construction. Every moving wire avoids all earlier wires to its right and all not-yet-moved wires to its left. The maximum square path length is at most 5W_(t+1)+2. The brick-wall pair lift of the peer's construction therefore bounds each honeycomb path by 10W_(t+1)+5. The strips are defined once and never rearranged.

Through depth d the box width and height are O((127/100)^d), and the total used wire sites are O((127/100)^(2d)) (base 1.6129), replacing the 4^d full binary budget. This follows by summing W_(t+1) times the worst wire length in its strip. Auxiliary lattice sites are not arithmetic labels.

There is also an obstruction to any uniform radius much smaller than actual width: every depth-d vertex has an infinite all-doubling continuation, disjoint from the others in a nonperiodic inverse tree. Any containing square must offer a separate boundary exit for each ray. A square of radius R has O(R) boundary vertices in the brick wall, so the radius containing the whole level is Ω(W_d). This is an infinite nested-layout constraint; one cannot apply it to a finite nonnested drawing with no continuation requirement. It does not imply the stated upper exponent is optimal.

Archive lenses: [Fibonacci tiling schedules](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74) give the free no-consecutive-odd envelope, before the ternary residue test. The [height-marked compactification](https://github.com/eliottcassidy2000/math/commit/3e797b779d16eb40e80ad01ccb222ab109137e1e) separates arithmetic height from the drawing's coordinate. The [two-erasure tetrahedral layers](https://github.com/eliottcassidy2000/math/commit/c58ec4d99c7968904399470d355db54490842c25) retain actual surviving layer labels, analogous to compressing only occupied wire lanes. The [peer's origin-sensitive entropy tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798326557195869) likewise avoids treating the ternary prefix as fresh; the ten-stop certificate carries the exact evolving residue instead of multiplying identical worst-case local actions.
