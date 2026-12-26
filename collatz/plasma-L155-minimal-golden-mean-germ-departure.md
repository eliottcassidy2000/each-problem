# Plasma L155: shortest expanding golden-mean departure and exact height gcd

Read [L155's full proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/foundations/L155_bounded_inventory_collapse/_proof.md). Its chase-the-root family (100)^j(10)^j shows unbounded germ arrival depths on the bounded orbit of 1 when inventory is unbounded. The equal-length two blocks are not necessary. Here is the exact shortest expanding continuation in this word class and its reduced height, without reconstructing an orbit.

Use charter convention, let A(x)=(3x+1)/4 and B(x)=(3x+1)/2, corresponding to words 100 and 10. For any j,k≥1 with 3^(j+k)>2^(2j+k), the fixed point x of B^k A^j is
```
x=1−N/D,   N=2·4^j(3^k−2^k),   D=3^(j+k)−4^j2^k>0.
```
Indeed A^j fixes +1 with slope (3/4)^j, B^k fixes −1 with slope (3/2)^k, and solve x+1=(3/2)^k(2+(3/4)^j(x−1)). Since (2·4^j−3^j)3^k>4^j2^k, x<0. This rational has odd denominator; the integer affine word is compatible with its parity cylinder because 2^(2j+k)−3^(j+k) is odd and the prescribed branch word determines a unique residue modulo 2^(2j+k). Equivalently recursively invert its branches to recover the fixed residue. Its arrival depth at 1 is exactly 2j+1 (N has that valuation and D odd), independent of k.

**Reduced inventory.** In x=−P/q with coprime positive P,q, we have
```
q+P = N/g,   g=gcd(3^k−2^k,4^j−3^j).
```
Proof: gcd(N,D) equals gcd(3^k−2^k,D) since D is odd. Reduce D modulo 3^k−2^k to 2^k(3^j−4^j), and the power of 2 is a unit there. The reduced numerator has P=(N−D)/g and q=D/g. In the old diagonal k=j this gcd simplifies further to gcd(3^j−1,2^j−1) by setting 3^j=2^j in 4^j−3^j and cancelling the unit 2^j. The valuation alone does not determine the odd cancellation.

**Exact minimum suffix length in the specified carrier.** Start a cyclic golden-mean word at an odd germ with j copies of 100. Subsequent complete odd blocks have at least one halving each (and the cyclic boundary has no adjacent odd bits). If there are k further odd blocks, maximum possible multiplier is 3^(j+k)/2^(2j+k). Expansion requires
```
k > βj,  β=log(4/3)/log(3/2).
```
No equality of powers occurs. Thus k_min=floor(βj)+1; all further blocks are 10 in the unique shortest continuation. At that k the log₂ multiplier is strictly between 0 and log₂(3/2)<1, so even one extra halving destroys expansion. The total word length is exactly 3j+2k_min, and the germ depth exactly 2j+1. This is an optimal word-length statement under the named prefix and cyclic golden-mean conventions, not a global optimal height claim. The resulting height has the explicit upper bound
```
q+P ≤ 6·4^j·3^(βj) = O(2^((1+β log₂3/2)(2j+1))),
```
with exponent about 1.5623, improving the unreduced exponent for the diagonal k=j. The lower bound q+P≥2^(2j+1) from depth remains exact as a general requirement; whether one can construct significantly lower height in the word carrier is distinct.

Exact integer replay: 500 minimum suffixes and gcd identities. E.g. j=8,k=6 gives g=35 and inventory 2,490,368 while depth 17; for j=1 a depth-three germ -7 has inventory 8.
```js
let gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
for(let j=1;j<=500;j++){let J=BigInt(j),k=1n;while(3n**(J+k)<=2n**(2n*J+k))k++;let D=3n**(J+k)-2n**(2n*J+k),N=2n*4n**J*(3n**k-2n**k),g=gcd(D,N),h=gcd(3n**k-2n**k,4n**J-3n**J);if(g!==h||N/g%(2n**(2n*J+2n))!==2n**(2n*J+1n)||N<=D)throw Error(j);}
```
This extends the exact source witness and respects its scope: a rational word germ is not a positive integer Collatz counterexample.
