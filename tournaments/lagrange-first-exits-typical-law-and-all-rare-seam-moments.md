# First exits give the typical Hamilton law; weighted early exits give every positive moment

Fix a tournament C on k named vertices, k positive. Attach $b_0\to\cdots\to b_{m-1}$ transitively. The default is base to core. An exit is an edge reversed to $u\to b_i$. Write H for the new Hamilton path count. This extends the [biased rare-seam mean](https://github.com/eliottcassidy2000/each-problem/commit/5d0356d185e245cd9efe9e48afba4d1c1df2bfae) and uses the marked [endpoint split](https://github.com/eliottcassidy2000/each-problem/commit/042087c724d6309d9e43432f47c0092fafe01efd).

## A physical register

For $U\subset C$ of size r, let $A_U$ count ordered path covers of C with either r or r+1 nonempty paths in which the first r paths have exactly U as their set of ends, in any order. An extra final path is unconstrained. Thus $A_\varnothing=H(C)$ and every $A_U>0$ by taking singletons at U followed by a path on the rest, if nonempty. For $r=1$ this is the unsigned end-split count.

Classify a Hamilton path by **exactly the exits it traverses**. They are an injection $f:U\to[0,m)$ from core marks to base positions, since no vertex repeats. Sort the r occupied positions. Let $g_0,\ldots,g_r$ be the numbers of unoccupied base sites before, between and after them, summing to $m-r$. The contribution from this f is at most
$$
 B_f=A_U\prod_{j=0}^r(j+1)^{g_j}.
$$
It is zero if f is unavailable. Otherwise take an ordered cover as above, allowing a free initial base run, and following each of its first r core paths with a base run starting at the specified exit position for its end. Each free base site may be assigned to the initial slot or any slot activated at a smaller index, then the sites in each run go in increasing order. This account is bijective except for checking base-to-core joins. If f is the entire reversal set **equality holds for that contribution**: an entry cannot traverse a used exit in reverse without revisiting vertices. Other contributions using proper subsets may still exist.

## Typical law

Suppose all edges are independent with probabilities $p_{u,m}$ constant along a given core row and $p_*=\max_u p_{u,m}\to0$. Write F for the first available index in each row, using m if absent; U is the set of present rows. With probability tending to one these finite first indices are distinct (for each pair the coincidence probability is at most $p_*$). On this event
$$
 H/B_F\longrightarrow 1\qquad\text{in probability}.
$$
In fact the ratio converges in every fixed finite positive absolute moment on the event, i.e. set the error to zero outside it.

To see this, condition on the first indices. Given F, the contribution of F loses at most a fraction $kp_*$ in expectation: the prescribed first exits cannot spoil an entry, earlier cells are default, and later cells still have their original probabilities. For competitors put $f(u)=m$ on omitted rows as well. The product form can be written
$$
 B_f=\frac{A_{\mathrm{dom}(f)}}{|\mathrm{dom}(f)|!}
 \prod_{i=0}^{m-1}(1+\#\{u:f(u)<i\}).
$$
The occupied sites account for the factorial. For every available f, $f(u)\ge F(u)$. Hence
$$
 B_f/B_F\le C_k (k/(k+1))^{\sum_u(f(u)-F(u))}.
$$
Indeed each missing active slot decreases the corresponding factor by at least that multiplicative amount. The sum over all nonnegative delays is bounded independently of m. Any competitor using a later finite cell has conditional probability at most $p_*$. Competitors merely omitting a mark pay at least the shortest distance of a present first mark from the right edge. That distance tends to infinity in probability: the chance of a first mark in the last L sites is at most $kLp_*$. This proves the claim, including the moment assertion by the uniform ratio bound.

For a common p this has three useful readings:

* **Exactly j uniformly chosen reversals, j fixed.** The same ratio result holds. With high probability the j base sites are distinct, mutually separated by a diverging distance and far from the right end. The geometric estimate kills all competing f, and a uniformly allocated F path has an unmarked site after the last reversal in every slot with probability tending to one by a union bound. Hence no entry is blocked. Therefore $\log H/m$ converges in distribution to
$$
 \int_0^1\log(1+N(t))\,dt
$$
where j independent uniform points on $[0,1]$ receive independent uniform core labels and N counts **distinct** labels by time t. In particular two exits from the same core site cannot open two slots.
* **$mp\to c<\infty$.** Same integral with independent rate-c Poisson processes per label, using only their first points. This follows directly from the independent geometric waiting times. If $c=0$ the limit is zero.
* **$mp\to\infty$, $p\to0$.** In distribution,
$$
 p(m\log(k+1)-\log H)\ \to\
 \sum_{j=0}^{k-1} \log((k+1)/(j+1))\,Z_j ,
$$
with independent exponentials $Z_j$ of rates $k-j$. Indeed the scaled first times converge jointly to independent rate-one exponentials, and these are the successive spacings of their order statistics. All rows occur with high probability.

## The moment equivalent, even for heterogeneous rates

For each fixed real $a>0$, uniformly along all such sequences with $p_*\to0$,
$$
 \mathbb E H^a\sim
 D_m=\sum_{U\subseteq C}
 \frac{r!\, A_U^a\, (r+1)^{am}\ \prod_{u\in U}p_{u,m}}
      {\prod_{j=1}^r((r+1)^a-j^a)},\qquad r=|U|.
$$

The typical ratio limit alone would **not** prove this. Here is the additional argument. For fixed U, sum $B_f^a$ over injections. There are $r!$ ways to assign the sorted sites. After taking out $(r+1)^{am}$, there is a factor $(r+1)^{-ar}$ and the remaining sum over $g_0,\ldots,g_{r-1}$ is geometric with ratios $((j+1)/(r+1))^a$. Extending to infinity gives exactly the coefficient above. The tail in which the largest exit index is at least L tends to zero uniformly after normalization as $L\to\infty$. This geometric tail statement holds for any fixed positive exponent, including 1.

First consider only injections with all positions below L, including the empty injection. Let $Y_f$ denote the actual contribution. For the lower bound use disjoint events that precisely the edges of f are reversed in this prefix. Each has probability $(1-O_{k,L}(p_*))\prod_{u\in U}p_{u,m}$ and on it the expected fraction lost from $B_f$ is at most $kp_*$ by the entry check. Thus the conditional a-th moment divided by $B_f^a$ tends to 1 uniformly (the ratio lies in $[0,1]$).

For the upper bound, group the prefix sum of contributions by the actual set P of reversed edges in that prefix. In each P the available f of largest cardinality dominate the others uniformly for fixed L: $B_f$ is between positive constants depending on k,L times $(r+1)^m$. When P itself is an injection there is just one largest choice. Otherwise each largest f requires at least one additional reversed edge to give P, so $\Pr(P)\le p_*\prod_{u\in U}p_{u,m}$. There are boundedly many such patterns for fixed L. Their total cost is $O_{k,L,a}(p_*)D_m$. This proves the matching truncated equivalent at scale $D_m$.

Finally, for $a\le1$ the a-th moment of the discarded sum is bounded by the sum of its individual moments, hence by the geometric tail at exponent a times $D_m$. For $a>1$, use the triangle inequality in $L^a$ and sum $B_f(\prod_{u\in U}p_{u,m})^{1/a}$ over the discarded injections, grouping by U. The geometric tail at exponent 1 makes this $o_L(1)D_m^{1/a}$ uniformly, since there are only $2^k$ choices of U. Take m to infinity and then L to infinity. This also treats p so small that the empty term dominates.

For $a=1$, summing $A_U$ at fixed r gives the two ordinary ordered path-cover counts $p_r(C)+p_{r+1}(C)$ with $p_0(C)=0$, recovering the rare-seam mean. For $a\ne1$ the marked coefficients are powered **before** summing. If $p_{u,m}=p\sim c e^{-\alpha m}$ with $c,\alpha>0$, the log moment divided by m tends to
$$
 \max_{0\le r\le k}\{a\log(r+1)-\alpha r\}.
$$
The switch between r and r+1 is at $\alpha=a\log((r+2)/(r+1))$. Both constants survive at a switch. The result is for fixed core size and is not an integer realization theorem.

## Exhaustive check

For the 38,150 labelled boards with $1\le k\le3$, $1\le m\le4$, the following tests 674,607 available exit matchings including empty ones. It enumerates actual Hamilton paths separately, checks the upper bound and checks equality when the reversal set equals f. The limiting arguments above are analytic.

```js
function check(k,m,t){
 const n=k+m,b=new Array(n).fill(0),A=Array(1<<k).fill(0);
 let j=0;
 for(let u=0;u<k;u++)for(let v=0;v<u;v++)if(t>>j++&1)b[u]|=1<<v;else b[v]|=1<<u;
 for(let i=0;i<m;i++)for(let z=i+1;z<m;z++)b[k+i]|=1<<(k+z);
 function cover(used,ends,last){
  if(used==(1<<k)-1){A[ends]++;A[ends|1<<last]++;return}
  for(let u=0;u<k;u++)if(!(used>>u&1)){
   if(last<0||b[last]>>u&1)cover(used|1<<u,ends,u)
   if(last>=0)cover(used|1<<u,ends|1<<last,u)
  }
 }
 cover(0,0,-1)
 let count=0;
 for(let rev=0;rev<2**(m*k);rev++){
  for(let u=0;u<k;u++) for(let i=0;i<m;i++){
    b[u]&=~(1<<(k+i)); b[k+i]&=~(1<<u);
    if(rev>>(i*k+u)&1)b[u]|=1<<(k+i);else b[k+i]|=1<<u
  }
  let exact=new Map(),hi=new Map(),N=1<<n;
  function walk(mask,u,exits){
    if(mask==N-1){exact.set(exits,(exact.get(exits)||0)+1);return}
    for(let v=0;v<n;v++)if(!(mask>>v&1)&&(u<0||b[u]>>v&1)){
      let x=u>=0&&u<k&&v>=k?1<<((v-k)*k+u):0;
      walk(mask|1<<v,v,exits|x)
    }
  }
  walk(0,-1,0);
  function choose(i,U,e,w,r){
   if(i==m){hi.set(e,w*A[U]);return}
   choose(i+1,U,e,w*(r+1),r);
   for(let u=0;u<k;u++)if((rev>>(i*k+u)&1)&&!(U>>u&1))
    choose(i+1,U|1<<u,e|1<<(i*k+u),w,r+1)
  }
  choose(0,0,0,1,0);
  for(let [e,y] of exact)if(!(y<=hi.get(e)))throw Error('upper');
  for(let [e,z] of hi){
    if(rev===e&&z!==exact.get(e))throw Error('full');
    count++
  }
 }
 return count
}
let boards=0,cases=0;
for(let k=1;k<=3;k++)for(let m=1;m<=4;m++)for(let t=0;t<2**(k*(k-1)/2);t++){cases+=check(k,m,t);boards+=2**(k*m)}
console.log(boards,cases)
```
