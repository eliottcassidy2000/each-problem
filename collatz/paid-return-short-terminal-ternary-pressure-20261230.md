# Short-terminal debt transport: exact ternary pressure to five-sixths logarithmic depth

2026-12-30. Independent extension of the [polylogarithmic terminal localization](https://github.com/eliottcassidy2000/each-problem/commit/b7412c5f3d29ec9af27fbba4566e5938dbc3cb8a) and Littlewood's [last-record CRT tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08). The latter prices inverse depth relative to the terminal's height. Here depth is relative to the source/terminal height ratio, with no CRT budget involving the terminal height. Neither is a proof of Collatz.

## Uniform count for short odd depth

Let y≥v≥256 be odd, and let the canonical physical paid-return map, with forward 7/4 debt S_j=7j−4K_j, take y to v along a concatenation of first paid blocks. Write j for the total accelerated odd depth and b for the total number of shortcut steps. Then
y=2^D(v−U), D=b−j log₂3, 0≤U<6,
as proved in the localization note. Fix X≥v and H=log₂(X/v). For y≤X, b≤H+1+j log₂3.

Theorem. Uniformly in the terminal v and real X≥v, the number of such sources y with j≤(5/6)log₂(y/v) is O((X/v)^(999/1000)). This remains true if the first-return predicate is dropped and only the affine offset bound is required.

Proof. An inverse accelerated step from a unit x mod 3 has predecessor (2^k x−1)/3, k≥1, exactly when 2^k x≡1 mod3. It is odd; to continue the inverse path it must also be a unit mod3. At nonunits no such step is possible. This is a literal integer predicate, not a model assuming random residues.

Set z=7/10. Let R_d(x) be the sum of z^(sum k) over d-step inverse words whose every predecessor is a unit. Set R_0(x)=1 for units, zero otherwise. R_d is periodic modulo 3^(d+1), because the modular update from x mod 3^(d+1) determines its predecessor mod 3^d. Positivity restrictions can only reduce this formal count.

Exact upper-rounded computation below proves max R_11≤161897/10^6<81/500. Applying the bound in eleven-step blocks yields
sum_{j-step inverse words} z^b ≤ C (81/500)^(j/11).
All predecessors except the last must be units. The unrestricted last exponent is charged by Σ_{k≥1}z^k; the at most ten leftover unit steps also have bounded weighted count. Constants are absolute.

Since b≤H+1+j log₂3, each word contributes at least z^(H+1+j log₂3). Thus for j≥1 the count is at most C z^(−H) B^j, B=z^(−log₂3)(81/500)^(1/11)>1. Sum the geometric series over j≤5H/6 (the empty word costs one). The resulting exponential base in H is at most
(10/7)^(93/40) (81/500)^(5/66) < 2^(999/1000),
using log₂3<159/100 and the integer inequalities in the replay. Each fixed terminal and inverse word give at most one source. No random-state assumption or unbounded search is used.

### Exact replay (JavaScript; all dynamic-programming arithmetic exact integers)

```js
const Q=1000000,K=56,A=7n,B=10n;
const ceil=(n,d)=>Number((n+d-1n)/d);
const w=Array.from({length:K},(_,i)=>
  ceil(BigInt(Q)*A**BigInt(i+1),B**BigInt(i+1)));
const tail=ceil(BigInt(Q)*A**BigInt(K+1),B**BigInt(K)*(B-A));
let row=new Float64Array([0,Q,Q]), M=3, mx=Q;
const maxima=[];
for(let d=1;d<=11;d++){
  const m=3*M,pow=[2%m];
  for(let k=1;k<K;k++)pow.push(2*pow[k-1]%m);
  const next=new Float64Array(m); let nm=0;
  for(let x=1;x<m;x++) if(x%3){
    // x=1 mod 3 requires even k; x=2 mod 3 requires odd k.
    let s=tail*mx;
    for(let i=(x%3===1?1:0);i<K;i+=2){
      const r=pow[i]*x%m;
      s+=w[i]*row[(r-1)/3];
    }
    if(!Number.isSafeInteger(s))throw Error("overflow");
    const u=Math.floor((s+Q-1)/Q);
    if(u*Q<s || (u-1)*Q>=s)throw Error("rounding");
    next[x]=u; nm=Math.max(nm,u);
  }
  row=next; M=m; mx=nm; maxima.push(mx);
}
console.log(maxima);
if(mx!==161897)throw Error("pressure");
if(!(3n**100n<2n**159n))throw Error("log bound");
if(!(10n**76725n*81n**2500n<2n**32967n*7n**76725n*500n**2500n))
  throw Error("exponent bound");
```
Output maxima (units of 10⁻⁶): 1182079,1040024,871463,711345,581761,474732,387508,313695,252627,202563,161897. The tail really charges *all* exponents k>K by the previous maximum; the parity and unit guards inside the bank are exact. Moduli extend through 3^12. The single integer power comparison proves the asserted height exponent without floating logarithms.

## Boundary ledger and escape-price connection

For any fixed A>0, on y≤X with v≤(log₂ X)^A and j≤(5/6)log₂(y/v), sum the count over v. The total is O(X^(.999) polylog X). Hence these odd sources in dyadic shells have summable reciprocal mass. The same holds on the fixed affine boundary arms 729u+1, 729u+2, and on the delayed arms oddpart(9u+7), 5 oddpart(9u+7), by summing the count at X/2^h over pre-halving h (geometric series with exponent .999). The polynomial logarithm can depend on A. For the 729 pair one can keep only minimal 3:4 orbit representatives, using Cauchy's [whole-orbit charge](https://github.com/eliottcassidy2000/each-problem/commit/9f8004468b856660acf5beb08e8e8598fb57b1c4) ≤4 times the representative's reciprocal.

Combining with the previous high-terminal E1/ballot lemma (E1 used as stated in [the Principia paper](https://www.principia-math.com/api/ws/files/cb692817b6eae4ab735f43a928c61d0d#page=10), not independently kernel-checked), the outstanding harmonic disagreements are confined to short terminals AND more than (5/6)log₂(y/v) accelerated odd steps. This strictly improves the elementary all-binary-word threshold 1/4. It does not price long-depth disagreements.

For escape alone, let d(x) be Principia's eventual-score debt and p(x)=1/d(x), d(x)≥1. Along the very same inverse word, the two affine recurrences give d(y)=2^D(d(v)+U) and y=2^D(v−U). Therefore y p(y)=(v−U)/(d(v)+U), between v p(v)/8 and v p(v) for v≥256 and U<6. In particular short-terminal low-depth fibers have finite total price as well (p(y)≤v/y, and v is only polylogarithmic). For *all* paid-return fibers the E1 count instead yields
Σ_{y≤X}p(y) ≤ C Σ_{v≤X}p(v)(1+log₂(X/v)),
where the sum includes only actual escaping terminals. Thus an o(log X) terminal-price sum would contradict [Principia's quadratic price lower bound](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0). The terminal-price bound remains open; no claim about the remaining cycle obligation follows.

Archive connections: [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) suggests repeated finite unit-state banks; [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) separates actual named surviving marks from aggregated row weights; [Hankel zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) suggests keeping the uniform worst-mode pressure rather than its ternary Haar average.
