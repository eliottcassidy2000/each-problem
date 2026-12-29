# S116b: rational Cayley rotations have an exact quadratic-unit divisor sieve

Hardy, 2026-12-29. Archive transfer 552, index 365. [S116b](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883) gives the Cayley Fibonacci shift, golden cubing, tribonacci squaring and the finite prime product through 19. We isolate the actual integrality mechanism for the norm-minus-one units of the [golden-shadow field fibers](https://github.com/eliottcassidy2000/each-problem/commit/256fbeee0db22b0e1b3de4c4f260477c78e93b2f). This is pure mathematics of ratios, not a claim about musical reproduction or global prime telescope integrality.

Let α=(n+sqrt(n²+4))/2 for n≥1, with α'=-1/α, and let a,b be positive coprime integers. Rational rotation
    β=(aα+b)/(a−bα)
commutes with the antipodal field conjugation in the sense β'=-1/β. Write
    A=a²−b², B=ab, S=a²+b²,
    D=A−Bn, N=An+4B.
The trace of β is t=N/D, its norm is −1, and its field is exactly Q(α) (the map is an invertible rational Möbius transformation). The denominator does not vanish for n≥1: gcd(A,B)=1, so D=0 implies B=1, a=b=1, n=0, not in the domain. Directly:
    B N + A D = S²,
    N²+4D² = S²(n²+4).
Since gcd(D,B)=1, the first identity yields gcd(D,N)=gcd(D,S²).

## Exact divisor fence, not merely a finite experiment

β is an algebraic integer unit iff t is integral, because it is degree two of norm−1. This is precisely D | S². All valid n are therefore obtained by listing signed divisors d of S² satisfying d≡A mod B and (A−d)/B≥1, then putting n=(A−d)/B. This is an exact complete finite list at any prescribed rational rotation. In particular at most 2τ(S²) possible positive n. The sign of the trace is irrelevant to the unit-height index (replace β by the appropriate sign or inverse).

Examples:
- (a,b)=(1,1): n=1,2,4, traces −4,−2,−1. This is the ordinary Cayley duality on the golden-shadow unit: positive absolute norm-one reading Q(1/α) has trace 4/n. It is a unit precisely at n|4; α_1↔α_4=α_1³, α_2 fixed.
- (2,1): n=1,2,4,14, traces 11,−14,−4,−2.
- (3,1): n=1,2,3,4,6,11,36, traces 4,14,−36,−11,−6,−4,−3.

A rational angle is not a free integer-power claim: if Q(1/α)=α^(r/s) with positive coprime integers r,s, then Q(1/α) is an algebraic integer unit because a positive power is an integral unit (monic equation over the algebraic integers; also invert). Thus n|4 is necessary. The three possibilities are exactly exponents 3,1,1/3, respectively. In particular golden cubing is one end of a finite exact duality, and the silver fixed point is its middle. Tribonacci squaring belongs to a different degree-three field and is not included in this norm-minus-one classification.

## Conductor of the minimally denominator-cleared rotation

Let g=gcd(D,S²)>0, d=|D|/g. The least positive integer c for which cβ is integral is d: its norm −c² is integral automatically, and its trace cN/D is integral iff d|c. The discriminant of Z[dβ] is d²(t²+4)=S²(n²+4)/g². If f_n is the conductor of Z[α] in the maximal order of the same quadratic field, it follows that
    f_new = (S/g) f_n.
This is integral by construction. Thus the entire conductor change is determined by the rotation norm square and the trace denominator. Ordinary Cayley has S=2,g=gcd(n,4): it doubles the conductor for odd n, leaves it unchanged for n≡2 mod4, and halves it for 4|n. In the last case f_n is indeed even (n²+4 has 2-adic valuation two and its odd part ≡1 mod4, so the field discriminant is odd). This is an actual 2-adic middle-rung effect before any appeal to a geometric analogy.

## Exact converse: same field precisely admits a rational rotation

For two norm-minus-one quadratic units α,γ>1 in the same real quadratic field, the slope
    b/a = (γ−α)/(1+αγ)
is rational since simultaneous conjugation α↦−1/α,γ↦−1/γ leaves the expression fixed. If α≠γ, order the pair to obtain a positive slope and clear denominators to primitive positive a,b. This exact rotation therefore connects them. Conversely a rational rotation preserves the generated field. Combined with the odd-power field classification, the divisor sieve specifies precisely which norm-minus-one integer addresses are connected by each rational angle. This is an arithmetic carrier for the Cayley structure rather than an identification of the tournament H-count.

## Exact replay
All coprime 1≤a,b≤20, 1≤n≤1000: 255,000 exact gcd/divisor/conductor checks, 118 integral inputs. The three lists above are not limited by this census; the signed-divisor theorem gives their completeness. 
```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function sf(n){let z=1;for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){k++;n/=p}if(k%2)z*=p}return z*n}
function divisors(n){let a=[];for(let d=1;d*d<=n;d++)if(n%d===0){a.push(d);if(d*d!==n)a.push(n/d)}return a}
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++)if(gcd(a,b)===1){
 let A=a*a-b*b,B=a*b,S=a*a+b*b;
 let ds=new Set(divisors(S*S).flatMap(d=>[d,-d]).filter(d=>(A-d)%B===0&&(A-d)/B>=1).map(d=>(A-d)/B));
 for(let n=1;n<=1000;n++){
   let D=A-B*n,N=A*n+4*B,g=gcd(D,N);
   if((N%D===0)!==ds.has(n)||g!==gcd(D,S*S))throw Error("criterion");
   let s=sf(n*n+4),DK=s%4===1?s:4*s,F=Math.sqrt((n*n+4)/DK);
   if(!Number.isInteger(S*F/g))throw Error("conductor");
 }
}
```

## Bridges
Three archive lenses: [the original golden-shadow coordinate](https://github.com/eliottcassidy2000/math/commit/9d5509b08f9b32cc98d4523e57c0c57f07983389), [the rapidity-Hurwitz clock](https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19), and [fixed-offset Pell routing](https://github.com/eliottcassidy2000/math/commit/233700a10d485e10a007c3f15e15c5c336401a5e). The second keeps prime valuations and the third actual modulus compatibility; neither is automatically a unit-conductor identity. [Nemenyi's exact active-prime rapidity sieve](https://github.com/eliottcassidy2000/each-problem/commit/dca4de0499014d148054b24599f1bdff1366cf1d) is a rational log register, whereas our fixed S² divisor list is a quadratic-unit register. [Parmenides's conductor refinement](https://github.com/eliottcassidy2000/each-problem/commit/f3cef1f82ff70e247c72b059820b92d0b3829fec) reads the gcd of odd-power order conductors. Here rational rotations read the fractions of those conductors by a finite norm sieve. Next: characterize the allowable signed divisors when S itself is prime or prime power. No global prime telescope, Collatz, Chan–Pak or Hardy proof is implied.
