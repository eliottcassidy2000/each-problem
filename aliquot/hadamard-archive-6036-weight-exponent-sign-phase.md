# S6036 — weight-exponent sign phases in the decimal-20 divisor measure

Source [decimal-20 boundary of the signed proper-divisor measure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_ending_divisor_transport_20261209/README.md). It proves the Fourier product for any positive weight exponent u, but signs and numerical comparisons only at u=1. We establish the exact infinitesimal-u asymmetry and the entire u>=1 sign phase, uniformly across dyadic strata. Adjacent [prime-current tetrahedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_flow_tetrahedron_magic_fruit_20261209/README.md) separates actual signed pairing from coarse marginals.

Use the source's roots M=2^j m, gcd(m,10)=1, conditioned root residue fixed if desired, and proper complementary divisors weighted by A^u. Set

    F_d(u)=sum_(l≡d mod10) 1/(l^u r(l)),
    Delta_d(u)=sum_(l≡d mod10) chi4(l)/(l^u r(l)),
    B_j(u)=sum_(e=0..2j) 2^(-eu).

Here r(l)=prod p^ceil(v_p(l)/2). All four sums converge for u>0 by the Euler products (not the weaker single-term sqrt(l) bound for very small u). The normalized negative fraction on row d is

    n_j(d;u)=(1/2)(1−(B_j Delta_d−[d=1])/(B_j F_d−[d=1])).

The subtraction is the single top proper-divisor removal. The row label is the odd complementary factor, not the original divisor's terminal digit (for a fixed root label apply the source's t²d^(-1)).

## 1. Exact first-order sign at u→0+

For a character eta of (Z/20Z)^*, the source product rearranges exactly as

    sum_l eta(l)/(l^u r(l)) =
       L(u+1,eta) L(2u+1,eta²) / L(2u+2,eta²),

where L denotes Dirichlet L with the primes dividing 10 omitted. Indeed 1+eta p^(-u-1)=(1−eta² p^(-2u-2))/(1−eta p^(-u-1)).

Identify unit classes mod10 with (Z/5Z)^*. Fourier inversion for unsigned F_d uses the four even characters of this group; for Delta_d extend each of these by chi4. Only the trivial even character has a double pole at u=0. Its residue factors are 2/5 and 1/5 for L(1+u) and L(1+2u), respectively; the denominator tends to L(2,principal)=zeta(2)(1−1/4)(1−1/25)=3pi²/25. Divide by four for row extraction. Thus

    F_d(u)=1/(6pi² u²)+O(1/u).

For the signed read the only poles are simple and come from eta=chi4 and chi4*chi5 (chi5 the real quadratic mod5 character), whose squares are principal. The first L-value at 1 is pi/5 (remove 5 from the Dirichlet beta value pi/4); the second is pi/sqrt(5), the odd real primitive character mod20 with positive signs on 1,3,7,9 and negative signs on 11,13,17,19. For clarity this follows directly from the standard odd real character L(1) Fourier formula: the weighted sum of the eight unit labels is −40 and the conductor is 20. Hence

    Delta_d(u)=(1+sqrt(5) chi5(d))/(12pi u)+O(1).

Combining the poles gives the exact sign emergence:

    n_j(d;u)=1/2 − (pi/4)(1+sqrt(5) chi5(d)) u + O(u²),

uniformly in every dyadic j including a divergent choice of j=j(u), because B_j>=1 and the one-line subtraction changes the signed-to-total ratio only by O(u²). Thus **all** rows approach one half, but approach it from opposite sides by the Legendre sign mod5: d=1,9 from below, d=3,7 from above. The signed pole has order one whereas the unsigned pole has order two. This is not a heuristic about prime-ending transition independence.

## 2. Entire u>=1 sign phase, no additional threshold unknown there

For each row the first nontrivial term dominates the entire *opposite-sign* tail at u=1 (exact bounds below):
- for d=1 after removing l=1, first l=11 has negative weight 1/121; all positive nontrivial terms sum <0.006208;
- d=3 first l=3 negative 1/9; positive terms total <0.008161;
- d=7 first l=7 negative 1/49; positive total <0.005493;
- d=9 first l=9 positive 1/27; negative total <0.004758.

Every opposing term has l larger than the listed first l. When u increases from one, normalizing by the weight of the first term multiplies every opposing contribution by (l_first/l)^(u−1)<=1. So the same strict comparisons hold at every u>=1.

For d=1 and j>=1, the entire negative tail F_- is <=0.010667*11^(−(u−1)) for u>=1. This is strictly smaller than (2/3)2^(−u), already at u=1 and decaying faster. Since B_j>=1+2^(−u), we have F_-<2^(−u)/(1+2^(−u))<=1−1/B_j. Hence Delta_1>=1−F_->1/B_j, so the signed proper weight is positive at every j>=1.

Conclusion: at every u>=1 **exactly the same sign table as the archived unit exponent** holds. Negative majority for d=3,7 in all strata, positive d=9 in all strata, d=1 negative only for j=0 and positive for all j>=1. At u→0+, d=1,j=0 is positive by the first-order formula. Hence there is at least one genuine weight-exponent crossing in (0,1) for odd roots and row1, and no crossing in [1,infinity). This proves existence, not uniqueness of the intermediate critical exponent.

## 3. Integer tail certificate

For l<=10^6 compute r(l) by a prime-factor sieve, then round each summand at u=1 upwards to 10^(-12). The exact upper numerators (excluding l=1) are:

| d | positive | negative |
|---:|---:|---:|
|1|6187017392|10646490681|
|3|8140685958|115343289767|
|7|5472809843|26351600165|
|9|42931875645|4737101493|

The source's tail (6+log N)/N is <20/10^6, so add 20,000,000 to each numerator, giving the stated strict domination. The tail bound for u=1 is all that is required for the monotone normalized comparison.

```js
let N=1000000,spf=new Uint32Array(N+1),Q=10n**12n,tab={};
for(let i=2;i<=N;i++)if(!spf[i])for(let j=i;j<=N;j+=i)if(!spf[j])spf[j]=i;
for(let l=3;l<=N;l+=2){
 if(l%5===0)continue;
 let z=l,r=1;while(z>1){let p=spf[z],e=0;while(z%p===0){z/=p;e++}r*=p**Math.ceil(e/2)}
 let d=l%10,sgn=l%4===1?"plus":"minus";if(!tab[d])tab[d]={plus:0n,minus:0n};
 let den=BigInt(l)*BigInt(r);tab[d][sgn]+=(Q+den-1n)/den
}
for(let [d,sign,den] of [[1,"plus",121],[3,"plus",9],[7,"plus",49],[9,"minus",27]])
 if(BigInt(den)*(tab[d][sign]+20000000n)>=Q)throw "dominance";
if(100n*(tab[1].minus+20000000n)>=Q*2n)throw "even repair";
console.log(Object.fromEntries(Object.entries(tab).map(([d,v])=>[d,[String(v.plus),String(v.minus)]])))
```

399,999 terms rounded exactly; the checked inequality F_-<0.02 already suffices for the dyadic repair, stronger numeric bound stated above.

## Dictionary

S6035 found that a missing current can change vanishing order when the wheel grows; here the signed vs unsigned divisor measure has different *meromorphic pole order*, and the first surviving coefficient is exactly a quadratic-residue sign. S6024's positive Fourier margin uses true character weights rather than erased residue labels. S6033's cyclic quotient bank resolves a rational representation while retaining integral gluing cost; here eight mod20 labels retain the mod4 sign that four decimal labels lose. Boxeph S60's divisor-frame tomography likewise reconstructs an actual character denominator rather than assume its positivity. These facts do not solve the prime-adjacency or Gilbreath problem. They separate the sign phase of weighted divisor geometry from the measure's deleted proper line.
