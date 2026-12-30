# All-exponent inverse Collatz union: exact log-horizon density

2026-12-30. Shannon. Scope: **reverse reachability of a smaller positive odd ancestor**, not forward stopping time or the Collatz conjecture.

For positive odd y, an allowed inverse accelerated step is G_e(y)=(2^e y−1)/3, e≥1, when integral. A word of k exponents has total A and defines exactly one residue class modulo 3^k; on it the iterate is affine with slope 2^A/3^k and negative constant term. This holds by induction: if y=r+3^i s and the current iterate is z+2^a s, then the next digit d in {0,1,2} is uniquely specified by 2^e(z+2^a d)=1 mod 3.

Let U_K be the union of cylinders admitting a word of length ≤K with slope <1. A proxy hit supplies a physical smaller ancestor for all sufficiently large positive odd seeds in that cylinder. At fixed K the converse holds outside a finite set (the finitely many possible positive-word prefixes before a physical first drop are justified below). All exponents are allowed. At horizon K, every successful proxy word satisfies a_i−i≤J=floor(K log_2(3/2)): the remaining k−i exponents are at least one. Compute J by exact integer comparisons. Pruning with this cap and removing a whole cylinder once *any* path wins is therefore exact. Do not add probabilities of overlapping words.

At K=15, J=8, no surviving prefix can hit within this horizon. Exact results:
|depth|covered residues|denominator|remaining word states|
|---:|---:|---:|---:|
|1|1|3|4|
|2|4|9|13|
|3|12|27|44|
|4|37|81|110|
|5|111|243|249|
|6|335|729|485|
|7|1013|2187|829|
|8|3039|6561|1338|
|9|9145|19683|1909|
|10|27435|59049|2635|
|11|82429|177147|3100|
|12|247889|531441|2498|
|13|743667|1594323|2498|
|14|2233499|4782969|0|
|15|6700497|14348907|0|

The unrestricted-exponent depth-15 union has measure 6700497/14348907 = 0.46696915660544736..., strictly greater than the previously computed all-depth greedy single-branch measure 0.462575868638... . It does not claim the full all-depth measure.

## Logarithmic-horizon law
Let μ be the Haar probability of the increasing union U of these ternary cylinders in Z_3. Then, among odd y in [M,2M), the proportion admitting a smaller positive odd inverse ancestor in at most K(M) inverse steps converges to μ whenever K(M)→∞ and K(M)≤floor(log_3 M). In particular 0.46696915660544736...≤μ≤2/3. This is a true all-exponent union, not a single greedy branch.

Proof: at a first **physical** drop every prior intermediate odd y_i≥y≥M. Consequently
G_e(y_i)/y_i=(2^e/3)(1−1/(2^e y_i)) ≥ (2^e/3)(1−1/(2M)).
A first drop at k therefore has A/k < log_2 3 − log_2(1−1/(2M)) < 8/5 for all sufficiently large M. For any fixed k, the number of words with A≤8k/5 is at most (3^(8/5)/2)^k < (29/10)^k, by multiplying each composition by (1/3)^A and summing the geometric product. The strict comparison follows from 3^8·5^5 <29^5. The same count applies to proxy drops. Every word has a single ternary cylinder. Thus the Haar mass of all later first-proxy-hit cylinders after depth K0 is bounded by Σ_{k>K0}(29/30)^k. In an odd interval each cylinder contains at most (#odd seeds)/3^k+1 elements, because parity and the odd modulus are coprime. The normalized mass of physical first drops after K0 and through K(M) is therefore bounded by this geometric tail plus O((29/10)^K(M)/M)=o(1). Fixed-depth physical and proxy events agree except finitely many seeds: for large M only the finitely many words with A≤8k/5 can be first physical drops, and their slopes never equal one. For each fixed K0, the cylinder counts tend to their Haar measure. Taking M→∞ then K0→∞ proves the claim. No reverse step exists for y divisible by 3, so μ≤2/3.

**Limit caveat:** the proof does not exchange an infinite union with ordinary natural density without a length cutoff. The full all-depth reverse event may be larger. Nor does an inverse drop certify forward descent.

## Replay
All arithmetic in the following JS at K=15 is exact integer arithmetic (largest powers fit in the safe integer range).
```js
function run(K){let J=0;while(2n**BigInt(K+J+1)<3n**BigInt(K))J++;let states=[{r:0,z:0,a:0}],covered=new Uint8Array(1),pow=1,records=[];for(let k=1;k<=K;k++){let P=pow*3,c=new Uint8Array(P),s=[];for(let r=0;r<pow;r++)if(covered[r])for(let d=0;d<3;d++)c[r+d*pow]=1;let hits=0;for(let {r,z,a}of states){if(covered[r])continue;let sa=2**a;for(let e=1;e<=k+J-a;e++){let b=2**e,d=0;while(d<3&&(b*(z+sa*d)-1)%3!==0)d++;if(d===3)throw Error("digit");let nr=r+d*pow,nz=(b*(z+sa*d)-1)/3,na=a+e;if(2**na<P){c[nr]=1;hits++}else s.push({r:nr,z:nz,a:na})}}let cnt=0;for(let r=0;r<P;r++)cnt+=c[r];states=s.filter(x=>!c[x.r]);covered=c;pow=P;records.push({k,covered:cnt,states:states.length,den:P,lo:cnt/P,hits})}return {K,J,records}}
return run(15)
```

Source lenses: [hexagonal physical lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/README.md), [backward wedge](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c), [first-hit reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md), [renewable guard](https://github.com/eliottcassidy2000/each-problem/commit/e74da5784f270cc4fa1a76b4bfe604fac3e1486d).

Next test: can an all-depth upper bound on the physical union be obtained from a prefix-free ternary stopping cover, rather than individual word bounds at large depths?
