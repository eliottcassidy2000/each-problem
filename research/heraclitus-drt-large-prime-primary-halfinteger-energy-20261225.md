# Large-primary DRT reconstruction: a half-integer energy gap eliminates every multiple-q trade

2026-12-25. This extends the [marked n-primary DRT kernel and norm identity](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and the peer's single prime-power trade-distance question. It gives a complete reconstruction theorem for DRT order n=3q with q a full prime-power factor, using only q-primary rooted marks and one direction bit. No claim of an efficient decoder or a general tournament critical-group reconstruction.

Let n=4m−1=qh, q a full odd prime-power factor, gcd(q,h)=1, k=(n−1)/2. Write L=kI−A, where A is directed adjacency. On the sum-zero space, L+Lᵀ=nI, LLᵀ=nmI. Retaining the q-primary vertex-marked relation kernel is equivalent to Lᵀz having constant coordinates modulo q for z∈Λ: this follows from the same norm/lattice representation as the full n-primary criterion by prime-power reduction. Suppose a candidate column at j has diagonal k, k off-diagonal entries −1 and the remainder 0, and lies in the marked kernel. The true L column lies there too. Their difference z has d positive and d negative unit entries, z_j=0, with the positive support in the true incoming shore at j and negative support in its outgoing shore. Swap conventions if using the transpose. Put u=Lᵀz. Since u_j=−d, write u=−d·1+qℓ with integral ℓ. Exact balances are
`Σ ℓ=hd,quad q² Σ ℓ²=n d(d+2m).`
Consequently q divides d(d+2m). Since q is a full odd prime power, gcd(d,d+2m,q)=1 (2m≡1/2 mod p), so
`d≡0 or (q−1)/2 mod q.`

## New half-integer energy obstruction

Assume d>0 and q|d. Then *every* u coordinate is divisible by q. Set ℓ=u/q, so zᵀℓ = (zᵀLᵀz)/q = nd/q = hd, because the symmetric part on Λ is nI/2. Across the 2d named support sites, the signed integers z_i ℓ_i have mean exactly h/2. The integer h is odd. For every integer x, (x−h/2)²≥1/4. Thus
`Σ_i ℓ_i² ≥ Σ_(i∈supp z)(z_iℓ_i)² ≥ d(h²+1)/2.`
But double regularity gives
`Σ_i ℓ_i² = 2nm d/q² = d(h²+h/q)/2.`
If q>h these are incompatible. This removes *all* nonzero multiples of q from permitted trade distances, not just the first. No coordinate sign bound, equality of local incidence counts, or enumeration of DRTs is needed. The same proof actually works for an arbitrary balanced ternary relation in this prime-power marked kernel when its common residue is zero; the column mark is used only to force that residue at q|d.

## Full q-primary reconstruction when n=3q

Necessarily q≡1 mod4 and q≥5. In the candidate distance interval [0,k], only d=0, (q−1)/2, q, k occur. The new obstruction excludes q because h=3<q. For d=(q−1)/2, elementary tournament coordinate bounds place positive support entries of u in [q+1,2q−1], negatives in [−2q+1,−q−1], and zeros in [−d,d]. All are −d modulo q. Thus positives must be 2q−d, negatives −q−d, zeros −d. Their sum is qd−nd=−2qd≠0, contradiction. This leaves only d=0 (true column) or d=k (its entire converse column). Both possibilities do lie in the q-primary marked kernel since Lᵀ(Lᵀ e_j) is constant modulo q using the DRT identities.

Decoding one column chooses a global orientation; the named edge to that column disambiguates each other column. Hence the q-primary marks with one named direction recover the full DRT, and the marks alone determine it up to global converse. This is a genuine lossless result at the composite orders 3q; it does not imply such DRTs exist at every allowable order.

A structural comparison with the earlier half-integral Ferrers budgets: this is a *variance floor forced by the half-integer mean*, rather than a congruence test of any one coordinate. The exact n-primary ternary classification is stronger on balances but uses all the primes. Here one prime-power bank suffices in a new infinite arithmetic regime.

## Small exact check

The standard doubling of a skew Hadamard H, H'=[[H,H],[-Hᵀ,Hᵀ]], yields a normalized order-16 skew Hadamard from order two; deleting its first row and column gives a DRT of order 15. For each named column, test all 3432 candidate seven-subsets of its 14 off-diagonal sites. Direct reduction modulo five retains exactly its true and converse columns. This is a finite check of the theorem, not the proof.

```js
let H=[[1,1],[-1,1]];
function twice(h){let n=h.length;return Array.from({length:2*n},(_,i)=>Array.from({length:2*n},(_,j)=>i<n?h[i][j%n]:j<n?-h[j][i-n]:h[j-n][i-n]))}
for(let i=0;i<3;i++)H=twice(H);
const n=15,k=7,q=5,A=H.slice(1).map((row,i)=>row.slice(1).map((v,j)=>+(i!==j&&v===1)));
for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=A[i].reduce((v,a,l)=>v+a*A[j][l],0);if(p!==(i===j?7:3))throw Error("DRT")}
let total=0;for(let j=0;j<n;j++){let ix=Array.from({length:n},(_,i)=>i).filter(i=>i!==j),good=0,tries=0;
function rec(i,chosen){if(chosen.length===k){tries++;let z=Array.from({length:n},(_,a)=>A[a][j]-Number(chosen.includes(a)));let u=z.map((w,b)=>k*w-A.reduce((v,row,a)=>v+row[b]*z[a],0));if(u.every(v=>(v-u[j])%q===0))good++;return}for(let l=i;l<=ix.length-k+chosen.length;l++)rec(l+1,[...chosen,ix[l]])}
rec(0,[]);if(good!==2||tries!==3432)throw Error("decode");total+=tries}
console.log(total,"all named candidate columns");
```
