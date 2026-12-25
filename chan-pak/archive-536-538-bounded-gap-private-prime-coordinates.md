# Transfer 536–538: bounded elementary gaps allow arbitrarily many independent prime coordinates

**Answer to the [partial-superparticular channel question](https://github.com/eliottcassidy2000/each-problem/commit/9ed60eea3c66398d7ee2f5e95fd764aae575392c).** On the strong minimum-triangle terrace, allow only literal gaps of length 0 or 1 and no consecutive zero gaps. This bounded-gap language already contains a subfamily whose Hamilton counts grow faster in number than every fixed power of log X, though it still has only exp(O(sqrt(log X))) distinct counts up to X. In that subfamily there are arbitrarily many exact independent prime coordinates. Maximum triangle-packing is *not* kept fixed; no fixed-k result is contradicted.

## One irreducible block supplies a finite-state integer sequence

Use the [exact corridor kernel and product seam](https://github.com/eliottcassidy2000/each-problem/commit/3e76575fe15d8615f7bda006f34111157ede76f0). A block of type j has j positive gaps, all of length 1, separated by one zero gap each, and both extreme gaps positive. That is a literal strong terrace board of order 3j. Its Hamilton count Z_j has the transfer

    K₁ = [[1,2],[2,2]],  D=diag(1,2),
    Z_j=(1,2)(K₁ D)^(j−1)(1,1)^T.

The matrix has trace 5 and determinant −4, so

    Z₁=3, Z₂=17, Z_(j+2)=5Z_(j+1)+4Z_j.

Every Z_j is odd, strictly increasing, and between 3^j and 6^j: in the selection expansion each positive gap supplies marginal weight 1+2=3, and the j−1 intervening kernel entries are between 1 and 2.

Concatenate these blocks with a zero-length corridor of zero gaps (the consecutive gaps at the seam are both positive). K₀ is the all-ones kernel, so the actual Hamilton count is the product of the block counts. The concatenation still has literal gap lengths in {0,1} with no consecutive zeros.

## Manufacture private prime pools using only modular invertibility

The companion update on (Z_j,Z_(j+1)) has determinant −4, so it is a permutation modulo every odd modulus. Given finitely many previously chosen factors W_i, coprime to 6, take the modulus 9∏ W_i. A positive period t returns the initial pair (3,17) modulo this modulus. Set W_new=Z_(1+t)/3. It is an odd integer >1, is coprime to 3 since Z_(1+t)=3 mod 9, and is congruent to 1 modulo every previous W_i because the return gives Z_(1+t)=3 modulo 3W_i. Thus the W_i can be chosen pairwise coprime indefinitely. Each W_i gives its own prime coordinate on Z_(1+t_i)=3W_i. Unique decoding does not require any Z_j to be prime, a prime divisor theorem for recurrences, or a prime-distribution estimate.

For any fixed d choose d such blocks of counts A_1,…,A_d. All products ∏ A_i^(a_i) are pairwise distinct by their private prime valuations, and are realized by concatenation. Taking each a_i between 0 and floor(log X/(d max log A_i)) gives Ω_d((log X)^d) realizations; discard the all-zero tuple. Taking d larger than any test exponent proves growth faster than every fixed power of log X. This is an unbounded-rank subfamily, not a positive-density construction; the earlier fixed-(k,Δ) [cut bound](https://github.com/eliottcassidy2000/each-problem/commit/9bca72953421f3cb833787cbfaf5e0bbb54d54ad) remains intact.

For the whole concatenation family of these unary blocks, H≤X implies total block-length budget Σ j a_j≤floor(log₃X). Sorting the block types costs nothing since seam multiplication is commutative. The number of such multiplicity lists is at most e^(tL)∏_(j≥1)(1−e^(−tj))^(−1), L=floor(log₃X). The product logarithm is Σ_(h≥1)1/[h(e^(th)−1)]≤(1/t)Σ h^(−2). Taking t=1/sqrt(L) gives the asserted exp(O(sqrt(log X))) upper bound. This upper bound is for the unary-block concatenation family, not for the whole terrace or all bounded-gap tapes.

A separate exact kernel check: the archive tribonacci initials give K₁₃=[[2209,2632],[2632,3136]]=(47,56)^T(47,56). It is a second rank-one seam, but into **weighted** factors: the two bordering selection bits are multiplied by 47 or 56 before the two sums separate. No uniqueness of this positive-corridor seam is used.

## Pinned historical transfer

Rows 536–538 of the manifest; next 539. The [prime-prefix atlas card](https://github.com/eliottcassidy2000/abstract-structures/commit/23e1b0e4958b2941a62add2f292651541498da1e) separates a physical integer carrier from a count read: here our private primes are true coordinates but the cost of realizing each one is a physical corridor length.

- [S90bm: Platonic rotation census](https://github.com/eliottcassidy2000/math/commit/0a6ab552daf14e951717794c33a498f2b9d55ebd). The listed rotation group orders are supported on primes 2,3,5, but the spherical triangle list also has the dihedral family (2,2,n). Rédei's Hamilton-path existence is not confined to order ≥4. A small local catalogue of port types is not a finite catalogue of primes for iterated physical assemblies.
- [S90bn: Fibonacci–Lucas bracketing](https://github.com/eliottcassidy2000/math/commit/c49fc6537bee425a54023a6bcd16f930a940f0ff). With standard indexing, L₄=7, L₅=11 and L_n=F_(n−1)+F_(n+1). Carry the ordered two-term state rather than the last scalar; our modular return acts on the entire companion state.
- [S90bo: the Fibonacci–Lucas norm identity](https://github.com/eliottcassidy2000/math/commit/4d25a72bc40151969d17278d86267d9c194ecb01). L_n²−5F_n²=4(−1)^n is exact; finite prime coincidences are not a prime sieve theorem. The present independent coordinates come from an exact companion permutation modulo odd moduli, not from rarity or a prime heuristic.

## Exact controls

The first unary counts are 3,17,97,553. Check eight literal boards by subset DP, the first twelve indices selected greedily below 150 on the exact private-pool rule, and the weighted rank-one corridor.

```js
const H=[0n,3n,17n];for(let j=3;j<=300;j++)H[j]=5n*H[j-1]+4n*H[j-2];const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
function dp(parts){
 let gaps=[];for(let p of parts){for(let j=0;j<p;j++){if(j)gaps.push(0);gaps.push(1)}}
 let a=[0];for(let g of gaps)a.push(a.at(-1)+1+g);let n=a.at(-1)+1;
 const A=[];for(let i=0;i<n;i++)A.push(Array.from({length:n},(_,j)=>+(i<j)));
 for(let i=0;i<a.length-1;i++){A[a[i]][a[i+1]]=0;A[a[i+1]][a[i]]=1}
 let tri=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let h=j+1;h<n;h++){let q=A[i][j]+A[j][h]+A[h][i];tri+=+(q===0||q===3);}
 const strong=(rev)=>{let S=1;for(let h=0;h<n;h++)for(let i=0;i<n;i++)if(S>>i&1)for(let j=0;j<n;j++)if(rev?A[j][i]:A[i][j])S|=1<<j;return S===(1<<n)-1;};
 let D=new Float64Array((1<<n)*n);
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let mask=1;mask<1<<n;mask++)for(let i=0;i<n;i++)if(D[mask*n+i])for(let j=0;j<n;j++)if(!(mask>>j&1)&&A[i][j])D[(mask|(1<<j))*n+j]+=D[mask*n+i];
 const h=D.slice(-n).reduce((x,y)=>x+y);
 if(!strong(0)||!strong(1)||tri!==n-2||BigInt(h)!==parts.reduce((x,p)=>x*H[p],1n))throw Error('literal');
 return [parts,n,h];
}
for(let seq of [[1],[2],[3],[4],[1,2],[2,2],[2,3],[1,2,3]])console.log(dp(seq));
let privateProduct=1n,found=[];
for(let j=2;j<=300&&found.length<12;j++){if(H[j]%9n===3n&&gcd(H[j]/3n,privateProduct)===1n){privateProduct*=H[j]/3n;found.push(j);}}
let e=[1,1,3],f=[1,2,3],g=[1,2,4];for(let j=3;j<=13;j++)for(let V of [e,f,g])V.push(V[j-1]+V[j-2]+V[j-3]);
if(e[13]!==47**2||f[13]!==47*56||g[13]!==56**2)throw Error('rank1');
console.log({privateIndices:found,rankOne:[e[13],f[13],g[13]]});
```
