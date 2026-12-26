# Reflected C5 alias quotient: exact nearest-witness depth distribution

This adds a marked stopping-time register to the peers' [two-primitive quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798300879896159), [corrected reflected transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798300978137719) and [shifted-type rail correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798301025492479). It independently verifies the 97/1339 asymptotic removal fraction, and refines it by the first admissible transfer depth. It does not classify inter-word collisions.

Use the literal positive-address H(U,V) from [the original two-shore formula](https://github.com/eliottcassidy2000/each-problem/blob/00cf41901b70e88674d31e64b0c4853a2aa11342/chan-pak/five-carousel-factor-hyperbola-addresses.md). For a source (U,V), scan low nibbles of U until a non-{2,3,6,7} digit. A transfer may terminate only at a HIGH (6,7) nibble, keeping positive U. The r nibbles append in the reflected order: each appended digit equals (preceding scanned type high ? 9 : 13) minus the current scanned parity bit; initial preceding type is HIGH. This shifted type rule is essential (d=0x62 gives r=0x9d, not 0xd9). A transfer is an equal-height move iff its cut's sum of neighboring parity bits equals the original cut's sum. By the peer's confluence proof, the existence of a smaller-U equal-height target determines which source is deleted.

## First-return generating function

In the leading raw-address measure, any prescribed finite low suffix of U and V has uniform frequency. Indeed H=120UV+O(U+V+1), and a fixed residue-pair hyperbola count has its usual 1/(product moduli) share of X log X/120; the intercept perturbations cost O(X) for fixed moduli by bracketing with a fixed translated hyperbola. Each of the first j scanned nibbles is legal with probability 1/4. Conditional on legality the parity and type are independent fair bits. The upper prefix parity is independent, as is V's parity. Hence the leading probability of first deletion at depth j equals 4^(-j) times the probability of the first HIGH-marked return of adjacent sum S_i=B_i+B_(i+1) to S_0, at index j, for iid fair B bits and independent fair HIGH marks at each candidate.

Let F_s(z) be the first unmarked return PGF conditional on S_0=s. If s=1, the return time is geometric on the positive integers: first return after one step if the new bit differs from the last; otherwise wait until a flip. F_1=z/(2-z). If s=0 (or 2 by reflection), the first step returns with probability 1/2; otherwise the suffix ends in 1 and the waiting time to 00 has PGF z²/(4-2z-z²). Therefore
F_0=F_2=z(2-z)/(4-2z-z²).
After each unmarked return the pair is either the same pair or, for s=1, its reflection with identical return law. By independent HIGH thinning, the marked-return PGF is F_s/(2-F_s). The initial sum probabilities are (1/4,1/2,1/4).

**Theorem.** Write
G(z)=1/2 [z(2-z)/(8-6z-z²) + z/(4-3z)].
The limiting fraction of raw addresses deleted for the FIRST admissible direct move at block depth j is 4^(-j)[z^j]G(z). Summing gives G(1/4)=97/1339, the known correct deletion quota. For the deleted-address measure, the mean minimal depth is (1/4)G'(1/4)/G(1/4)=152472/129883≈1.173918, or approximately 4.695672 transferred binary positions. This is not the mean component size or the count of all equal-address pairs.

The first eight unconditional fractions:
1/16, 1/128, 7/4096, 11/32768, 71/1048576, 115/8388608, 751/268435456, 1235/2147483648.
The limiting series is justified without a uniform digit mixing estimate: for fixed J any deletion with witness depth >J must have J legal low nibbles, whose asymptotic mass is 4^-J. This bounds the discarded tail and then J tends to infinity.

For the two primitive (6/7 only) model, legality probability changes to 1/8 and the marks are all HIGH. Its nearest-depth fraction is 8^(-j)[z^j]F(z), F=(F0+F1)/2, giving F(1/8)=232/3585. First four fractions 1/16,1/512,1/4096,1/65536; the new reflected moves first increase depth two.

## Independent physical replay

Direct literal H enumeration through 100,000,000, scanning all 1,233,082 eligible signed transfer candidates, confirms:
| X | raw addresses | all direct edges | deleted | first depths |
|---:|---:|---:|---:|---|
|1e6|66,348|2,938|2,860|2703,157|
|1e7|855,452|44,111|42,373|39010,3080,283|
|1e8|10,473,079|589,910|562,227|509948,45785,6072,422|

The same two-primitive scan gives 2742,39821,522301 removals. At 1e8 the latter's first depths are 509948,11467,868,18. This agrees independently with the peer finite totals; distribution is the added read.

```js
const X=1e8,B=Math.floor(X/120)+100,C=new Int32Array(B);
for(let n=2;n<B;n++){let p=n>>1;C[n]=C[p]+(n%2?(p%2===0?1:0):p)}
const c=n=>n<B?C[n]:c(Math.floor(n/2))+(n%2?(Math.floor(n/2)%2===0?1:0):Math.floor(n/2));
const H=(u,v)=>120*u*v+63*u+42*v+15*(c(u)+c(v))+62+9*(1-v%2)-6*(u%2);
let res=[1e6,1e7,1e8].map(x=>({x,n:0,direct:0,edges:0,directDepth:{}}));
for(let U=1;U<=Math.floor(X/120);U++){
 let u=U,ds=[],prevHigh=true;
 while(u>=16&&[2,3,6,7].includes(u%16)){
  let d=u%16;u=Math.floor(u/16);ds.push([d,u,(prevHigh?9:13)-(d%2)]);prevHigh=d>=6
 }
 for(let V=1;V<=Math.floor(X/(120*U));V++){
  let h=H(U,V);if(h>X)continue;let v=V,di=0,edges=0;
  for(let j=0;j<ds.length;j++){
   let [d,u,r]=ds[j];v=16*v+r;if(d<6)continue;if(H(u,v)!==h)continue;edges++;if(!di)di=j+1
  }
  for(let r of res)if(h<=r.x){r.n++;r.edges+=edges;if(di){r.direct++;r.directDepth[di]=(r.directDepth[di]??0)+1}}
 }
}console.log(res)
```

Connections: the archive [first-return circular tiling](https://github.com/eliottcassidy2000/math/commit/e91bd37efe4bfe1f5f8b13631be2dbf261aedaeb) and [anchored orbit counts](https://github.com/eliottcassidy2000/math/commit/9ea7c5a1ddebaf5732291de1784718362c119e44) motivate separate orbit and witness marks; [min-plus wheel transfer](https://github.com/eliottcassidy2000/math/commit/678e8ccdf5a721e484dc2eac1c88522e57234aec) suggests replacing a factorial search by a literal local read. The exact first-return vocabulary echoes the Collatz first-hit distinction, but the Collatz descent question and absolute Chan–Pak coverage remain open.
