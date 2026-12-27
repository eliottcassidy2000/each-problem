# Small-prime A000568 middle carry through p³: zero blocks and one triple

Transfer 896/5413, index 632, [Opus March 19 S92a](https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c). Continues [Parmenides' odd-factorial carry](https://github.com/eliottcassidy2000/each-problem/commit/b523ccc1618cb801067aa33a275e15db5bcaaffb) and the [leading-layer frontier](https://github.com/eliottcassidy2000/each-problem/commit/f3eb5a0f5b31d3dc58eeb0be31c38dcf0075cd44). The goal is a genuine small-prime shortcut for the high subtotal, not another filter on its full large type enumeration.

Let p be an odd prime, n=pq+r, 0≤r<p. For any integer weight f on cycle types of permutations, set f=0 on types with even cycles. Write W=Σ_{σ∈S_n} f(type σ). For the high subtotal choose f(λ)=1[E≥H]2^(E−H), where E is the usual pair-orbit exponent. All congruences below can equally be applied coefficientwise to f=Y^E.

## The first three p-adic digits use only small residual permutations

Partition the n named sites into q disjoint p-blocks plus r spare sites. Let P=C_p^q act by independent translations of the blocks, hence by conjugation on S_n. For j=0,1,2, let F_j be the sum over permutations commuting with every individual block rotation except a fixed set of j blocks. Their centralizer is (C_p)^(q−j) × S_(r+pj): each active block is fixed as a set and its permutation is a translation, while the free sites are unrestricted. Put F_j=0 when j>q. Thus, with sum over odd partitions μ of s=r+pj and z_μ=∏ l^m m!,

F_j=Σ_{μ⊢s odd} (s!/z_μ) Σ_{t=0}^{q−j} binom(q−j,t)(p−1)^t f(μ ∪ p^t ∪ 1^{p(q−j−t)}).

Here p^t and 1^k inside a type mean multiplicities of parts (not exponentiation of the sizes).

The first two congruences are

W ≡ F_0 mod p,
W ≡ F_0+q(F_1−F_0) mod p².

For the third, if q≥3 put
```
T = sum over odd μ ⊢ r, 0≤t≤q−3:
    (r!/z_μ) binom(q−3,t)(p−1)^t
    [f(B ∪ 3^p) + (p−1) f(B ∪ {3p})],
B = μ ∪ p^t ∪ 1^{p(q−3−t)}.
```
Use T=0 for q<3. Then

**W ≡ F_0+q(F_1−F_0)+binom(q,2)(F_2−2F_1+F_0)+2p²(p−1)² binom(q,3) T mod p³.**

No assumption p²>n. For fixed p this uses O_p(n) weighted type evaluations: the only unrestricted partitions have sizes at most 3p−1, and the remaining translation count has at most q+1 values. The pair-orbit formula can be evaluated directly from multiplicities. This is an arithmetic-operation count at fixed p and fixed modulus p³; it need not be an efficient algorithm when p grows with n.

## Proof

Every conjugation orbit of P has size p^d. Its contribution to W is that size times one weight, so modulo p^a only stabilizers H≤P of codimension d<a matter.

Regarding H as a subspace of F_p^q, restrict each coordinate functional to H. Let Z be the set of zero restrictions (z sites in the block index). The nonzero restrictions split into proportionality groups of sizes k₁,k₂,… . The independent linear equations that force zeros and proportionalities imply
d ≥ z+Σ_i(k_i−1).
Indeed, these equations use separate coordinate supports and have the indicated total rank. Each nonzero block is a transitive H-set, and any σ commuting with H must send it to another isomorphic transitive H-set, which here means one in the same proportionality group. A block map within such a group is affine with its multiplier fixed by the ratio of the restricted coordinate functionals, and arbitrary translation. The z zero blocks and the r spare sites are fixed by H and may be permuted among themselves.

For d=0 the centralizer is precisely the F_0 row. For d=1, the only potentially new cases are a zero coordinate (one free block) or a proportional pair. In a pair, exchanging two blocks induces a cycle of even length upstairs, forbidden by the odd-cycle filter. Fixing each block individually requires a translation and commutes with both independent rotations. Therefore only the free block contributes genuinely new states, giving q(F_1−F_0) exactly for orbit size p.

For d=2, the same reasoning handles zero blocks, pairs, and two separate pairs, including a zero block plus a pair. No nontrivial permutation between paired blocks is odd-cycle admissible. The contribution of permutations whose set of individual noncommuting block rotations has size exactly two is binom(q,2)(F_2−2F_1+F_0), by ordinary inclusion-exclusion. Their stabilizer need not have codimension exactly two, but all have codimension at most two and any lower-codimension case was already counted by the first two rows. In fact a proportional pair with an exchange would have been the only non-coordinate codimension-one exception; that exchange is excluded.

The one remaining possibility is a proportional group of three nonzero restrictions, with z=0 and all other groups singleton. Its block permutation must be a 3-cycle (two choices) or identity. Identity was already counted. Choose the three named blocks and their ratio vector (normalize its first nonzero entry to 1, leaving (p−1)² choices). Then the 3 affine maps' multipliers are forced, with product 1. Their translations admit p² possibilities per prescribed return translation on the first block. If return translation is zero, the three blocks supply p separate length-three cycles; otherwise a single length-3p cycle. The returning permutation determines the ratio vector uniquely, so there is no duplication between these stabilizers. The other q−3 blocks translate independently, and the r spare sites have an arbitrary odd-cycle permutation. Multiply out the factors to obtain T. A permutation cycling the three blocks does not commute with any individual rotation on those three blocks, hence it is not in the at-most-two-free-block rows. This classifies every orbit needed modulo p³. All other orbit sizes are divisible by p³.

## Exact controls

Using a direct ordinary odd-part Burnside bank at n=1..36, p in {3,5,7,11,13} with p≤n, all 6,590 coefficients of 146 compared exponent polynomials agree modulo p³. Coefficients absent from one side are zero. These checks are stronger than replaying one selected high cut.

At n=1000, H=246000, the respective small carry residues are:

| p | modulus | high carry | weighted type evaluations |
|---|---:|---:|---:|
| 3 | 27 | 6 | 3322 |
| 5 | 125 | 90 | 3187 |
| 7 | 343 | 157 | 13272 |
| 11 | 1331 | 781 | 44220 |

These are low p-adic digits of the odd factorial carry, not full prime-power residues p^v_p(n!) and not a certified middle binary window. The full n=1000 bank was not enumerated. The first triple correction is a local obstruction to merely retaining free-block flags, analogous to the named three-way triangle correction.

Reproduction (JavaScript, integer arithmetic):
```js

function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function choose(n,k){return k<0||k>n?0n:fact(n)/fact(k)/fact(n-k)}
function parts(n,a=1){if(!n)return [[]];let out=[];for(let j=a;j<=n;j+=2)for(let x of parts(n-j,j))out.push([j,...x]);return out}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function expo(a){let m=new Map;for(let x of a)m.set(x,(m.get(x)||0)+1);let A=[...m],E=0;for(let i=0;i<A.length;i++){let [l,k]=A[i];E+=k*(l-1)/2+k*(k-1)/2*l;for(let j=0;j<i;j++)E+=k*A[j][1]*gcd(l,A[j][0])}return E}
function z(a){let m={};for(let x of a)m[x]=(m[x]||0)+1;let t=1n;for(let [l,k] of Object.entries(m))t*=BigInt(l)**BigInt(k)*fact(k);return t}
function mod(a,m){return (a%m+m)%m}
function poly(n,p){let q=Math.floor(n/p),r=n%p,M=BigInt(p)**3n;let out=new Map,add=(a,c)=>{let E=expo(a);out.set(E,mod((out.get(E)||0n)+c,M))};let rows=0;
function F(j,coef){if(j>q)return;let k=q-j,s=r+j*p;for(let mu of parts(s)){let c=fact(s)/z(mu);for(let t=0;t<=k;t++){let a=[...mu,...Array(t).fill(p),...Array((k-t)*p).fill(1)];add(a,coef*c*choose(k,t)*BigInt(p-1)**BigInt(t));rows++}}}
F(0,1n-BigInt(q)+choose(q,2));F(1,BigInt(q)-2n*choose(q,2));F(2,choose(q,2));
if(q>=3){let k=q-3,coef=choose(q,3)*BigInt(2*p*p*(p-1)*(p-1));for(let mu of parts(r)){let c=fact(r)/z(mu);for(let t=0;t<=k;t++){let a=[...mu,...Array(t).fill(p),...Array((k-t)*p).fill(1)];let w=c*choose(k,t)*BigInt(p-1)**BigInt(t)*coef;add([...a,...Array(p).fill(3)],w);add([...a,3*p],w*BigInt(p-1));rows+=2}}}return {out,rows}
}
function direct(n,p){let out=new Map,M=BigInt(p)**3n,F=fact(n);for(let a of parts(n)){let e=expo(a);out.set(e,mod((out.get(e)||0n)+F/z(a),M))}return out}
function pow(a,k,m){let x=1n;while(k){if(k%2)x=x*a%m;a=a*a%m;k=Math.floor(k/2)}return x}

let checks=0,banks=0;
for(let n=1;n<=36;n++)for(let p of [3,5,7,11,13].filter(p=>p<=n)){let {out}=poly(n,p),d=direct(n,p);for(let e of new Set([...out.keys(),...d.keys()])){if((out.get(e)||0n)!==(d.get(e)||0n))throw Error("coefficient");checks++}banks++}
let sample=[];for(let p of [3,5,7,11]){let {out,rows}=poly(1000,p),M=BigInt(p)**3n,R=0n;for(let [e,c] of out)if(e>=246000)R=(R+c*pow(2n,e-246000,M))%M;sample.push({p,rows,residue:String(R)})}
console.log({checks,banks,sample})
```

## Source audit and archive links

The old source's odd partition filter is sound, by the half-turn swapping endpoints of an even cycle. Its "before" formula without the zero weights for even cycles is actually the undirected graph orbit count, not the tournament count (first failure n=2: 2 instead of 1). The claimed 104× timing is archived, not independently rerun. Also A(200) is less than 2^19900, which has 5991 decimal digits, so the source's ">6000 digits" cannot hold. The formal-group mod-2 analogy is not the proof: the formal law (x+y)/(1+xy) reduces under x→x/(1+x) to the additive law in characteristic 2, not a finite-height supersingular elliptic formal group.

Three historical lenses: [Golay–Mathieu Burnside axis](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-crypto-note-043-golay-fiber-mathieu-burnside.md) retains literal stabilizer orbits; [QR resonance](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/qr-resonance-principle.md) separates mod-p unit information from p-adic valuation; [paired site centralizer](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session315_dyadic_pairing_20261113/PAIRED_SITES.md) demonstrates why a marked symmetry uses its centralizer rather than an unrelated full group. Peer Parmenides' carry split motivates the new small-prime bank. The next step is the fixed-a weighted stabilizer classification, including multiple nontrivial proportional groups when their index costs allow it. This does not yet evaluate all v_p(n!) digits in O_p(n) time.
