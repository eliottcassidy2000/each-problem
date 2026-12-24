# Every nonnegative integer return weight keeps the S268 bins

In the [same four-cell family](https://github.com/eliottcassidy2000/each-problem/commit/1035037192355a3f3154505aefadea10fccc8ce6), fix a length N and one integer w≥0. The scalar H+wM distinguishes all feasible pair histograms. In particular every number of singleton guards (weight w=2^p) works arithmetically; this is not a tournament realization claim for arbitrary w.

For N≥171, the [dyadic lattice and Yu proof](https://github.com/eliottcassidy2000/each-problem/commit/1e7a7cd8b7bc85bc5f3073375132d104bcc28ee9) proves the stronger statement that all H are distinct modulo 2^(3N), regardless of w, and every M is zero in that modulus. Across the remaining 413,355 bins the following replay finds exactly one residue collision, between the two constant histograms at N=2. Both H and M are strictly larger on the all-zero word than on the all-one word, so their difference has the same sign for every nonnegative w. This covers every length and weight with no real-valued interpolation.

```js
let bins=0, collisions=[];
for(let N=1;N<=170;N++){
  const seen=new Map(),mask=(1n<<BigInt(3*N))-1n;
  for(let k=0;2*k<=N;k++)for(let x=0;x+2*k<=N;x++){
    const y=N-x-2*k;if(k===0&&x&&y)continue;
    const H=215n**BigInt(x)*201n**BigInt(y)*43855n**BigInt(k);
    const id=H&mask, prev=seen.get(id);
    if(prev)collisions.push([N,...prev,x,y,k]);
    seen.set(id,[x,y,k]);bins++;
  }
}
if(bins!==413355||JSON.stringify(collisions)!=="[[2,0,2,0,2,0,0]]")throw Error("collision class");
```

[Ramanujan's simpler ternary proof](https://github.com/eliottcassidy2000/math/blob/61aafbd13050c594d705155f27bab4d9a8797e3a/research/ramanujan-tournament-strong-ca-zero-padding-scalar-separation.md) settles w=1 without computation. Its leading-unit argument also works for w≠−1 mod 3. The dyadic certificate here handles the cancelling class too.
