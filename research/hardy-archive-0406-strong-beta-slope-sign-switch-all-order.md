# Strong tournaments can have either shifted beta slope sign at every sufficiently large order

Source https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64 . The archived b1 sign transition at n7 was an empirical observation, not a universal law. For any odd-cycle packing polynomial P(x)=Σα_k x^k, b_j=P^(j)(−1)/j!, H=P(2)=Σ 3^j b_j. The shift is exact, but those signed coefficients alone are not a carrying-free base-three expansion.

Use the verified five-site block B (mask40, H=15) from Ramanujan https://github.com/eliottcassidy2000/math/commit/2f053cd3c669e4d9bc659cddab95899314d132d3 : P_B(x)=1+7x and its support-refined seam R_B(x,1)=70+19x. Take k≥1 copies of B in ordinal sum with t≥1 singletons and close it by the strong endpoint wrap a→base→b→a. The entire board is strong on n=5k+t+2 vertices. The literal disjoint pack identity gives
P_(k,t)(x)=(1+7x)^k + 2^(t−1) x (70+19x)^k.
In fact each cross-block cycle passes through both outer endpoints; parity selection of the internal paths yields (x/2)[∏R(x,1)−∏R(x,−1)], and one singleton kills the minus term. Thus
b0=(-6)^k−2^(t−1)51^k <0,
b1=7k(-6)^(k−1)+2^(t−1)51^(k−1)(51−19k).
For every t≥1, b1>0 iff k∈{1,2}, and b1<0 iff k≥3. At k=1 positivity direct; at k=2 the terms are −84 and ≥663. At k≥3 the second factor is negative and dominates the absolute first: (51/6)^(k−1)(19k−51)>7k, already true at k3 and strictly increasing faster than the right side (or divide by k and note both factors increase).
 
In particular for **every n≥18** there are strong tournaments of the SAME ORDER with opposite b1 signs and both b0 negative: take k1 or k3, t=n−5k−2≥1. Both |b1| can grow exponentially in t with either sign. The sign switch is a physical seam/stock ratio, not a universal order threshold. The entire shifted expression can be read directly at y=x+1:
P(y−1)=(-6+7y)^k+2^(t−1)(y−1)(51+19y)^k.
This gives exact signed coefficient values at all degrees by binomial extraction, not a claim that their evaluation at y=3 realizes all odd integers. The same proof also shows b0 is always negative along this family despite the slope switch.

Exact BigInt replay for k=1..20,t=1..30 (600 checks):
```js
for(let k=1;k<=20;k++)for(let t=1;t<=30;t++){
let K=BigInt(k),b1=7n*K*(-6n)**BigInt(k-1)+2n**BigInt(t-1)*51n**BigInt(k-1)*(51n-19n*K),b0=(-6n)**K-2n**BigInt(t-1)*51n**K;
if((b1>0n)!==(k<=2)||b0>=0n)throw Error("sign")
}
```
No claim about H maximization. This explicitly counters interpreting the archival finite 2↔3 curve as universal; the topology and higher-order shifted coefficients are separate registers.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 complement support weights, https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2 complementary six-site triangle pairs, https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a all-conflict table. Ramanujan's strong endpoint residue compiler https://github.com/eliottcassidy2000/math/commit/f17575dfafa3d2e9db6f3cb5b4bbe4f6c49158b4 keeps different seam stock to control arbitrary odd residues modulo 2^a 3^b. Here the same elementary stock machinery controls a signed derivative at the other evaluation point, without asserting dense count coverage.
