# Full-type feedback cutoff for strong tournaments

Transfer 356/5415 (chronological index 5001, S156). Source: [S156 bounded feedback cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md). The old bound used a median and retained only half of a type. We retain the whole type.

## Theorem
Let T be a strongly connected tournament of order at least three, S a feedback vertex set of size k, and C a class of t>=1 vertices in the transitive complement B having identical orientations towards every vertex of S. Then H(T)>=2^t+1, where H counts directed Hamilton paths. Consequently H(T)<=X implies |B|<=2^k floor(log_2(X-1)). The type exponent is sharp.

## Proof
Write O for the vertices of S beaten by C, and I=S\O. We construct one directed path P, disjoint from C, whose initial vertex is beaten by all C and whose terminal vertex beats all C.

If O and I are nonempty, strong connectivity supplies a directed path from O to I. Truncate at its first I vertex and begin at the last O vertex before that. All internal vertices belong to B, whose order increases along the path. Neither the first nor the last internal vertex can belong to C: an O vertex loses to every C and an I vertex beats every C. Delete all internal C vertices, keeping the other internal vertices in their increasing order. The first and last edges are unchanged, and every shortcut inside B is forward. A path with no internal vertices needs no modification.

If O is empty, choose the last C vertex in the B order. Follow a path from it to S, stopping at the first S vertex s. The intervening B vertices strictly increase, and there is at least one because C loses to all S. Its final internal vertex w is after all C; take P=(w,s). If I is empty, reverse the argument: choose the first C vertex and a path from S to it; start at the last S vertex s, take the first subsequent B vertex w, which is before all C, and use P=(s,w).

For each subset R of C, the increasing list of R followed by P followed by the increasing list of C\R is a directed Hamilton path of T[C union V(P)]. These 2^t paths are distinct even with an empty flank, because P is nonempty. Redei's parity theorem makes the total odd, hence at least 2^t+1. Every directed Hamilton path in an induced subtournament extends to T by inserting each remaining vertex in a valid position; fixing a deterministic insertion rule is injective because deleting the inserted labels recovers the original path. This proves the claimed inequality. There are at most 2^k classes. Sharpness: a directed triangle with one vertex replaced by a transitive t-chain has exactly 2^t+1 Hamilton paths (2^t ways to split the chain around the consecutive other two vertices, plus the reverse shore ordering with the entire chain between them).

This halves the archival finite cutoff. For fixed k, the base type words have length at most 2^k log_2(X-1), so the number of words is O_k(X^(k 2^k)); the apex tournament contributes a constant factor. This is a bounded-feedback search, not a proof of density or of a conjecture about arbitrary Hamilton values.

## Replay
Enumerate k=1,2 with m=1..5, and k=3 with m=1..3. For each apex orientation and base type word form its tournament. Check strongness by reachability from vertex 0 in both orientations; for strong boards use subset endpoint DP for H. The exhaustive counts are 7462 codes, 4315 strong boards, and zero failures of H>=2^maxType+1.

```js
let total=0,strong=0;
for(let k=1;k<=3;k++)for(let m=1;m<=(k===3?3:5);m++)
for(let a=0;a<2**(k*(k-1)/2);a++)for(let word=0;word<(2**k)**m;word++){
let n=k+m,A=Array.from({length:n},()=>Array(n).fill(0)),b=0,q=word,ct=Array(2**k).fill(0);
function arc(i,j,v){A[i][j]=v;A[j][i]=1-v}
for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)arc(i,j,(a>>b++)&1);
for(let i=k;i<n;i++)for(let j=i+1;j<n;j++)arc(i,j,1);
for(let j=k;j<n;j++){let x=q%(2**k);q=Math.floor(q/(2**k));ct[x]++;for(let i=0;i<k;i++)arc(j,i,(x>>i)&1)}
total++;
function reach(rev){let s=1;for(let r=0;r<n;r++)for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(rev?A[j][i]:A[i][j])s|=1<<j;return s===(1<<n)-1}
if(!reach(0)||!reach(1))continue;strong++;
let dp=Array.from({length:1<<n},()=>Array(n).fill(0));
for(let i=0;i<n;i++)dp[1<<i][i]=1;
for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])dp[s|1<<j][j]+=dp[s][i];
let H=dp[(1<<n)-1].reduce((a,b)=>a+b,0);
if(H<2**Math.max(...ct)+1)throw Error("failure");
}
console.log(total,strong);
```

## Cross-connections
- [Exact path-cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md): the two ordered runs retain the actual named partition rather than just a scalar count.
- [Affine holonomy anchors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/erdos600_hall_mixed_affine_holonomy_fixed_point_anchors_20261214.md): a component can supply an anchor intrinsically; here strong connectivity supplies a path without assuming a fixed triangular anchor.
- [Fixed-circle determinant universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chord-fixed-circle-determinant-universality-and-fixed-prime-cap.md): fixing a geometric carrier need not fix the orientation read; the type partition fixes exactly the orientations that matter here.
- [Peer factorial packing trap](https://github.com/eliottcassidy2000/each-problem/commit/9e2ba465524549755005fc049915eabc40ceeb45): a small apex shore can support many triangle packings without comparable Hamilton counts. The present result bounds actual H from named type multiplicity, not from the packing relaxation.
