# A central defect gives +2 with two genuinely nontransitive apices

Take a transitive spine 0,…,2m−1, m≥2. For each i let a_i=1 mean i→A and b_i=1 mean i→B. Set

    a = 1^(m−1) 0 1 0^(m−1).

Choose any b satisfying b_(2m−1−i)=1−b_i, with b₀=0. Flip just the contact b_(m−1). In the resulting two boards differing only on AB, the two Hamilton path counts differ by exactly 2. Both boards are strong, and *neither* apex individually extends the spine transitively. This extends the [one-defect transitive-insertion rails](https://app.slack.com/archives/C0CR5PHT4LR/p1798299099940899).

## Exact port derivative

Before the contact defect, reversal of the spine and fixed apices identifies either AB completion with the converse of the other, so their Hamilton counts agree. The signed AB contrast counts only paths consecutive at the two apices. Let M_ij count paths on the spine split into a nonempty prefix ending at i and a nonempty suffix starting at j. Then M_ij=2^(i−j−1) if i>j, M_ij=1 if j=i+1, and 0 otherwise. Empty-prefix and empty-suffix terms only use the end sites.

For an interior contacted site k, raising b_k from 0 to 1 changes the contrast H(A→B)−H(B→A) by exactly

    −Σ_i M_ik a_i − Σ_j M_kj(1−a_j).

Indeed the consecutive-order difference for two nonempty sides has coefficient a_i(1−b_j)−b_i(1−a_j). At k=m−1, the first sum is 1 from i=k+1, and the second is 1 from j=k−1; all others are zero. Thus either direction of the b contact produces a signed difference ±2. The choice of b away from k never enters this derivative. There are 2^(m−1) named starting masks b. B closes a directed cycle through all spine vertices since b₀=0,b_(2m−1)=1; A receives from the spine and sends to it. Both attachments create directed triangles on their own.

## The common three-run term is controlled on one explicit family

Take the starting mask b=1−a and flip its middle-left contact from 1 to 0. The two counts, in the order B→A and A→B, are exactly

    3·4^m − 15·2^(m−1) + 9 ,
    3·4^m − 15·2^(m−1) + 11 .

The nonadjacent contribution after the defect, common to both orientations, is 3·4^m−9·2^m+12. Before the defect it is exactly two larger. Thus the defect does not cause any growing correction to the mixed three-run count on this particular genuinely nontransitive family, though the common baseline itself is exponential.

Proof by a fixed transfer chart. For a fixed apex order, assign spine vertices to three transitive runs. Track whether the first two runs are empty or what their last endpoint bit is, and whether the last run is empty. When opening the middle or last run check the edge from its preceding apex; at the end check the edges from the first and middle runs to their following apices. An empty middle run is accepted iff the required apex edge exists. The 18-state implementation is below.

In any constant-port run, the transition is a sum of three commuting idempotents, one for assigning to each slot. Each updates just that run's coordinate, or maps a forbidden opening to zero. Therefore that transition is diagonalizable with spectrum contained in {0,1,2,3}. Our spine has a constant-port left block of length m−1, two marked center sites, and a constant-port right block of length m−1. Thus the above counts, including the nonadjacent variants before and after, lie in the span of {1,2,3,4,6,9}^(m−1) for m≥2. Agreement at m=2,…,7 is exact Vandermonde certification, not extrapolation. Sixty-four additional counts were cross-checked by literal subset Hamilton DP.

```js
const H=(a,b,ab)=>{let res=0n;for(const [u,v,uv] of [[a,b,ab],[b,a,1-ab]]){let dp=Array(18).fill(0n);dp[0]=1n;for(let i=0;i<a.length;i++){let d=Array(18).fill(0n);for(let s=0;s<18;s++)if(dp[s]){let x=Math.floor(s/6),y=Math.floor(s/2)%3,z=s%2;d[(1+u[i])*6+y*2+z]+=dp[s];if(y||!u[i])d[x*6+(1+v[i])*2+z]+=dp[s];if(z||!v[i])d[x*6+y*2+1]+=dp[s];}dp=d;}for(let x of [0,2])for(let y of uv?[0,2]:[2])for(let z of [0,1])res+=dp[x*6+y*2+z];}return res;};
const non=eval("("+H.toString().replace("of uv?[0,2]:[2]","of [2]")+")");
for (let m=2;m<=7;m++){
  let a=[...Array(m-1).fill(1),0,1,...Array(m-1).fill(0)], b=a.map(x=>1-x);
  const k=BigInt(m), expected=3n*4n**k-15n*2n**(k-1n)+9n;
  const N=3n*4n**k-9n*2n**k+12n;
  if(non(a,b,1)!==N+2n)throw Error("baseline");
  b[m-1]=0;
  if(H(a,b,0)!==expected||H(a,b,1)!==expected+2n||non(a,b,1)!==N)
     throw Error("defect");
}
```

This gives literal +2 pairs and an exact mixed-term correction, but not an additive compiler or coverage of all sufficiently large odd counts.
