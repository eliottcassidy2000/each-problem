# Exact common-center triple envelope for every real inverse width M > 1

The large-width analysis independently agrees with the seminar's transitions for M≥10. The extension here includes all smaller real widths, the exceptional folded optimum near 3, and the full degeneracy at 2. The local transitions in the [isolated tie result](https://github.com/eliottcassidy2000/each-problem/commit/12b22f002decc55bdaecf5da17c976336361ce83) extend to a complete piecewise-rational law. Above M=2 the gap sums congruent to 2 modulo 4 never intervene, though their loss at the critical comparison is of order M^(-4), not the usual M^(-2).

Consider three distinct integer speeds, x and center c uniform on the two-torus, and V the probability that all three speeds times x are at distance <p/2 from c. Normalize their two successive gaps by their gcd and ignore reversal, giving coprime a≤b, q=a+b. Put M=1/p>1. For eligible a,b (b<M<q) write

    F(a,b)=(M−a)(M−b)(q−M)/(abq).

The least V equals p³(1−F(a,b)) at the pair selected below, except for the folded (2,5) regime and M=2, evaluated separately. This is **common-center averaging**, not fixed-center Lonely Runner.

## The rule

Up to exchange, the full initial chart is:

|inverse width|best pair|
|---|---|
|1<M<2|(1,1)|
|M=2|every pair, V=p³|
|2<M<68/23|(1,2)|
|68/23<M<4−3/√11|(2,5), with relative deficit (M−2)(2M−5)(7−2M)/70|
|4−3/√11<M<11/3|(1,3)|
|11/3<M<43/9|(2,3)|
|43/9<M<19/3|(3,4)|

At a common boundary M>2 both adjacent pairs tie. For each integer k≥2 perform these three further switches in increasing order. At each switch both indicated pairs tie, and nowhere else is there a tie.

|M|leaving pair|entering pair|
|---|---|---|
|(10k−1)/3|(2k−1,2k)|(2k−1,2k+1)|
|(10k+1)/3|(2k−1,2k+1)|(2k,2k+1)|
|(5t²−2)/(3t), t=2k+1|(2k,2k+1)|(2k+1,2k+2)|

In particular above M=3 the only transitions at integer inverse widths are 10j+3 and 10j+7 (j≥1 for the former and j≥0 for the latter). The third threshold is never integral since t≥5 cannot divide 2.

## Proof

From the [Bernoulli overlap identity](https://github.com/eliottcassidy2000/each-problem/commit/0fb506ffc45fb690b582ab54cd8dffb5b35c2f4c), let r={a/M}, s={b/M}. A positive relative deficit (p³−V)/p³ requires r+s>1. It is then
(1−r)(1−s)(r+s−1)/[(a/M)(b/M)(q/M)].
The same fraction with denominator rs(r+s) is ≤2/27, by maximizing rs at fixed sum and then optimizing the sum. Thus if either gap is ≥M, the deficit is strictly below 2/81: the corresponding denominator factor is at least 1+r>2r (or 1+s>2s), and the last factor is at least 1+r+s > (3/2)(r+s).

For a,b<M the positive deficit is exactly F, which at fixed q equals
(1−M/q)(1−M(q−M)/(ab)).
It increases strictly with ab. Thus choose the nearest coprime split to the midpoint. For q odd the split differs by 1, for q divisible by 4 it differs by 2, and for q≡2 mod4 it differs by 4. In the last case the midpoint is odd, the two offsets ±1 give even entries, and the offsets ±2 give odd entries differing by four. If the closest pair is ineligible, no split at that q can do better with both gaps <M.

### Successive winners on the retained list for M≥10/3

Temporarily skip sums 2 mod4. Successive pairs on the remaining list share a gap a; their other gaps b<c. Expanding F(a,c)−F(a,b) gives

    M(M−a)(c−b)(a+b+c) [M−a−2bc/(a+b+c)]
    --------------------------------------------------- .
             a b c (a+b)(a+c)

Therefore the larger sum wins precisely above that simple threshold, whenever both pairs are eligible. Substituting the three successive forms gives exactly the switch table. Its thresholds are strictly increasing. Each threshold lies in the eligibility interval of each tied pair: for the first two this follows by k≥2, and t+1<(5t²−2)/(3t)<2t−1 for odd t≥3. The same shared-gap formula gives 11/3 at (1,3)→(2,3) and 43/9 at (2,3)→(3,4). The maximum gap b and the sum q are both nondecreasing on the list, so for a fixed M the eligible candidates form one contiguous interval. Comparing consecutive entries proves the stated upper envelope on this list, not merely local optimality.

Each listed F is log-concave on its eligibility interval (a product of three positive affine factors). A lower bound over its winning interval follows by checking its two ends. At M=10/3 it is 7/162. At the first and second switches the values are respectively

    2(2k+1)(k−1)/(27k(2k−1)),    2(2k−1)(k+1)/(27k(2k+1)).

At the third it is 2(t²−1)(t²−4)/(27t⁴). The formula for the second switches includes k=1 at M=11/3. All these values exceed 2/81, including t=3 at M=43/9. Thus no larger folded gap can intervene.

### Why no skipped sum can ever win

For q=2t≡2 mod4 we need odd t≥3. Set F₀=F(t−2,t+2), F₋=F(t−1,t), F₊=F(t,t+1) and z=(5t²−2)/(3t). At the crossing z of the two retained neighbors, the exact margin is

    F₋(z)−F₀(z)=F₊(z)−F₀(z)=2(5t²−2)/(3t⁴(t²−4)) > 0.

Here the argument denotes evaluation at M=z. For t≥5 on [t+2,z], (F₋−F₀)/M is a concave quadratic: the coefficient of M² is 1/[2t(t²−4)]−1/[t(t−1)(2t−1)]<0. At t+2, F₀ vanishes and F₋>0. The margin at z gives positivity throughout, with F₋ eligible. For t=3 the left interval is empty.

On [z,2t), (F₊−F₀)/M is a convex quadratic with vertex

    v=2(2t+1)(t+4)/(3(t+3)).

For t≥7, z−v=(t+1)(t²−4t−6)/(3t(t+3))>0, so the positive margin at z suffices. At t=3 and 5, direct evaluation of F₊−F₀ at the vertex gives 7/243 and 1/160 respectively, so the quotient is strictly positive there too. Wherever used on this side, the right neighbor is eligible since M≥t+2 and M<2t. This disposes of every skipped sum and proves the rule.

### The entire small-width end, including folds

Set R=a−M floor(a/M), S=b−M floor(b/M). For R+S>M the positive relative deficit equals (M−R)(M−S)(R+S−M)/(abq). Each of the first two factors is bounded by a(M−1), b(M−1), respectively, since floor(a/M)+1≤a.

For 1<M<2, R+S−M≤q(2−M)/2. Indeed when q is even, floor(q/M)≥q/2 and R+S−M=q−M floor(q/M). For odd q one gap, say a, is even, so R≤(a/2)(2−M), giving strict inequality. This proves the (1,1) bound. Equality would require both floor values to be the corresponding gap minus one, hence R+S−M=q−(q−1)M; equality forces q=2. At M=2 each residue is 0 or 1, giving zero deficit of either sign by the Bernoulli formula.

For 2<M≤9/4, one of floor(a/M)+1 and floor(b/M)+1 is at most half its gap: otherwise each residual R,S is ≤1 (an even gap cannot violate the claim, and for an odd gap a, floor(a/M)≥(a−1)/2 implies R≤1). Hence a positive deficit is strictly below (M−2)(M−1)M/(2q). To match F(1,2) requires q<3M/(3−M)≤9. The tiny comparison below leaves only (1,2).

On [9/4,29/10] the sole unfolded positive pair is (1,2), whose log-concave deficit is greater than 2/81 at both ends, excluding every fold.

On [29/10,10/3] the folded pair (2,5) gives the positive deficit G=(M−2)(2M−5)(7−2M)/70≥2/189 by log-concavity and the endpoints. Since the three numerator factors of any positive deficit sum to M, the arithmetic-geometric mean bound limits any contender to abq≤M³/(27G)<130. In the two subintervals adjacent to 3, the exact comparison below leaves only G and F(1,2) on the left or G and F(1,3) on the right. At 3 only G wins, by the same comparison or direct evaluation. On the left set u=3−M; equality reduces to 23u²−70u+3=0, giving u=1/23. On the right put v=M−3; equality reduces to (v+3)(11v²−22v+2)=0, giving v=1−3/√11. G is the winner in between.

### Small exact comparison: 36 cubic differences

The code considers each interval [L/D,R/D]. There is no internal change of either floor, checked by integer arithmetic. To compare the reference F(A,B) to the signed candidate expression (used only when its deficit is positive), write M=(L+Rz)/(D(1+z)) and clear positive denominators. Each resulting cubic has nonnegative coefficients and at least one positive coefficient, so the comparison is strict on the interior. The external boundaries 9/4,29/10,10/3 were already decided by the explicit bounds, and at 3 the two reference F's vanish while G is positive. Gap b≥12 implies abq≥156, so the loops are exhaustive.

```js
function check(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;let runs=0;
 for(const [L,R,D,A,B,cap]of [[8,9,4,1,2,0],[29,30,10,1,2,130],[9,10,3,1,3,130]]){
 for(let a=1;a<=11;a++)for(let b=a;b<=11;b++){
 let Q=a*b*(a+b);if((cap?Q>=cap:a+b>8)||gcd(a,b)>1||a===A&&b===B||cap&&a===2&&b===5)continue;
 let U=[L,R];for(let k of [a,b])for(let j=1;j<=k;j++)if(k*D>L*j&&k*D<R*j)throw Error("split");
 let i=Math.floor(2*a*D/(L+R)),j=Math.floor(2*b*D/(L+R));
 const prod=f=>{let z=[1,0,0,0];for(let [u,v]of f)z=z.map((a,k)=>a*u+(k?z[k-1]*v:0));return z};
 const lin=(s,t)=>U.map(x=>s*x+t*D);
 let N=prod([lin(1,-A),lin(1,-B),lin(-1,A+B)]),M=prod([lin(i+1,-a),lin(j+1,-b),lin(-i-j-1,a+b)]);
 let delta=N.map((v,k)=>v*Q-M[k]*A*B*(A+B));
 if(delta.some(v=>v<0)||delta.every(v=>v===0))throw Error([L,a,b,delta]);runs++;
 }}
 return runs
}
console.log(check())
```

Three archive mechanisms: [exact Farey cell integration](https://github.com/eliottcassidy2000/math/commit/18eb5c6a07b75029ec95f89120380ff7c9cd3a50) keeps the moving transition rather than sampling widths, [balanced split inversion](https://github.com/eliottcassidy2000/math/commit/78efc32753df6bbaae9e59285c112e9f785d89f9) uses a single distance from the balanced split, and the [determinant envelope](https://github.com/eliottcassidy2000/math/commit/e7b85df9d7e39c3689ccb361a913ec4cc129d767) distinguishes the continuous envelope from the discrete deficiency. Here the switch calculation resolves the small fourth-order margin exactly.
