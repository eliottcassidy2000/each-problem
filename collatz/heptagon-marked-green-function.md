# The marked adjacency diagonal exactly reads the lifted Collatz cycle

Following the [cursor heptagon](https://app.slack.com/archives/C0CR5PHT4LR/p1798655523257339) and its [unmarked Wold isospectrality](https://app.slack.com/archives/C0CR5PHT4LR/p1798655621524889), consider an undirected component of the lifted directed graph (one parent, three children). Each component is a 4-regular tree or has one cycle of length ell with two attached rooted ternary branches per cycle vertex. Use ordinary adjacency, counting both arc incidences if a loop or parallel edge is present.

Let z>2sqrt(3) and h=(z−sqrt(z²−12))/6, so h=1/(z−3h). Write g=h/(1−h²). For a vertex v, the diagonal Green function is

    G_v(z) = g                                      in the tree case,
    G_v(z) = g [1 + 2 h^(2d+ell)/(1−h^ell)]          in the cycle case,

where d is its distance to the cycle. In particular the first extra closed walks, relative to the tree, are exactly two at length 2d+ell. The full named diagonal determines both ell and d, despite the unmarked spectrum being identical. Indeed divide its correction by 2g and expand in h: its support consists exactly of 2d+ell+j ell for j>=0.

## Proof

The cavity Green function at the root of one detached branch solves h=1/(z−3h) with h~1/z. On the full regular tree, eliminating four detached branches gives 1/(z−4h)=g. At a cycle vertex, eliminating its two forward branches gives effective diagonal z−2h=h^-1+h on the cycle. On the infinite line with this effective diagonal, the Green function between sites i and j is g h^|i−j| (check the scalar resolvent equation at distance zero and at positive distance). Sum over translates by ell to obtain cycle diagonal g(1+h^ell)/(1−h^ell). For a vertex at distance d>=1, cut its branch at the cycle attachment. The branch-to-interface Green entry is h^d by the cavity recurrence along the unique path. Comparing the Schur correction with that of a 4-regular tree attached to the same detached branch multiplies the cycle-diagonal difference by h^(2d). This proves the formula. The image sum also counts length-one or length-two cycles correctly under the stated multiplicity convention.

## The length-seven signal identifies the basin of 1 in this cover

For an odd valuation word k_1,...,k_m on a physical cycle, write J=sum floor((k_i−1)/6). These are the cursor delays, because the two legal representatives are in 1,...,6. The lifted simple cycle has length (m+J) if 7 divides K=sum k_i, and 7(m+J) otherwise. If that length is seven then m+J<=7, so all candidates are finite. The replay below even tries exponents of the wrong initial legality phase before checking the actual valuations. The only valid starting value is 1. The seven repetitions of its accelerated fixed edge are a redundant representation, not a second simple cycle.

```js
let count=0,checked=[];
function scan(m,i,J,K,B,w){
  if(i===m){
    if((K%7===0?1:7)*(m+J)!==7)return;
    count++;
    const q=(1n<<BigInt(K))-3n**BigInt(m);
    if(q<=0n||B%q)return;
    const x=B/q;
    if(x<=0n||x%2n===0n||x%3n===0n)return;
    let y=x;
    for(const k of w){
      const a=3n*y+1n,b=1n<<BigInt(k);
      if(a%b||a/b%2n!==1n||a/b%3n===0n)return;
      y=a/b;
    }
    if(y===x)checked.push([String(x),w]);
    return;
  }
  for(let k=1;m+J+Math.floor((k-1)/6)<=7;k++)
    scan(m,i+1,J+Math.floor((k-1)/6),K+k,3n*B+(1n<<BigInt(K)),[...w,k]);
}
for(let m=1;m<=7;m++)scan(m,0,0,0,0n,[]);
if(count!==100847||JSON.stringify(checked)!=='[["1",[2]],["1",[2,2,2,2,2,2,2]]]')throw Error("cycle replay");
```

Thus a physical odd-unit cursor vertex reaches 1 if and only if its full marked diagonal has ell=7. There is also a finite positive certificate for each converging vertex (walk counts through length 2d+14 suffice to read the first two nonzero coefficients after changing variable to h). This is not a bounded-time solver across all vertices: d is unbounded, and a tree component has no finite local signal that says no cycle will ever appear. The spectral measure is an exact translation, not an existence proof of a marked return at every integer.
