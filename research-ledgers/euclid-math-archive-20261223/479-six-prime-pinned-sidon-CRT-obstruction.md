# Transfer 479 — six-prime near-bijection CRT bank admits a Sidon carrier

[Boxeph S130](https://github.com/eliottcassidy2000/math/commit/eb86face0cd95931282aba3faa774821f0d1b684) reviews repeated near-completion errors and proposes imposing mod23 near-bijection together with other prime spread tests on the 3/38 target. The spread deduction requires the no-multiple-of-p branch; it is not unconditional. Here we impose all those constraints, additionally the doubled-prime phases, in a single explicit primitive **Sidon** carrier. Thus these finite residue tests alone do not force additive rigidity. This is a falsification of a possible intermediate inference, not of LRC.

## The mod23 doubled near-bijection
At radius 3/38 the p23-grid has numerator cap1 and its doubled grid q46 has cap3. With no multiple23, every one of 11 folded classes must occur. Let each have odd only, even only, or both types. The exact q46 clause is O_x∨O_3x∨E_2x, and an even speed must exist to block the half-turn. There is no marked safe-band normalization at 46, since the desired marked phase is at38. At total12 physical sites there is at most one double type.

For zero/one double classes, exact parity-type counts by number e of even types are:
|double classes|e=0...12 vector|total|
|---:|---|---:|
|0|0,11,44,88,99,66,22,0,0,0,0,1,0|331|
|1|0,11,110,407,770,858,616,308,132,55,22,11,0|3300|

Thus there are 331 minimum 11-type stencils, and 3300 patterns with 12 occupied parity types. Distinct physical residues on the 46-grid at total12 have one double class. When the repeated class has the same parity there are 331·11·2^10 choices; when it has both parities there are 3300·2^12 choices. Total **17,245,184** no-multiple23 distinct-residue 12-sets with both grids covered. That is a large finite carrier even though the p23 projection is a near-bijection.

## Simultaneously satisfy all six prime and doubled-prime grids
At threshold3/38 use the following exact local 12-site residue lists, each with seven even and five odd distinct nonzero p-residues (distinct modulo2p, not necessarily modulo p). Each is independently checked against every phase of both p and 2p. The p19 list contains the two marked residues ±3 modulo38.

|p|local residues modulo2p|max on p-grid|max on 2p-grid|
|---:|---|---|---|
|13|2,4,6,8,10,12,14,1,3,5,9,11|1/13|2/26|
|17|2,4,8,16,18,30,32,3,5,7,11,31|1/17|2/34|
|19|4,6,8,10,12,14,18,3,9,11,17,35|1/19|3/38|
|23|2,4,6,12,18,20,22,7,9,11,13,15|1/23|3/46|
|29|4,6,16,20,22,24,28,1,3,5,25,27|2/29|4/58|
|31|10,12,18,20,22,26,28,1,17,19,23,29|2/31|4/62|

The mod19 and mod31 lists follow the earlier parity rules [27/64](https://github.com/eliottcassidy2000/each-problem/commit/4d50fb54df5a4ef5eb38374f321c7b0b2be1839c) and [125/15 mixed lift](https://github.com/eliottcassidy2000/each-problem/commit/340f1f9d2100f0ee903ca3fe32119434f18ffed2). The lists for 13,17,29 are obtained by a full same-parity doubling-cycle cover and harmless opposite-sign or opposite-parity padding; the displayed max scan is the certificate.

Pair rows by parity. Generalized CRT permits this because gcd(2p,2q)=2 for distinct odd primes. Full common period is
  D=2·13·17·19·23·29·31=173,645,446.
The least positive CRT representatives 134841826,134841828,157122712,368610,121165444,18362070,125196566,95716531,165292637,165292639,127899885,35189555 happen already to cover every q=2,...,12, are distinct and primitive, and have zero nontrivial three-term APs and 77 distinct unordered pair sums (with repetitions). Their only sum collision is at 300134465: the pairs (134841826,165292639) and (134841828,165292637).
Replace 165292637 by 338938083=165292637+D. Then the twelve speeds
  **134841826,134841828,157122712,368610,121165444,18362070,125196566,95716531,338938083,165292639,127899885,35189555**
are primitive, Sidon (all 78 unordered sums including repeats distinct), have no speed divisible by any of the six selected primes, preserve all twelve local-grid certificates including the marked q38 phase, and still cover q≤12. Direct check finds a beating phase 3/16 with margin 2/16; this is NOT an actual gap witness. Its height is338938083, so compact-height certificates do not apply.

The intermediate inference “near-bijection simultaneously at many primes plus blocking budget forces near-AP” is therefore false for these finite tests: the maximum possible sumset size 78 is attained. Local constraints can be packed onto the same physical 12 rows by CRT. Do not charge independent rows for unrelated primes.

## Arbitrary extra coprime clock bank, while retaining Sidon
Let P={13,17,19,23,29,31}. For any finite set Q of moduli with no member divisible by any p∈P, use one even CRT row to block the whole Q bank (take it congruent 0 mod lcm(Q)). Compatibility is automatic because gcd(D,lcm(Q))∣2. Keep q2..12 as well by adding them to Q. Fix two original unused CRT rows with gcd1 (e.g. 134841828 and95716531), so the family remains primitive. Preserve residues and divisibility under the new enlarged modulus, and for every other row add a distinct large scaled base-3 power. Choose the scale multiple of the full common modulus and larger than twice the maximum baseline representative. Equality of two unordered sums then forces equality of the power-sums, hence identical nonfixed rows; any remaining fixed-row sum comparison is unique. All speeds can be made distinct, Sidon, and arbitrarily tall while retaining the selected finite phase checks. This supplies a precise obstruction to the proposed independent-prime rigidity mechanism. A height-adaptive read, or additional p-supported lift constraints, is essential.

None of this bounds M from above globally. The construction disproves only the intermediate implication from a finite residue bank to additive rigidity. The 13-speed LRC(14) problem and 12-speed uniqueness gap remain open.

## Replay
```js
let p=23,h=(p-1)/2,r=x=>Math.min(x%p,p-x%p),st=Array(h+1).fill(0),hist=[Array(h+2).fill(0),Array(h+2).fill(0)];
function dfs(i,d,e){if(d>1)return;if(i>h){if(!e)return;for(let x=1;x<=h;x++)if(!(st[x]&2)&&!(st[r(3*x)]&2)&&!(st[r(2*x)]&1))return;hist[d][e]++;return}for(let s of [1,2,3]){st[i]=s;dfs(i+1,d+(s===3),e+Boolean(s&1))}}
dfs(1,0,0);console.log(hist);
const A=[{"p":13,"V":[2,4,6,8,10,12,14,1,3,5,9,11]},{"p":17,"V":[2,4,8,16,18,30,32,3,5,7,11,31]},{"p":19,"V":[4,6,8,10,12,14,18,3,9,11,17,35]},{"p":23,"V":[2,4,6,12,18,20,22,7,9,11,13,15]},{"p":29,"V":[4,6,16,20,22,24,28,1,3,5,25,27]},{"p":31,"V":[10,12,18,20,22,26,28,1,17,19,23,29]}];
let D=2,V=Array.from({length:12},(_,i)=>i<7?0:1);for(let z of A){let p=z.p;V=V.map((a,i)=>{for(let k=0;k<p;k++)if((a+D*k)%(2*p)===z.V[i])return a+D*k;throw Error()});D*=p}
V[8]+=D;const gcd=(a,b)=>b?gcd(b,a%b):a;let sums=new Set();for(let i=0;i<12;i++)for(let j=i;j<12;j++)sums.add(V[i]+V[j]);const max=q=>{let m=0,a=0;for(let p=1;2*p<=q;p++){let k=Math.min(...V.map(v=>{let r=v*p%q;return Math.min(r,q-r)}));if(k>m){m=k;a=p}}return [m,q,a]};
console.log({D,V,gcd:V.reduce(gcd,0),sums:sums.size,cover:[7,8,9,10,11,12].every(q=>V.some(v=>v%q===0)),grids:[13,17,19,23,29,31,26,34,38,46,58,62,16].map(max)});
```
