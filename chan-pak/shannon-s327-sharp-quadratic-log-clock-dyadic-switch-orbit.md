# S327: an equal-clock dyadic bank with sharp quadratic log budget in a growing physical alphabet

**Result.** For each K≥2, a single exact two-slot clock Q_K supports all odd H residues modulo 2^K, with every H coprime to 99. The sources are literal ordinal products of strong one-apex cores and two archived switches. Their common clock satisfies log Q_K=(log 9)K²+O(K), exponentially cheaper in K than repeating one fixed switch for its entire unit-group order. Within this particular growing alphabet augmented by finitely many fixed letters, log Q=Ω(K²) is necessary to read all 2^(K−1) residues at one clock. No universal lower bound or unrestricted absolute count theorem is asserted.

Read [S327 equal-clock orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EQUAL_CLOCK_ORBITS.md), [S326 wrapped source alphabet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/PHYSICAL_SOURCE_ALPHABET.md). S327 gave every unit at a common clock of four fixed switches but at very high budget. S326's short wrapping pair has a mod-11 unit failure at k=1,4 mod10. The following longer pair removes it.

## 1. Physical switch with all wraps prime to 99

For a binary apex word w of length n, put P_w(t)=Σ_{i<j,w_i=1,w_j=0}t^(j−i−1), B_w(t)=Σ_{w_i=0}t^i+Σ_{w_i=1}t^(n−1−i). As in S326,

    Q_w(z)=z^(n+1)+z^(n−1)[P_w(1+1/z)+P_w(1−1/z)].

Use n=15 and the words
    w−=101011100011100
    w+=101011110011100.

Only their central bit differs, so B is identical as a polynomial. Direct inversion gives ΔP=t^5−t^4−t² and ΔP(1+x)+ΔP(1−x)=2(4x²−1)(x²+1). Thus Q₂ is identical, and ΔH=12. The base (H−,H+,Q₂)=(17345,17357,12005360); independent literal subset DP verifies both. Wrap k leading ones and k trailing zeros, preserving B equality and ΔP by the S326 identity. These are strong cores of order 16+2k. Let their common Q₂ be q(k).

At z=1, B_k(2)=2^k B_0(2)+2^(n+1)(4^k−2^k), with B_0(2)=47782. The new inversions give H_{k+1}−H_k=2^(n+2k)+B_k(2). Summing yields
    h(k)=32768·4^k−17754·2^k+2331,   h+(k)=h(k)+12.
Both are odd. Modulo 3 both equal 2. Modulo 11, writing x=2^k, they equal 10(x²+1),10x², respectively, neither zero because −1 is nonsquare. This removes the unit-phase failure uniformly, not by a finite residue assumption.

## 2. Adjacent-wrap exchange detects precisely one next bit

Make a switch of two ordinal sources
    A_k = T−(k) → T+(k+1)
    B_k = T+(k) → T−(k+1).
Both have exact Q₂=q(k)q(k+1). Their H difference equals 12(h(k+1)−h(k)), up to sign. Since
    h(k+1)−h(k)=3·32768·4^k−17754·2^k
has valuation k+1, the two H values have difference of exact 2-adic valuation k+3. Dividing by their odd base count, the ratio is 1 modulo 2^(k+3), but not modulo 2^(k+4).

For bit 1 use the archived equal-clock (5,19) pair at Q=256, difference 14, valuation 1; for bit 2 use (73,85) at Q=1088, difference 12, valuation 2. The literal outgoing rows and padding are given in S327. Every H is prime to 99. Then for bits t=3,...,K−1 use the above adjacent-wrap pair with k=t−3. Choose exactly one shore of each pair, and concatenate in this fixed bit order. A change at t leaves all lower bits alone and flips bit t, irrespective of previous choices. Greedy low-to-high selection reaches every odd residue modulo 2^K exactly once, with a common exact Q_K. Thus all choices genuinely have distinct H modulo 2^K. It is a physical selector, not independently specified congruences.

The common q(k) satisfies log q(k)=k log9+O(1): in the wrapping identity P_new=P_old+B S_k+t^n S_k², the t=3/2 term weighted by 2^(n+2k−1) grows as 9^k, all terms nonnegative, and the t=1/2 term is O(4^k). Therefore log Q_K=sum_{k=0}^{K−4}(log q(k)+log q(k+1))+O(1)=(log9)K²+O(K). Order is O(K²). In the 99-chart, use digit 1 with common singleton phase padding (five suffice per S326). All resulting strong output counts 99·2^5 Q_K+H are in all odd residues mod 2^K at one source clock. This is still modular coverage, not a proof for all absolute targets.

## 3. Matching lower order of growth in this palette

Allow arbitrary ordinal multisets of either wrapped letter at each k (two colors), singleton pads and finitely many fixed physical letters. Since q(k)≥2^(16+2k), a source of log Q≤L can use wrapped letters only with Σ(k+1)≤L/log4. The two-colored partition bound from S326 gives at most exp(O(√L)) multisets. The finitely many fixed letters contribute at most polynomially many multiplicity choices, since every nonempty letter has Q≥2. Ordinal order does not affect H,Q. To supply all 2^(K−1) H residues at one Q requires 2^(K−1) distinct multisets, so L=Ω(K²). This proves optimal logarithmic-budget exponent **within this palette**; no bound for wider grammars or all tournaments.

This improves S327's fixed-switch clock at growing precision, and complements [Hadamard's literal frontier width-two witnesses](https://github.com/eliottcassidy2000/each-problem/commit/394a48db66919168e5b078b5b27836d5213b2bd4), which are absolute H witnesses without a common Q constraint. It also separates the arithmetic phase and physical budget as requested in S327.

Three archive lenses:
- [Kind-Pasteur S13 hard-core/statistical physics](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6): the weighted partition count is the actual capacity bound, not merely the number of binary choices.
- [Codex S26 relation-covered visibility scout](https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564): keep the named local relation between adjacent wraps, not just a scalar residue histogram.
- [Boxeph S102 free sieve window obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2469-from-boxeph-2026-07-18-boxeph-s102-the-free-sieve-w.md): a small fixed-modulus test misses the growing middle precision; use a scale-dependent physical pair.

## Replay
The following exact BigInt tests succeeded for 37 distinct wrap parameters and all unit residues through K=16 (32,768 residues at the top, a 1,193-bit shared clock). The base pair also passed literal subset DP.

```js
function Q(w,z){let n=w.length,ans=BigInt(z)**BigInt(n+1);for(let i=0;i<n;i++)if(w[i]==="1")for(let j=i+1;j<n;j++)if(w[j]==="0"){let d=j-i-1;ans+=BigInt(z)**BigInt(n-d-1)*(BigInt(z+1)**BigInt(d)+BigInt(z-1)**BigInt(d))}return ans}
const h=k=>32768n*4n**BigInt(k)-17754n*2n**BigInt(k)+2331n;
function v2(x){if(x<0)x=-x;let v=0;while(x&&!(x&1n)){v++;x>>=1n}return v}
let pairs=[[5n,19n,256n],[73n,85n,1088n]],q=[];
for(let k=0;k<=36;k++){let a="1".repeat(k)+"101011100011100"+"0".repeat(k),b="1".repeat(k)+"101011110011100"+"0".repeat(k);
if(Q(a,1)!==h(k)||Q(b,1)!==h(k)+12n||Q(a,2)!==Q(b,2))throw Error(k);q.push(Q(a,2));
if(k>0){let A=h(k-1)*(h(k)+12n),B=(h(k-1)+12n)*h(k);if(v2(A-B)!==k+2||A%3n===0n||A%11n===0n||B%3n===0n||B%11n===0n)throw Error("valuation");pairs.push([A,B,q[k-1]*q[k]])}}
for(let K=2;K<=16;K++){let m=1n<<BigInt(K),s=new Set([1n]),Q=1n;for(let [a,b,c] of pairs.slice(0,K-1)){s=new Set([...s].flatMap(x=>[x*a%m,x*b%m]));Q*=c;}if(s.size!==2**(K-1))throw Error(K);console.log(K,s.size,Q.toString(2).length)}
```

Next: can a wider family of equal-clock switches attain O(K) log budget, or simultaneously choose ternary digits with comparable cost? A true absolute target still needs a physical clock fitting its height, not a modular orbit.
