# S207: two-ray metagraph tomography loses exactly one dyadic bit

**New theorem.** For the universal tribonacci padding array g_P(a,b) of an actual marked path-complement edge, all nine integer corner counts are reconstructed from only two nearly symmetric padding rays b=a and a=b+1. Nine explicit readings on those rays give an integer matrix of determinant ±2 and Smith factors (1×8,2). The full infinite rays generate the same index-two observation lattice; no number of extra readings on those rays can remove the dyadic ambiguity. One perpendicular off-ray read supplies the missing bit. This is not merely a formal-state obstruction: two actual five-vertex path-complement edges with the same source H=5 have identical two-ray counts modulo4 but different off-ray counts.

Source: [S207 universal tribonacci transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md), [S207 summary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/README.md). The source gives sufficient nine-corner data and separate tribonacci recurrences, not this reduced ray observation lattice.

## 1. Tensor recurrence and two-ray recurrence

Let G be the 3x3 corner matrix G_ij=g(i,j), i,j=0,1,2. Write v_0=(1,0,0), v_1=(0,1,0), v_2=(0,0,1), v_n=v_(n−1)+v_(n−2)+v_(n−3). Then exactly

    g(a,b)=v_a G v_b^t.

The recurrence characteristic is x³−x²−x−1 with distinct roots λ_i and product1. Any fixed-offset ray a=n+s,b=n has exponential modes λ_i λ_j, at most six distinct. Squared roots have characteristic x³−3x²−x−1 (elementary symmetric functions), and the pair products λ_iλ_j=1/λ_k have characteristic x³+x²+x−1. Each cubic is separable; their difference is −2x(2x+1), neither candidate a root, so the six products are distinct. Thus each ray obeys the common recurrence of order6 with characteristic

    (x³−3x²−x−1)(x³+x²+x−1)
       = x⁶−2x⁵−3x⁴−6x³+x²+1.

It need not have minimal order6 on every core. Under transposition G→G^t, the central diagonal is unchanged; the antisymmetric part of the offset-one ray has only the pair-product modes. This reflects the cubic-versus-dual-cubic decomposition.

## 2. Exact nine-read panel and its Smith lattice

Flatten G in row-major order. Read (a,b) at

    (0,0),(1,1),(2,2),(3,3),(4,4),
    (1,0),(2,1),(3,2),(4,3).

The row for (a,b) is v_a⊗v_b. The nine rows are

    100000000
    000010000
    000000001
    111111111
    122244244
    000100000
    000000010
    001001001
    111222222

where the concatenated entries are ordinary decimal single-digit coefficients (all <=4). Their determinant has absolute value2; exact elimination below. Therefore the array is determined over Q or Z as soon as these exact integer readings are known. The observation lattice contains an index-two sublattice, and the Smith factors are necessarily eight 1s and one 2.

Mod2 the vectors repeat with period4:

    e0, e1, e2, (1,1,1), e0, ...

because the fourth equals their sum excluding e0, hence e0, and recurrence repeats. On the two rays of offsets 0 and1 there are at most eight distinct rows mod2. The nonzero hidden matrix

       [0 1 1]
    V= [0 0 1]
       [1 0 0]

annihilates all eight; direct dot products or the period-four sequence show this. The chosen index-two panel already has rank8 mod2. Hence **the entire infinite two-ray lattice equals that panel's lattice**: it lies in the index-two parity hyperplane orthogonal to V and contains an index-two sublattice. The six-mode recurrence supplies another finite verification of every ray.

Consequences over finite moduli:
- every odd modulus admits unique reconstruction;
- at modulus 2^k the exact invisible differences on the two rays are 0 and 2^(k−1)V, for every k>=1;
- the additional read g(0,1) pairs with V in 1 and saturates the lattice. More economically, replace read (4,4) in the above panel with (0,1): the resulting nine-read determinant is ±1. This gives an integer inverse in every characteristic.

Eight or fewer scalar linear reads cannot reconstruct an arbitrary 9-dimensional corner matrix over Q. The nine-read panel is minimal in this formal sense. We do not assert all nine corner coordinates can be prescribed independently by physical tournaments.

## 3. Physical modulus-four ambiguity at the same source count

Mark path P=(0,1,2,3,4) on each of two five-vertex targets U. Every consecutive arc points forward. Enumerate nonconsecutive pairs in order (02,03,04,13,14,24). For mask 3 or mask 16 in little-endian binary, orient exactly the set-bit pairs forward and all others backward. The source T=K_P(U) reverses those six nonconsecutive arcs, preserving the path. Direct Hamilton DP gives H(T)=5 for both masks.

The exact corner signatures of the actual padded target are

    mask 3:  [[9,15,27],[31,53,99],[55,95,177]],
    mask16:  [[13,29,49],[23,49,85],[41,91,157]].

Their difference modulo4 is precisely 2V. Therefore their two entire ray sequences agree modulo4 although g(0,1) differs (15≢29 mod4), even with the initial source H marked. All counts are odd as required by the physical family.

A direct finite enumeration of orders1–4 (1,1,2,8 path-fixed masks, respectively) finds no physical corner collision modulo4 on those rays even without a same-source constraint. For order5, the equal-source example above occurs among the first 17 masks. Thus order5 is the first possible order for this physical ambiguity.

Furthermore it persists under arbitrarily large **equal** padding of the sources with the specified paths extended. Replacing the core by its equal-padded source shifts G to the 3×3 array g(a+t,b+t). The two ray sequences are then shifted and remain congruent. The simultaneous tribonacci shift is invertible mod2 (constant term −1), preserves the one-dimensional invisible subspace, and hence fixes its unique nonzero vector V. Thus the corner difference stays 2V mod4 after each equal padding step and off-ray divergence persists. Source H stays5 by the inherited SCC product. The ambiguity is not a small-order artifact.

This shows why odd versus even arithmetic is structural in a binary-matrix dictionary: passing to a nearly symmetric set of reads loses one 2-primary address even in a concrete tournament family, whereas the cubic root data over odd characteristic poses no such joint obstruction.

## 4. Exact replay

Nine rows and determinants can be verified by ordinary exact integer elimination; modulo2 rank8 and the displayed null vector follow from eight rows of period4. The physical control uses literal subset DP:

```js
function hp(U,a,b){
 let m=U.length,n=a+m+b,adj=new Uint32Array(n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let yes=j===i+1||((i>=a)&&(j<a+m)&&U[i-a][j-a]);
  if(yes)adj[i]|=1<<j;else adj[j]|=1<<i
 }
 let dp=new Float64Array((1<<n)*n);
 for(let j=0;j<n;j++)dp[(1<<j)*n+j]=1;
 for(let x=1;x<1<<n;x++)for(let j=0;j<n;j++)if(dp[x*n+j]){
  let k=adj[j]&~x,z=dp[x*n+j];while(k){let bit=k&-k;k^=bit;
   let i=31-Math.clz32(bit);dp[(x|bit)*n+i]+=z}
 }
 let ans=0;for(let j=0;j<n;j++)ans+=dp[((1<<n)-1)*n+j];return ans
}
let m=5,e=[];
for(let i=0;i<m;i++)for(let j=i+2;j<m;j++)e.push([i,j]);
for(let mask of [3,16]){
 let U=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>j===i+1)),T=U.map(r=>r.slice());
 e.forEach(([i,j],k)=>{U[i][j]=!!(mask>>k&1);T[i][j]=!U[i][j]});
 console.log(hp(T,0,0),Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>hp(U,a,b))))
}
```

For 1≤m≤4 enumerate every mask and compute all 9 corners mod4, use 6 positions on each ray via the common recurrence or direct tensor rows, and check equal keys for different corner vectors. Mod4 exact arithmetic suffices and the literal DP above is exact for the needed small sizes.

Three archival connections: S207 two-sided metagraph transport, S188 paired matching budget, S150/S151 integral continuation lattices and chord shadow; peer Neményi S316's integral locker and Hardy S268's scalar CA closure emphasize that a linear observation may compress a physical board. This case is especially sharp because the lost 2-bit register has a literal same-H physical witness and survives all equal padding. No unrestricted metagraph reconstruction or Chan–Pak theorem follows.
