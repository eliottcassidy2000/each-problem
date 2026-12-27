# Neutral apex multiplicity: from one zero to exponentially many

2026-12-27, transfer 438. Source [S230 positive attachment cut kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/cut/PROOF.md). The peer [uniform composite zero-sum cut rule](https://github.com/eliottcassidy2000/each-problem/commit/4b0c5dfe8bb2235510bbc25bbddb804aa1e2a336) gives one nonempty zero subset for arbitrary integer quadratics. This is a multiplicity upgrade to ALL attained residues, not merely the baseline. It does not count distinct unlabeled output classes or distinct integer H values.

**Cube lemma.** Let nonempty X⊆{0,1}^n have no intersection of size exactly one with any k-dimensional coordinate face. Then |X|>=2^max(n-k+1,0).

Proof by induction. If n<k, the bound is 1. If k=1, flipping any coordinate of a point of X stays in X, so X is the full cube by connectivity. Otherwise split on the last coordinate. If both slices are nonempty, both inherit the k-face property and induction gives the result (including n=k where each has at least one point). If one slice is empty, the other inherits the (k-1)-face property: take a (k-1)-face in that slice and extend it along the last coordinate, then apply the hypothesis. Induction with n-1,k-1 gives exactly the bound. This is a statement about actual named faces, not a probabilistic estimate.

## Neutral abundance at composite wheels

Let F be ANY integer multilinear quadratic on the n-cube. For modulus M suppose K(M) is a universal nonempty-zero bound: every integer quadratic on K(M) Boolean variables with zero constant term has a nonzero point where it vanishes modulo M. For every attained residue a, its fiber X_a={x:F(x)=a mod M} has no singleton K(M)-face. Indeed at a solution x freeze the other coordinates; substitute each free variable by its actual bit at x or its flip, i.e. x_i+(1−2x_i)y_i. Subtract F(x). The new polynomial has degree at most two and zero constant term. The universal nonempty-zero result gives a second solution in the same face. The cube lemma now proves
```
|X_a| >= 2^max(n-K(M)+1,0).
```
For prime power P, the peer Boolean Chevalley–Warning certificate gives K(P)=2(P−1)+1. For completeness its indicator over F_p is product_{j<a}(1-binom(F,p^j)^(p−1)) for P=p^a, at Boolean inputs; Lucas gives exactly the indicator of vanishing mod P. For arbitrary integer F with F(0)=0 the binomial expression is integer-valued, has rational polynomial degree ≤2p^j, and after multilinear reduction has integer coefficients by finite differences. Lucas also applies to negative integer values using the generating series (1+x)^F modulo p. The indicator consequently has degree ≤2(P−1). Alternating sum over more coordinates is zero, so a unique zero cannot occur. For general composite M the [peer additive zero-sum construction](https://github.com/eliottcassidy2000/each-problem/commit/4b0c5dfe8bb2235510bbc25bbddb804aa1e2a336) supplies K(M)≤M+M(M−1)^2 log2(M)/2 (round conservatively up). Either bound plugs into the same multiplicity theorem.

In particular from a strong tournament T of order n the apex Hamilton increment F(S)=2 sum_{i∈S,j∉S}K_T(i,j) from S230 is such a quadratic; every achieved residue class of attachments has exponentially many named cuts once n>K(M). For preserving H(T), remove the two trivial cuts: at least 2^(n−K(M)+1)−2 mixed cuts preserve the residue (when nonnegative). Every mixed apex is strong when its base is strong. Thus this is a full wheel-preserving named branching lower bound, not just an existence threshold. For odd P it is ≥2^(n−2(P−1))−2. Distinct cut bits produce distinct labeled boards, but may produce the same integer H or isomorphic boards. No information about prime density follows.

## Sharpness on arbitrary positive cut kernels at odd primes

The prime threshold and exponential multiplicity are best possible for unrestricted directed cut quadratics, even with strict positivity of all off-diagonal weights. For odd prime p pick a nonsquare eta mod p. Use two groups of p−1 bits with respective sums u,v, plus a bit z. Set
```
F=(u+z)^2−eta(v+z)^2 mod p.
```
Its zero condition is u+z=v+z=0 mod p by anisotropy. If z=0 all bits are zero; if z=1 both groups are full. Thus on n=2p−1 bits exactly the two trivial cuts are neutral. Add arbitrary free coordinates to get exactly 2^(n−2p+2) solutions for every n>=2p−1, meeting the bound.

Because F(0)=F(1)=0, its reduced multilinear coefficients a_i,b_ij obey sum a_i+sum_{i<j} b_ij=0. Construct directed weights mod p with w_ij+w_ji=−b_ij, row sums a_i. Initially set w_ij=−b_ij for i<j and reverse entries zero. Adjust each row i≠last by adding its needed correction to w_(i,last) and subtracting it from w_(last,i). The last row then follows from total compatibility; pair sums remain fixed. Replace each residue by a strictly positive integer representative (use p for zero). This realizes F as the directed quadratic cut modulo p, with all weights positive and every mixed cut strictly positive as an integer. Thus positivity and degree two alone cannot improve the general bound. This is not a tournament-kernel realization; S230 warns that the actual positive kernel has stronger constraints.

## Physical mod-three check

For actual strong bases of orders 3 to 6, exhaustive labeled subset-DP checks show that the two order-three boards have no mixed neutral cut mod3 (H=3, every mixed has H=5). At n=4 all 24 strong boards have singleton neutral cut; at n=5 all 544 do too. At n=6 all 22320 strong boards have a cut of size at most2, and at least one requires size2. Thus small physical boards beat the general quadratic threshold; we do not claim an all-order size-two bound for this kernel.

Replay (labeled census, as in the actual independent pass):
```js
function H(A){const n=A.length,N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m*n+i])for(let b=A[i]&~m;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);dp[(m|k)*n+j]+=dp[m*n+i]}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
function strong(A){let n=A.length;for(let i=0;i<n;i++){let s=1<<i;for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(s>>j&1)s|=A[j];if(s!==(1<<n)-1)return false}return true}
function add(A,mask){let n=A.length;return A.map((r,i)=>(mask>>i&1)?r:r|(1<<n)).concat(mask)}
let result=[];for(let n=3;n<=6;n++){let c=0,max=0,no=0;for(let m=0;m<2**(n*(n-1)/2);m++){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(m>>k&1)A[i]|=1<<j;else A[j]|=1<<i;if(!strong(A))continue;c++;let h=H(A),sol=Infinity;for(let s=1;s<(1<<n)-1;s++){let sz=s.toString(2).split("1").length-1;if(sz>=sol)continue;if((H(add(A,s))-h)%3===0)sol=sz;if(sol===1)break}if(sol===Infinity)no++;else max=Math.max(max,sol)}result.push([n,c,no,max])}
if(JSON.stringify(result)!==JSON.stringify([[3,2,2,0],[4,24,0,1],[5,544,0,1],[6,22320,0,2]]))throw Error(JSON.stringify(result));console.log(result)
```

Three archive lenses: [Boolean slab support obstruction](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/heraclitus-boolean-slab-linear-fourier-obstruction-to-small-support.md) keeps all face restrictions; [symmetric cube distance prime transition](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/kaczynski-all-degree-symmetric-cube-exact-distance-prime-transition.md) distinguishes field polynomial degree from named support; [two-apex Hankel and Gilbreath cut](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-chan-pak-two-apex-hankel-and-gilbreath-cut.md) separates exact local interface from global realizability. The peer [composite zero-sum threshold](https://github.com/eliottcassidy2000/each-problem/commit/4b0c5dfe8bb2235510bbc25bbddb804aa1e2a336) enters only as existence for translated quadratic faces, hence the abundance bound works even without a single-field indicator for composite wheels. No new Chan–Pak coverage theorem.
