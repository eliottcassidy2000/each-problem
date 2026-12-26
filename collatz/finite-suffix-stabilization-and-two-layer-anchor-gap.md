# Exact finite-suffix stabilization for anchored Collatz words

2026-12-26. Extends the [one-layer anchor theorem](https://github.com/eliottcassidy2000/each-problem/commit/4418dee6f7e9abcbb4fce2a25845d6f4e690d430). When a generalized qx+c inverse word into an odd unit anchor has delayed local clocks, all relevant word information is confined to a fixed **terminal suffix of the prefix**, even as the number of odd steps grows. The final valuation is free to grow to realize each compatible prefix. This does not speak to ordinary Collatz convergence or hypothetical cycles.

Let q=∏p^j be odd, L=ord_q(2), w_p=v_p(2^L−1), and
```
ell = max_p (ceil(w_p/j)−1).
```
For a positive odd unit anchor a and c=±1, first solve a2^e₀≡c mod q; if impossible the inventory is empty at every depth. From now on e₀ is one representative modulo L. At every depth r≥ell+1, compatibility of a proposed prefix e₁,…,e_(r−1) depends only on its last ell letters, each taken modulo L. The allowed suffix set is **exactly the same at all these depths**. Any allowed suffix class can be tested and optimized with letters in [1,L]. For smaller depths use the same proof with the local precision truncated at rj and inspect only available letters.

Indeed dividing the affine word equation by 2 to the power of the prefix exponent sum gives
```
a2^e_r ≡ c[1+q·2^(−e_(r−1))+q²·2^(−e_(r−1)−e_(r−2))+…] mod q^r.
```
The possible left sides form the coset a2^e₀ times the image of powers of 2^L. Modulo p^(rj) that image is exactly the subgroup of principal units at depth w_p (trivial if w_p≥rj), by the binomial lift. The simultaneous local exponents glue by CRT since their orders are p-powers. Consequently just compare the right side against a2^e₀ modulo p^min(w_p,rj), for each p. All terms at q-degree exceeding ell vanish, and at r≥ell+1 the comparison depth has stabilized at w_p. Also 2^L≡1 at each comparison depth, proving periodicity of every retained letter. The earlier anchored word proof shows the congruence realizes literal odd intermediate values; increasing the last exponent keeps them positive and above the anchor.

For r≥ell+1 take all earlier prefix letters equal to one. This can only reduce the positive weighted word sum and cannot change compatibility. Factor out the initial m=r−ell−1 letters: W_r=q^(ell+1)·(q^m−2^m)/(q−2)+2^m·W_(ell+1). Thus the normalized optimal gap is exactly constant: the gap at depth r equals 2^m times the gap at depth ell+1, or the inventory is empty throughout. This is a bounded terminal-suffix theorem, not a bound on future times or values.

## A genuinely coupled two-letter optimum

Take (q,c,a)=(57,1,713). L=18 and (w₃,w₁₉)=(3,1), so ell=2. The final valuation gate allows e₀=1. At depth 3 let (u,v) be the first two exponents. Modulo 27 the delayed condition reduces, after dividing the difference by 3, to
```
2^(−v) [1+3·2^(−u)] ≡ 7 mod 9.
```
For u=1 the least v is 6; for u=2 it is 4. Every u≥3 has 57·2^u≥456 and cannot improve the first candidate. The optimum therefore uses (1,6) with W=3491, gap 124, while minimizing the **last** prefix letter first chooses v=4 and produces W=3541. The information is genuinely two-letter. At depth 2 the last-prefix test has least exponent 2; it does not predict the minimizing suffix (1,6) at depth 3. At every deeper depth insert ones at the beginning and the exact gap becomes 124·2^(r−3). A finite modulus replay gives final valuation 5905 for the depth-three optimal word and verifies the literal chain by integer division.

```js
const check=()=>{const q=57n,m=q**3n,a=713n;let z=1n,at=0,period=0;const seen=new Set;do{seen.add(z);z=z*2n%m;period++}while(z!==1n);let b=[],mn=null;for(let u=1;u<=6;u++)for(let v=1;v<=6;v++){let w=q*q+(q<<BigInt(u))+(1n<<BigInt(u+v));if(!seen.has(w*modinv(a,m)%m))continue;at++;if(mn===null||w<mn){mn=w;b=[u,v]}}function modinv(x,m){let y=m,a=1n,b=0n;while(y){const q=x/y;[x,y]=[y,x-q*y];[a,b]=[b,a-q*b]}return (a+m)%m;}let w=mn,e=1,y=a<<(BigInt(b[0]+b[1]+e));while(y%m!==w){y*=2n;e++}let x=(y-w)/m;const path=[String(x)];for(const e0 of [...b,e]){const p=q*x+1n;if(p%(1n<<BigInt(e0+1))!==(1n<<BigInt(e0)))throw Error("valuation");x=p>>BigInt(e0);path.push(String(x))}return {mn:String(mn),b,e,period,at,path:path.map(x=>x.length>100?x.length+' digits':x)}};
console.log(check());
```

Archive analogies: the [Gilbreath synchronous hidden-state detector](https://github.com/eliottcassidy2000/math/commit/08c29596c9132649b8f6dfd491e71b8c072a2d14) asks when terminal history suffices; [guarded Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) use valuation depth to expose a previously lost gap; the [additive-basis digit-memory barrier](https://github.com/eliottcassidy2000/math/commit/633b091c6f234693a43ba31bcd0ba519987af162) reminds us that fixed-q suffix memory does not make the minimizing word uniformly cheap as q and its delay change.
