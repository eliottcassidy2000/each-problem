# Transfer 1260 — marked rooted degree polynomial and first automorphism tilt

Source [S243b near-automorphism case-B script](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33). That script correctly wrote two neighborhood constraints but dropped the second in the counting step. Its direct counts n=3,4,5 happen to agree with (n−2)!, not a general identity.

For a fixed pair a,b, σ=(ab)τ can swap the edge {T,T^e} iff τ is an automorphism of the residual m=n−2 tournament and the two exterior rows are τ-related **in both directions**. Since τ has odd order, the two relations imply that both rows are identical and constant on each τ-cycle: composing gives invariance under τ², which generates the same cycle as τ. Thus for any τ of odd cycle type λ, the correct number of fixed unordered cube edges at that pair is 2^{P(λ)}·2^{length(λ)} (the orientation of a→b is immaterial because the edge is unordered). Even-order τ fixes no residual tournament. This identifies the missing factor and cyclic condition in the archive.

**Degree-refined theorem.** Let R_m(k) count rooted tournament classes on m+1 sites with root outdegree k. Equivalently it counts twin flip-orbits on m+2 sites with exactly k common exterior outneighbors. Its exact polynomial is
F_m(z)=Σ_{λ odd partition of m} (2^{P(λ)}/z_λ) ∏_{d∈λ}(1+z^d),
where P(λ)=Σ(d−1)/2+Σ_{i<j}gcd(d_i,d_j) and z_λ=∏_d d^{m_d}m_d!.
Proof: root the tournament (or contract twin pair), and apply cycle-index Burnside to residual vertices. The common outneighbor set is an invariant union of τ-cycles, with either full inclusion or full exclusion of each cycle. Its degree marking produces the factor 1+z^d rather than 1+z for each vertex. Converse or complementing the neighbor selection gives exact palindromicity. At z=1 the sum is the rooted count R_{m+1}; the edge-swap Burnside contribution is half of it.

Additional exact identities: R_m(0)=V_m (unrooted class count of m residual sites), R_m(1)=R_m in the usual *rooted-count notation at order m* (one distinguished residual vertex), R_m(2)=T_m (an unordered two-set of residual labels has a unique directed arc, so its orbit is exactly a marked arc orbit). To avoid the overloaded notation in this line, equivalently [z]F_m(z)=F_{m−1}(1), [z²]F_m(z)=T_m for m≥2. All coefficients are positive. Mean of the root degree is m/2; with weights w_λ=2^{P(λ)+length(λ)}/z_λ, its variance is Σw_λ Σ_{d∈λ}d²/(4Σw_λ), by the symmetric independent Bernoulli choice of entire cycles inside each Burnside summand.

**Uniform first correction to a binomial degree law.** Put B_m=2^[binom(m,2)]/m!, A_m=2·binom(m,3)·2^(−2m+4) and q_m(k)=((m−k)_3+(k)_3)/(m)_3, using the falling factorial. For all 0≤k≤m, as m→∞,
[z^k] F_m(z)/(B_m binom(m,k))=1+A_m q_m(k)+O(2^{−(5/2−o(1))m}).
Thus uniform sampling of rooted *classes* gives
Pr(degree=k)=2^(−m)binom(m,k)[1+A_m(q_m(k)−1/4)+O(2^{−(5/2−o(1))m})].
The first tilt favors extreme k rather than the central class bank; it is a physical automorphism bias not a change in the uniform labeled model.

Proof: identity gives the entire binomial term. One 3-cycle and m−3 fixed vertices loses 2m−4 pair bits, has 2binom(m,3) permutations, and selects either all or none of its three vertices. Its coefficient relative to the unrestricted binomial is the exact probability q_m(k) that a specified triple is monochromatic in a uniform k-subset. Every other odd-cycle type has support s≥5; its coefficient is no greater than binom(m,k), since its invariant k-subsets are a subset of all k-subsets. It loses at least (s−c)(m−s), c≤s/3, pair bits along moved-to-fixed coordinates. If s≤m/4 this is ≥sm/2; for s>m/4 the fixed-pair orbit bound yields Ω(m²) loss. At most m^s permutations per s, so the omitted sum divided by the identity coefficient is O(2^{−(5/2−o(1))m}) uniformly, including k=0,m. Normalize by the sum over k; the binomial expectation of q_m(k) is 1/4 because three independent fair bits are monochromatic with probability1/4. Quadratic normalization error O(A_m²) is smaller than the stated remainder.

## Exact cycle-index rows (m, coefficients starting at degree 0)
1: 1, 1
2: 1, 2, 1
3: 2, 4, 4, 2
4: 4, 12, 16, 12, 4
5: 12, 48, 88, 88, 48, 12
6: 56, 296, 704, 928, 704, 296, 56
7: 456, 3040, 8912, 14720, 14720, 8912, 3040, 456
8: 6880, 54256, 188288, 374896, 467968, 374896, 188288, 54256, 6880
9: 191536, 1716608, 6847200, 15948736, 23902656, 23902656, 15948736, 6847200, 1716608, 191536
10: 9733056, 97213472, 437069312, 1164792736, 2037636608, 2444865536, 2037636608, 1164792736, 437069312, 97213472, 9733056
The m=5 row sums to 296, hence half gives 148 at order n=7 rather than 5!=120. Coefficients 12,48,88,88,48,12 are rooted subsets, not physical transition multiplicities.

Replay:
```js
function oddParts(n,min=1){if(n===0)return [[]];let out=[];for(let p=min;p<=n;p+=2)for(let s of oddParts(n-p,p))out.push([p,...s]);return out}
function fac(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pcount(l){let r=0;for(let i=0;i<l.length;i++){r+=(l[i]-1)/2;for(let j=0;j<i;j++)r+=gcd(l[i],l[j])}return r}
function rooted(n){let m=n-2,zf=fac(m),tn=0n,fn=0n;for(let l of oddParts(m)){let counts={};for(let k of l)counts[k]=(counts[k]||0)+1;let z=1n;for(let [k,c] of Object.entries(counts))z*=BigInt(k)**BigInt(c)*fac(c);let wt=zf/z;tn+=wt*(1n<<BigInt(pcount([...l,1,1])-1));fn+=wt*(1n<<BigInt(pcount([...l,1])))}if(tn%zf||fn%zf)throw Error("nonintegral");return [tn/zf,fn/zf]};function degreePoly(m){let den=fac(m),arr=Array(m+1).fill(0n);for(let l of oddParts(m)){let counts={};for(let d of l)counts[d]=(counts[d]||0)+1;let z=1n;for(let [d,c] of Object.entries(counts))z*=BigInt(d)**BigInt(c)*fac(c);let wt=(den/z)*(1n<<BigInt(pcount(l))),co=Array(m+1).fill(0n);co[0]=1n;for(let d of l)for(let j=m;j>=d;j--)co[j]+=co[j-d];for(let j=0;j<=m;j++)arr[j]+=wt*co[j]}return arr.map(x=>{if(x%den)throw Error("bad");return (x/den).toString()})}
for(let m=1;m<=10;m++)console.log(m,degreePoly(m));
```

Archive lenses: [QR sum distribution and BIBD hierarchy](https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706) keeps a marked degree histogram rather than its sum; [native-return repair and audit](https://github.com/eliottcassidy2000/math/commit/81dd8311bfc4f734e8ad65bfc699d46ade3f558b) motivates verifying both return constraints; [tournament intransitivity detector](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77) separates physical row features from ranking compression. The [marked score-preserving criterion](https://github.com/eliottcassidy2000/each-problem/commit/63cf51800a5d9f7c9648946bcd974ba42162047c) uses actual endpoint scores likewise.

Scope: exact marked twin-degree Burnside polynomial and first uniform binomial tilt, not simple edge count or general Chan–Pak.
