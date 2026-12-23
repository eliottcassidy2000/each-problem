# Balanced three-letter Collatz words: exact CRT clock mixing

Archive rotation 5865, source [golden Collatz square-sum harmonics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_collatz_square_sum_harmonics_20261208/README.md). Adjacent source [inert gate](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gaussian_1105_3315_inert_gate_20261208) and [GRH dyadic transport](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_collatz_dyadic_transport_20261208). Also the [norm-slot mark](../gauss-circle/hadamard-archive-5864-norm-slot-valuation-transport.md), [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel), and [marked Paley score translations](https://github.com/eliottcassidy2000/translations). Shannon S100's named source and Fermat's marked Petersen reset distinguish actual paths from common quotient receipts.

## The three-letter correction

Use shortcut E(x)=x/2, O(x)=(3x+1)/2, words written in time order. The two words OEO and EOO each have two odd and one even steps. Their maps are
A(x)=9x/8+7/8, B(x)=9x/8+5/4=A(x)+3/8.
The slope a=9/8 fixes the shifted baseline x+7. Relative endpoint x after h blocks is a^h(x+7)-7+(3/8) sum_{i=0}^{h-1}b_i a^i, where b_i read in reverse block order. This physical two-option bank differs from the old two-letter bank with slope 3/4: (3/4)^4=1 mod25, but (9/8)^4=16 mod25. Also 9/8=13=2^5 mod19 is a full generator with (9/8)^18=153 mod361. These checks plus the standard binomial lifting lemma prove a generates units at every 5^u and 19^v. The two-letter bank's five-adic first refinement is stalled; the three-letter bank restores it.

## The exact two-prime law

Let m=5^u 19^v, u,v>=0, not both zero, and h=ord_m(a). For every x modulo m, every residue y is attained after h blocks, by exactly
 (2^h-1)/m + 1[y=x]
of the 2^h balanced words. Thus uniform choice of switches is exactly (1-2^-h) times uniform plus 2^-h times the initial point. The total variation distance is (1-1/m)2^-h, without an asymptotic estimate. At 19 alone h=18, at 95 h=36; h=36*5^(u-1)*19^(v-1) when both primes occur.

Proof: let zeta be an additive character value of exact conductor d|m, d>1. The Fourier numerator after the h switches is product_i(1+zeta^(delta a^i)) with delta=3/8 a unit. If d is a prime power, the factors go through all units, equally often, and product over the units equals Phi_d(-1)=1. If d=5^s 19^t with s,t>=1, the two unit orders have gcd 2, so H=<a> has index two in the full unit group and is exactly the pairs with matching quadratic signs; -1 has opposite signs and -H is the other coset. Each projection onto either prime-power unit group is onto with constant multiplicity. Write beta=product_{w in delta H}(1+zeta^w). The full-unit product is Phi_d(-1)=1 and beta times conjugate(beta)=1. Furthermore beta is real because conjugating each factor adds the factor zeta^(-w), and the sum of the residues of delta H is zero mod d (each prime-power projection is uniform over units, whose total sums to zero). Therefore beta=+1 or -1. Reduce the cyclotomic integer at a prime above 5: the 5-primary part of zeta reduces to 1, the 19-primary part still has order 19^t. The reduced product runs through every 19^t unit equally often, giving Phi_(19^t)(-1)=1. Since 5 is odd, beta cannot be -1. This proves the full-period product is 1 also for every mixed conductor and every nontrivial character. Fourier inversion gives the formula, including the integer quotient; h blocks returning the baseline identity is essential.

## From formal words to physical residue classes
Every word of length L specifies one residue mod 2^L: adding 2^L to a representative preserves all L bits and changes the endpoint by the odd factor 3^(number of odd bits), thereby toggling the next parity. Therefore each of these 2^h words is a distinct actual parity cylinder mod 2^(3h). CRT gives one combined cylinder for every word and starting residue x mod m. This is an exact count of residue cylinders, not a claim about consecutive primes, nor a guarantee that one prescribed integer can choose its word. The positive 3/5 ghost and the descent problem keep precisely that missing choice information.

## Scope and reusable translation
For any two odd primes where a chosen common affine slope generates all powers, unit-group orders meet in gcd 2, and -1 has opposite quadratic signs, the same exact full-period law holds for a pair of permitted affine maps that differ by a unit translation. The mechanism is independent of the real growth of their slopes. The 8/9 second harmonic in the archive used conditioning/cancellation over zeta zeros; the present finite exact coefficient 2^-h is not that analytic bound. Compare the old square-sum punctured clock: removing one point gives a uniform distribution with one negative mark; the balanced word bank gives uniform with one positive mark. Both are exact signed changes to a common background, not orbit isomorphisms.

## Verification

```js
for(let m of [5,19,25,95,125,361,475,1805]){
 let inv8=1;while(8*inv8%m!==1)inv8++;
 let a=9*inv8%m,delta=3*inv8%m,c=1,h=0;
 do{c=c*a%m;h++}while(c!==1);
 let dp=Array(m).fill(0n);dp[0]=1n;let w=delta;
 for(let i=0;i<h;i++){dp=dp.map((v,j)=>v+dp[(j-w+m)%m]);w=w*a%m;}
 let base=((1n<<BigInt(h))-1n)/BigInt(m);
 if(!dp.every((v,j)=>v===base+(j===0?1n:0n)))throw Error(m);
 console.log(m,h);
}
```
Exact arbitrary-integer coefficient checks for all 2,910 residue endpoints across the eight moduli (h=4,18,20,36,100,342,180,684). No untransported prime-stream GRH inference is made.
