# S5981 — All-exponent one-extra-term obstruction

Source: [consecutive powers polygonal parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/consecutive_powers_polygonal_parity_20261209/README.md). The archive proves exclusion for powers 3–14 and fixed-exponent eventual exclusion. Combining its real pivot fence with an exact 2-adic last-term test closes **every exponent**. The classical adjacent-square identity and source context are in [Gurvich–Naumova](https://arxiv.org/html/2508.06598v1). No literature-priority claim.

## Theorem

For integers d,n>=1, an integral positive progression of step d satisfies

    sum_(i=0)^n (m-id)^k = sum_(i=1)^n (m+id)^k

if and only if k=1 and m=dn(n+1), or k=2 and m=2dn(n+1) (for positive integral k). In particular **no k>=3 is possible**, at any integer stride. This is the adjacent-block, one-extra-term problem, not arbitrary equal-power identities, Fermat's Last Theorem, or Pollock's conjectures.

### 1. The exact dyadic stencil

Put x=m/d, P=n(n+1), S_j=sum_(i=1)^n i^j. Cancellation gives the monic equation

    x^k = 2 sum_(j odd, 1<=j<=k) binom(k,j) S_j x^(k-j).

Consequently x is an integer (rational-root theorem) and is even. The k=1,2 cases immediately give x=P,2P. Assume k>=3. Write a=v2(P)>=1, b=v2(k), t=v2(x)>=1, and h=k if k odd, k-1 if k even, so h>=3 odd. Divide the equation by x^(k-h).

Lemma: for j>=3 odd, v2(S_j)=2a-2; v2(S_1)=a-1. To see the former, let N be the even member of {n,n+1}, so v2(N)=a. For any even e>=2, sum_(i=1)^(N-1) i^e has valuation a-1. Mod 2^a, split the interval 0..N-1 into odd-many full blocks of length 2^a. The sum on one full block is twice its half-block sum modulo 2^a: (i+2^(a-1))^e ≡ i^e mod 2^a for a>=2, and the a=1 base is 1. Induction proves the assertion. Pair i with N-i:

    2 sum_(i=1)^(N-1) i^j ≡ j N sum_(i=1)^(N-1) i^(j-1) (mod N^2).

The right side has valuation 2a-1, strictly below 2a. Including N^j if n=N does not affect the answer.

For odd j, j binom(k,j)=k binom(k-1,j-1), so v2(binom(k,j))>=b, and equality holds at j=h (coefficient 1 for odd k, k for even k). The highest odd-power summand j=h thus has valuation U=2a-1+b. Each summand with 3<=j<h has valuation at least U+2t. The j=1 term has valuation V=a+b+(h-1)t.

If V<U, the equation forces ht=V and t=a+b, contradictory to (h-1)t<a-1. If V=U, a=(h-1)t+1 and U=2(h-1)t+1+b>ht, also impossible. The unique lowest summand must therefore be j=h. We have proved the exact necessary equality

    h t = 2a-1+b.                           (1)

This is not just x even: the terminal odd binomial coefficient forces a huge dyadic depth in the *length*. In particular a >= (h+1-b)/2 >= (k-b)/2.

### 2. A uniform real fence about the limiting fractional pivot

Write delta=x-kP and delta0=(k-1)(k-2)/(12k). The first odd term gives delta>0 and x>=kP. The cubic term is exactly delta0*(kP/x)^2. For odd j>=5 use S_j<=n^(j-3)P^2/4 and binom(k,j)<=k^j/j!. Hence

    0 <= tail <= (k/2) sum_(j>=5 odd) 1/[j!(n+1)^(j-3)]
              < k/[200(n+1)^2].

Indeed the first term is k/[240(n+1)^2] and the ratio between successive odd terms is <=1/[42(n+1)^2]<=1/168. This gives delta<=delta0+k/[200(n+1)^2]<k/11, since delta0<k/12. The cubic term alone gives delta>=delta0(1-2delta/(kP)) by (1+y)^(-2)>=1-2y. Thus

    |delta-delta0| < k/(66P).                 (2)

The upper side follows from 200(n+1)^2>66P; the lower uses delta0<k/12 and delta<k/11.

### 3. The two fences are incompatible

Equation (1) implies n+1>=2^a>=2^((k-b)/2)>=2^(k/2)/sqrt(k). For k>=8, the last expression is at least k/2 (true at k=8, and ratio 2^(1/2)(k/(k+1))^(3/2)>1 for subsequent k). Hence P>=k(k-2)/4>k^2/11. For k=3,4,5,6,7 the respective lower bounds on a from (1) are 2,1,3,3,4, and give P>=12,2,56,56,240, again >k^2/11. From (2),

    |delta-delta0| < 1/(6k).

But delta0=(k-3)/12+1/(6k) has distance at least 1/(6k) from every integer: the fractional twelfth grid is displaced by 1/(6k), and even the upper end of the last twelfth is at least 1/12-1/(6k)>=1/(6k) for k>=4 (k=3 immediate). This contradicts integrality of delta. QED.

## Perspective and consequences

The archive's polynomial estimate was already almost enough: it had a fractionally displaced limiting pivot but no uniform cutoff in k. The dyadic stencil forces n large enough for every k, including powers of two. Conversely a local congruence alone is not a no-go: (1) has infinitely many compatible (a,t) for each odd k, yet none survive the archimedean fence. This is an exact local-global exclusion with a finite backward-compatible comparison, an example of the intended absolute-shtuka dictionary without claiming an absolute shtuka.

Three source lenses:
* S5980's ternary path-receipt lift must keep the extra modulus used by division; here dividing out x^(k-h) and keeping the terminal odd coefficient preserves the exact dyadic height.
* The old aliquot F=U+S divisor-board and p^2qr analysis separate repeated-prime exponents from squarefree support; here the repeated-prime datum a=v2(n(n+1)) is decisive, unlike its parity alone.
* The source polygonal/repunit cutoff at 7 has a dropped degree-six term, whereas this proof shows that in a *one-extra-term adjacent power split* precisely the linear and quadratic layers survive. They are distinct constructions.
* Fermat S6100's dyadic height bank uses real-band separation followed by prime phase reconstruction; our two inequalities turn that same two-view principle into an exclusion instead of a decoder.

The multi-extra-term square Pell families of the source remain fully compatible with this theorem. Changing imbalance changes the centered moments. A genuinely new direction is to generalize the endpoint-valuation constraint to adjacent blocks with imbalance r>=2, then compare the surviving Pell-type real loci; no universal exclusion for r>=2 is implied.

## Independent elementary controls

```js
function v2(n){let a=0;while(n%2n===0n){n/=2n;a++}return a}
for(let n=1;n<=300;n++)for(let j=3;j<=31;j+=2){
 let s=0n;for(let i=1;i<=n;i++)s+=BigInt(i)**BigInt(j)
 if(v2(s)!==2*v2(BigInt(n)*(BigInt(n)+1n))-2)throw Error("odd power sum")
}
for(let k=3;k<=10000;k++){
 const b=v2(BigInt(k));
 const a=Math.ceil(((k%2?k:k-1)+1-b)/2)
 const N=2n**BigInt(a)
 if(11n*N*(N-1n)<=BigInt(k)**2n)throw Error("dyadic cutoff");
}
```
The proof is uniform and does not rely on these finite checks. 
