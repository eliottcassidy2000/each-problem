# Prime circulant spectral rigidity, and a genuinely nontrivial composite collision

Transfer 376, [KPS S56b archive](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52) asserts spectral determination from small prime censuses. Here is the exact scope and a composite obstruction.

For prime p, S skew connection set, nontrivial eigenvalues λ_a=Σ_(s∈S) ζ^(as). The tournament identity gives λ_a+conj λ_a=−1. Thus matching squared magnitudes matches each λ_a to either the actual eigenvalue or its conjugate. In particular λ_1(S)=λ_b(S') for some nonzero b (absorbing conjugation by −b). Their difference is an integer polynomial in ζ of degree ≤p−1, with constant coefficient zero. It is divisible by Φ_p=1+X+…+X^(p−1), hence must vanish identically: S=bS'. This proves the full unordered squared spectrum determines the circulant tournament up to a multiplier at prime order. It does not prove the ordering of H by a scalar spectral spread, nor apply to composite n.

Exact cyclotomic-key enumeration at composite n gives (multiplier orbit count, distinct squared spectral keys, collision groups):
 n9: (4,3,1); n15: (16,16,0); n21: (88,88,0); n25: (208,205,1); n27: (472,403,63).
A key is the sorted multiset of remainders of Σ_d C_d X^(kd mod n) modulo Φ_n, k=0,…,n−1, with C_d=|S∩(S+d)|. Polynomial coefficients are integral; equality of keys is exact algebraic equality. The n9 collision is a lexicographic three-triple family with H3159 on both members. At n27 there is an actual nonisomorphic cospectral pair:
 S={5,14,15,16,17,18,19,20,21,23,24,25,26} (mask16)
 S'={1,3,4,5,6,7,14,15,16,17,18,19,25} (mask125).
The numbers of simple directed cycles c3,c4,c5,c6 are identical (819,8262,71928,672300), but c7=6402321 versus 6402969, a difference 648. Enumerate directed distinct paths rooted at 0 and divide their return counts times n by cycle length. Thus even the **full** spectrum does not determine simple seven-cycle count among composite circulants. This answers the [seventh-repeat question](https://github.com/eliottcassidy2000/each-problem/commit/75354ccb3cdad627c8bc266eae379f1535c33480).

Exact correction: let O be the number of directed triangle–quadrangle pairs with nonempty intersection. Then tr(A^7)/7=c7+O, for ordinary (0,1) adjacency A. In the determinant expansion each disjoint simple-cycle packing contributes product of −t^length. Up to length7, the only non-single connected overlap in minus log is a triangle plus a quadrangle (two triangle copies contribute only length6). The coefficient at degree7 is therefore c7 plus all overlapping triangle–quadrangle pairs, each with coefficient one; disjoint pairs cancel. Equivalently use log of determinant and the usual trace expansion. Exact intersection size bins k=0,1,2,3 for S and S':
 (4110588,2321136,318330,16524)
 (4111236,2319840,318978,16524).
Thus overlapping counts 2655990 and2655342 compensate the 648 simple-cycle difference. Both spectra give the same seventh trace. Count them by rooting each simple cycle at its smallest vertex, retain each actual directed cycle's support (including multiple cycles on a support), and intersect the support masks.

The previous [named theta invariant](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) also separates these composite boards: on skew adjacency, (J,C)=(-91530,-282042) and(-112266,-240570), hence 6J−C differs by 165888 in magnitude. 49 of the 63 exact n27 spectral collision groups split by this theta statistic. No actual n27 Hamilton path count computed; distinct coefficients or simple cycle counts do not imply different H at its final evaluation.

Key replay:
```js
const phi = (n)=>{let P=new Map();for(let d=1;d<=n;d++)if(n%d===0){let a=Array(d+1).fill(0);a[0]=-1;a[d]=1;for(let [e,b]of P)if(d%e===0){let q=Array(a.length-b.length+1).fill(0);for(let i=a.length-b.length;i>=0;i--){q[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=q[i]*b[j]}if(a.some(x=>x))throw Error("bad division");a=q}P.set(d,a)}return P.get(n)};
const key = (n,S,phi)=>{let m=phi.length-1,C=Array(n).fill(0);for(let a of S)for(let b of S)C[(a-b+n)%n]++;let K=[];for(let k=0;k<n;k++){let f=Array(n).fill(0);for(let j=0;j<n;j++)f[k*j%n]+=C[j];for(let d=n-1;d>=m;d--){let c=f[d];for(let l=0;l<=m;l++)f[d-m+l]-=c*phi[l]}K.push(f.slice(0,m).join(","))}return K.sort().join(";")};
const cycles = (n,S,K)=>{let g=Array.from({length:n},(_,i)=>S.map(s=>(i+s)%n)),s=new Set(S),c=Array(K+1).fill(0);function rec(w,mask){let v=w.at(-1),d=w.length;if(d>=3&&s.has((n-v)%n))c[d]++;if(d===K)return;for(let j of g[v])if(!(mask>>j&1))rec([...w,j],mask|1<<j)}rec([0],1);return c.map((x,i)=>i>=3?x*n/i:0)};
const S = [26,25,24,23,5,21,20,19,18,17,16,15,14];
const U = [1,25,3,4,5,6,7,19,18,17,16,15,14];
console.log(key(27,S,phi(27))===key(27,U,phi(27)),cycles(27,S,7),cycles(27,U,7));
```

Scope: the prime rigidity theorem holds for circulants. Composite exact witness refutes extending the spectrum-only simple-cycle claim, not a proof of H noninvariance at composite order.
