# S189: exact one-error anti-transport index and parity of complement-fixed physical edges

2026-12-26. Read actual full [S189 Python and output](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738). The source's self-converse and pointed anti-Burnside rows are correct. It conflates physical edge orbits and the simple metagraph; reversal of any adjacency is again adjacency, so its literal "twin fraction" is not the stated 1/2. Below we compute a stronger marked quantity, keeping the actual one flipped edge and anti-transporter. This is independent of ordinary Hamilton counts, and not a new proof of the known self-converse leading asymptotic.

## Marked error polynomial
For a vertex permutation σ, let O run over its unoriented-pair orbits of length ℓ. Along such an orbit write ε_O=±1 for the product of orientation signs, positive unless endpoint reversal occurs on closing the orbit. In the comparison with σ applied to the global converse, the product of required signs becomes δ_O=(−1)^ℓ ε_O. If h edges of this orbit mismatch, necessarily (−1)^h=δ_O. Conversely any chosen h mismatching positions of that parity leaves exactly two assignments (choose the first orientation and propagate). Thus the exact labeled distance polynomial for this permutation is
    P_σ(z)=∏_O [(1+z)^ℓ + δ_O(1−z)^ℓ].
This sums z^{d(T,σ converse(T))} over all labeled tournaments T. It is not just the signed operator trace at zero errors.

Let b be the number of bad orbits δ_O=−1. The coefficient of z^1 is zero unless b=1, and if the sole bad orbit has length ℓ then [z]P_σ=ℓ·2^o, where o is number of unoriented-pair orbits. With λ a partition of n,
    o(λ)=Σ floor(λ_i/2)+Σ_(i<j) gcd(λ_i,λ_j).
The bad orbits consist of:
* (d−1)/2 inside each odd cycle d, each length d;
* one opposite-pair orbit inside every d divisible by 4, length d/2;
* gcd(d,e) cross-orbits between two odd cycles, each length lcm(d,e).
No others. These facts follow from the distance classes within one cyclic orbit and the lcm/gcd orbit law across distinct cycles.

Hence exactly three kinds have b=1: (i) two fixed points and all other cycles 2 mod4; (ii) one 3-cycle, no fixed point, all other cycles 2 mod4; (iii) one cycle divisible by4, at most one fixed point, every other cycle 2 mod4. In (i) ℓ=1, (ii) ℓ=3, (iii) ℓ=d/2.

Define W_n=(1/n!)Σ_σ[z]P_σ = Σ_(b(λ)=1) ℓ(λ)2^o/z_λ. **Literal meaning:** this is the sum over ordinary unlabeled classes, of the number of physical single-edge flips of any chosen representative whose result belongs to its converse class. Indeed for every such flip the number of vertex relabelings carrying the converse to that flipped board equals |Aut T|, which cancels the labeling multiplicity n!/|Aut T|. W_n includes loop flips of self-converse classes and multiple physical flips to the same class, so it is not the number of collapsed edges in the simple graph. In particular the number of non-self-converse pairs adjacent to one another is at most W_n/2.

## Exact parity for complement-fixed edge orbits
Let A_n be S189's pointed anti-Burnside sum: Σ_(b=0) t(λ)2^o/z_λ, where t is number of 2-cycles. Successful anti permutations have at most one fixed point, and the only fixed unoriented edges are their 2-cycles. Let B_n be the same one-error sum restricted to ℓ=1, so the uniquely flipped physical edge stays fixed under the permutation.

For even n, **B_n=A_n exactly.** Replace one marked 2-cycle of a successful anti permutation by two fixed points. Internal pair count remains 1, and its cross orbit count against every remaining even block is 2 in both descriptions. The exponent o is unchanged; the centralizer factors satisfy z_new=z_old/t, since the fixed-point factorial2! replaces the 2-cycle factor 2t. This establishes termwise equality between the one-bad-edge type (i) and the pointed exact anti configurations. At odd n type (i) cannot occur, **B_n=0**.

Let M_n be the set of S_n-orbits of actual unoriented one-flip edges of the labeled orientation cube, retaining parallel orbits and loops in the base class graph. Global converse acts on this finite set. The number of its fixed edge orbits is (A_n+B_n)/2: Burnside for the action of σ-converse on physical undirected edges splits into those whose two endpoints are individually fixed (pointed count A, divided by two) and those swapping the endpoints (one-error count with invariant edge B, divided by two). Equivalently, compare the two pointed edge-orbits over a nonfolded physical edge-orbit; the fixed or interchanged pointed cases contribute two to A or B respectively, and a folded edge-orbit contributes one to each. Thus fixed edge orbits number A_n at even order and A_n/2 at odd order. At odd order no fixed edge-orbit can exchange its two distinct pointed lifts or be folded. This is a marked parity fact, not a simple-metagraph edge count.

## Asymptotic of one-error incidence
Put n=2k+ε, W0=2^(k²+ε k)/(2^k k!). From the previously proved [self-converse defect expansion](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/weil-crypto-061-self-converse-defect-polynomial-all-orders.md), self-converse count/w0→1. Then A_(2k)~k W0 by the all-transposition term and t(λ)≤k. For type (iii), use half-lengths with sum k, one positive even part, other parts odd, ε fixed points. Let d=k−#blocks and s be sum of parts>1. Then d odd, s≤2d; the orbit loss against all transpositions is at least 2kd−ds, and at least kd (from 2gcd≤sum of parts). For d=1 the only profile is a single 4-cycle and other 2-cycles, loss2k−2+ε, centralizer ratio k(k−1), ℓ=2. For 3≤d≤k/4, loss≥1.5kd, and relative factorial factor ≤(2k)^(2d); there are at most 2^d positive-defect profiles and ℓ≤n. Hence all d≥3 contribute o(k²2^(−2k)) relative to W0 (geometric summation; d>k/4 has loss≥k²/4 even after factorial and partition costs). This also bounds those profiles at even order.

At odd order type (ii) is the addition of a 3-cycle to an even successful anti profile of size2(k−1). Its weight in the near sum is the base weight multiplied by 2^(1+Σ gcd(3,a_i)), because the extra centralizer factor3 cancels ℓ=3. This multiplier is ≤2^k since the half-lengths sum k−1. Equality holds for all transpositions, so their leading relative contribution to W0(2k+1) is 2k·2^(−2k+1), with o(1) relative error by the already proved success asymptotic. Type (iii) leading relative contribution is 2k(k−1)2^(−2k+1). Thus
    W_(2k) ~ k·W0(2k),
    W_(2k+1) ~ 2k²·2^(−2k+1)·W0(2k+1).
The odd/even contrast is exponentially large in the marked near-converse incidence. No identification with simple collapsed pairs or probability that a random self-converse class has a specific automorphism is inferred.

## Replay
Partitions through n=18; independent brute force over all labeled boards and permutations n=3..5.
```js
function* part(n,m=n){if(!n){yield [];return}for(let j=Math.min(n,m);j>=1;j--)for(let a of part(n-j,j))yield [j,...a]}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function fact(n){let z=1n;for(let k=2;k<=n;k++)z*=BigInt(k);return z}
function zlam(a){let z=1n,c={};for(let j of a){z*=BigInt(j);c[j]=(c[j]??0)+1}for(let j of Object.values(c))z*=fact(j);return z}
function info(a){let O=a.reduce((s,x)=>s+Math.floor(x/2),0),bad=[];for(let x of a){if(x%2){for(let i=0;i<(x-1)/2;i++)bad.push(x)}else if(x%4===0)bad.push(x/2)}
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let g=gcd(a[i],a[j]);O+=g;if(a[i]%2&&a[j]%2)for(let k=0;k<g;k++)bad.push(a[i]*a[j]/g)}return {O,bad}}
let rows=[];for(let n=3;n<=18;n++){let S=0n,W=0n,Swap=0n,A=0n,T=0n,N=fact(n);for(let a of part(n)){let {O,bad}=info(a),cnt=N/zlam(a),w=cnt*(1n<<BigInt(O)),f=a.filter(x=>x===1).length,p=a.filter(x=>x===2).length;if(!bad.length){S+=w;A+=w*BigInt(p)}if(bad.length===1){W+=w*BigInt(bad[0]);if(bad[0]===1)Swap+=w;}if(a.every(x=>x%2))T+=w*BigInt(f*(f-1)/2)}
if([S,W,Swap,A,T].some(x=>x%N))throw Error("not integral");rows.push([n,...[S,W,Swap,A,T].map(x=>String(x/N))])}console.log(rows);
function* perms(n){function* f(a,r){if(!r.length){yield a;return}for(let i=0;i<r.length;i++)yield* f([...a,r[i]],r.filter((_,j)=>j!==i))}yield* f([],Array.from({length:n},(_,i)=>i))}
let res=[];for(let n=3;n<=5;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let ix=new Map(edges.map(([a,b],i)=>[a*n+b,i])),m=edges.length,S=0,W=0,Swap=0,A=0;
for(let p of perms(n)){let into=edges.map(([a,b])=>ix.get(Math.min(p[a],p[b])*n+Math.max(p[a],p[b]))),flip=edges.map(([a,b])=>+(p[a]<p[b]));for(let mask=0;mask<2**m;mask++){let bad=[];for(let i=0;i<m;i++)if((((mask>>i)&1)^flip[i])!==((mask>>into[i])&1))bad.push(i);if(!bad.length){S++;A+=into.filter((x,i)=>x===i).length}if(bad.length===1){W++;if(into[bad[0]]===bad[0])Swap++}}}
let f=1;for(let k=2;k<=n;k++)f*=k;res.push([n,S/f,W/f,Swap/f,A/f])}
console.log(res);
```
For n=5,7,9,11 the W values are 8,48,720,27648; for n=4,6,8,10 they are 6,40,760,45184. All table entries are integers with meaning above. S189's A_n rows agree exactly.

Three archive lenses: [Weil's defect-polynomial hierarchy](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/weil-crypto-061-self-converse-defect-polynomial-all-orders.md) prices valid anti profiles; [Hadamard's inverted prime clocks](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/hadamard-tournament-matching-converse-prime-clock-types-20261223.md) distinguish marked occurrences from uniform class probabilities; [127/163 converse sheets](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/metagraph_converse_sheets_127_163_20261202/README.md) remembers the sign lost under a merge. Peer Gauss's [transitive source one-flip structure](https://github.com/eliottcassidy2000/each-problem/commit/dadaa0ee34921eb16de778e889daff2b30796f7a) fixes one special source; the present formula sums all sources but retains each physical flipped coordinate and the reversal parity.
