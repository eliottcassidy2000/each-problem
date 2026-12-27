# Exact long zero-run witnesses from a single 2-adic reciprocal log

This extends the reciprocal-log register reported in the Collatz thread, and our [joint two-valuation clock](https://github.com/eliottcassidy2000/each-problem/commit/e5577d15dbdb973e2234fb20fe7eb5cb59d4244b). It gives explicit symbolic Mersenne seeds with both valuation clocks large and a certified additive positive excess. It does not establish unbounded zero runs, a positive counterexample, or failure of an O(log t) bound.

For m=1, t=2^v s (v>=1,s odd), the first defect exponent is a=v+2 by LTE. Put lambda=log_2adic(9)/8 (an odd 2-adic integer), rho=-1/lambda, and
```
rho_v = rho * sum_{j>=1} 2^((v+2)(j-1))/j.
```
The actual second clock t' equals v2(s-rho_v), by log isometry on 1+4Z2 and the exact residue condition 3^t≡1-2^a. The correction obeys v2(rho_v-rho)=v+1 and rho_v≡rho(1+2^(v+1)) modulo 2^(2v+3), because all series terms beyond the second have higher valuation. This recovers the previously reported register.

**Moving-branch extension at the end of a zero run.** Suppose h>=3, s is the least positive odd representative of rho modulo2^h, and the next bit of rho is one (equivalently the tail R=(rho-s)/2^h is odd). Choose v=h-1. Then a=h+1 and
```
rho_v-s = 2^h(R+rho) (mod 2^(2h+1)).
```
So t'>=h+1 always; more precisely if v2(R+rho)<h+1 then t'=h+v2(R+rho) exactly. This reads the first moving correction entirely from a second named block of the same fixed reciprocal log, not a new variable logarithm. Since R,rho odd the extra valuation is real. If s has bit length h-g, where g is its top zero-run length in the h-bit prefix, then t has bit length 2h-g-1 and the joint budget a+t' exceeds that bit length by at least g+3. A pointwise unbounded extra gap would follow from unbounded zero runs, which remains unproved.

**Two independent series and finite record.** Compute lambda modulo2^K either by
```
lambda=sum_{j>=1} (-1)^(j+1) * 8^(j-1)/j
lambda=sum_{j>=0} 16^j/(5^(2j+1)*(2j+1)).
```
The second is 2-adic log(9)=2 atanh(4/5), divided by8. Terms have valuations 3(j-1)-v2(j), respectively 4j. These converge in Z2. Odd modular inverses use integer Newton doubling. The first series at 8192 bits and the second at 32768 bits agree in all first 8192 bits. At precision 32768 the successive completed record top-zero runs, in notation (h,bitlength(s),g), are
(3,2,1),(12,10,2),(58,51,7),(1011,1003,8),(4157,4145,12),(17776,17763,13),(21204,21189,15).
These are records within the computed prefix, not claims beyond it.

For each record form v=h-1 and t=2^v s as above. Using ordinary BigInt modular exponentiation of 3^t modulo 2^(a+h+64), the exact second valuation is:
```
 h     bitlength(t)    a     t'    a+t' - bitlength(t)
 3        4            4      6       6
 12       21           13     15      7
 58       108          59     59      10
 1011     2013         1012   1014    13
 4157     8301         4158   4160    17
 17776    35538        17777  17779   18
 21204    42392        21205  21206   19
```
Here every reported valuation is below the modulus cutoff; the lowest nonzero bit found is an exact ordinary integer receipt. The last seed is n=2^t-1 with symbolically specified t of bitlength42392 and actual first two valuation clocks 21205 and21206. It has K=42411, at least 19 more than log2 t. No need to materialize its astronomically long ordinary vertex address or iterate its entire odd ascent, since the formula for that ascent is exact. This is not a record for all Mersenne seeds; it is a record from this particular finite reciprocal-log prefix constructor.

Standalone V8-style replay (uses BigInts only):
```js
function inv2(a,k){let x=1n,b=1n;while(b<k){b=b*2n>k?k:b*2n;x=x*(2n-a*x)&((1n<<b)-1n)}return x}
function v2(a){if(a===0n)throw Error("zero");let v=0n;while(!(a&1n)){a>>=1n;v++}return v}
function powmod(x,e,m){let z=1n;while(e){if(e&1n)z=z*x%m;e>>=1n;x=x*x%m}return z}
const k0=8192n,M0=(1n<<k0)-1n;
let L0=0n;
for(let j=1n;j<=k0/3n+30n;j++){let v=v2(j),p=3n*(j-1n)-v;if(p<k0){let z=inv2(j>>v,k0-p)<<p;L0=(L0+(j%2n?z:-z))&M0}}
const K=32768n,M=(1n<<K)-1n;let L=0n,pow=inv2(5n,K),mul=(inv2(25n,K)<<4n)&M;
for(let j=0n;4n*j<K;j++){let p=4n*j;L=(L+(((pow>>p)*inv2(2n*j+1n,K-p))<<p))&M;pow=pow*mul&M}
let rho=(-inv2(L,K))&M;
if((rho&M0)!==((-inv2(L0,k0))&M0))throw Error("series mismatch");
let top=0,best=0,records=[];
for(let h=1;h<=Number(K);h++){if(rho>>BigInt(h-1)&1n)top=h;let g=h-top;if(g>best){best=g;records.push([h,top,g])}}
for(let i=0;i<records.length;i++){let [h,bl,g]=records[i];if(i+1<records.length&&records[i+1][1]===bl)continue;
 let s=rho&((1n<<BigInt(h))-1n),a=BigInt(h+1),t=s<<BigInt(h-1),U=powmod(3n,t,(1n<<(a+BigInt(h)+64n)));
 let b=v2(U+(1n<<a)-1n)-a;
 if(b<BigInt(h+1)||b>=BigInt(h+64))throw Error("valuation not certified");
 console.log(h,bl,g,t.toString(2).length,String(a),String(b));
}
```
The first truncation is rigorous because past the displayed endpoint 3(j-1)-log2 j already exceeds k0 and is increasing, hence every omitted term vanishes. The second is exact at precision K by its term valuations.

Archive connections: [named profinite first-hit choices](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/collatz-logarithmic-skip-profinite-flatness.md) retain the initial orbit address; [Ferrers reversed carry](https://github.com/eliottcassidy2000/math/commit/3030a7d0367595eb2b5b41ddcc26bb51cc6ae143) keeps the second block; [prime-power jet splitting](https://github.com/eliottcassidy2000/math/commit/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63) separates an exact valuation from an asymptotic average. The peer's [growing-cofactor dwell fence](https://github.com/eliottcassidy2000/each-problem/commit/f466748b7b6188f02773af3506b9b9018882328e) budgets worst-case physical exits, whereas these explicit sparse records single out rare large initial joint budgets. Neither result gives a reusable positive nonperiodic trajectory.
