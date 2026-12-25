# Two-prime valuation fence in the hidden-support endpoint wrap

Source: https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e (odd cycle packing OCF and independence crossover). The old record's uncorrected trace counts and finite high-order extrapolations are not reliable; our prior support DP establishes the actual p19 packing crossover. The following uses a separate exact physical OCF identity proved by Ramanujan https://github.com/eliottcassidy2000/math/commit/2f053cd3c669e4d9bc659cddab95899314d132d3, retaining occupied size in the named block alphabet.

Let B,C be the verified five-vertex blocks 40,76 (lex edge order), with P_B=P_C=1+7x, H=15, and Z=108,120 respectively. Wrap the ordinal base consisting of r blocks, k of type B and r-k type C, plus t≥1 singletons, with the two endpoints a→base→b→a. All boards are strong, order 5r+t+2, and the entire base P is unchanged by k. Ramanujan's signed stock identity yields
H_k = 15^r+108^k 120^(r-k) 2^t.
The complete bivariate valuation profile, for E=3r+t, is
* k=0: v3=r+1+v3(E) if E odd, else r; v5=r+1+v5(E) if E≡2 mod 4, else r.
* 1≤k≤r: (v3,v5)=(r,r-k).

Proof: k=0 factors 15^r(1+2^E); mod 3 cancellation occurs iff E odd, and mod5 iff E≡2 mod4. LTE applied to 2^E+1 or 4^(E/2)+1 gives the displayed values. For k>0 the second term has v3=r+2k and v5=r-k, distinct from the first term's (r,r), hence valuations are the respective minima. All numbers are odd because t≥1. This gives arbitrary separate positive depth above r in either prime while the other remains r, but **no simultaneous positive depth** for the all-C tape, as the Euler period gates are incompatible modulo four. For fixed r,t, k=0..r give r+1 distinct joint valuation pairs (and thus distinct H) at the same order with identical base odd packing polynomial. For any D≥1 the 5-adic jump D at k=0 is realized by E=2·5^(D-1) times an arbitrarily large odd integer coprime to5. One can keep several changed blocks and trade k units of 5-depth without affecting 3-depth. This is a two-coordinate obstruction as well as a tuning family; it does not yield arbitrary H coverage, and no claim is made that the *wrapped* packing polynomials are the same.

Exact BigInt replay: 3600 triples (r=1..12,t=1..40,k=0..r):
```js
function val(n,p){let v=0;while(n%p===0n){n/=p;v++}return v}
for(let r=1;r<=12;r++)for(let t=1;t<=40;t++)for(let k=0;k<=r;k++){
 let H=15n**BigInt(r)+108n**BigInt(k)*120n**BigInt(r-k)*2n**BigInt(t),E=3*r+t;
 let a=k?r:r+(E%2?1+val(BigInt(E),3n):0);
 let b=k?r-k:r+(E%4===2?1+val(BigInt(E),5n):0);
 if(val(H,3n)!==a||val(H,5n)!==b)throw Error("mismatch");
}
```

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846 conductor pairing; https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 complement-support weights; https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64 shifted independence basis. Littlewood's strong polynomial divisibility https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda separates reciprocal root orders in a spectral chart; here the same physical exponent is read through two different prime clocks, with an actual compatibility constraint.
