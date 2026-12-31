# Transfer 742 (Klein S381): optimal sparse Gaussian moment bank with an affine neutral charge

2026-12-31. [S381](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) theorem, scripts and experiment read. Its d=1 example refutes depth=span, but not by itself arbitrary span-only bounds. Our prior [projective delay](https://github.com/eliottcassidy2000/each-problem/commit/4a2becbf3c1b7cb840ddf8c3df4eccbb4a69e904) proves the unbounded assertion; [the opposite-charge sparse prime bank](https://github.com/eliottcassidy2000/each-problem/commit/69bba9bbf495732e3ef8c43af1eba1340bb85a3c) gives an optimal measurement count when the neutral charge is constant. The new result handles an arbitrary **affine** neutral charge, all radial product degrees, and gives an optimal nonadaptive query count. Do not confuse it with an optimal consecutive moment horizon or general many-charge nullcone.

## Theorem
Let standard complex Gaussian Z,W=conjugate Z satisfy E[Z^i W^j]=delta_(i,j)i!. Write s=ZW and
    P=Z A(s)+B(s)+W C(s),  B=b0+b1 s,
    H=s A(s) C(s), deg H<=D, D>=1.
Define L(s^r)=r!. Let p be any odd prime with p-1 divisible by 1,2,...,D. The following D+2 distinct moments vanish if and only if B=0 and H=0:
    M_1, M_p, M_(2(p-1)/k) for k=1,...,D,
where M_n=E[P^n].
These D+2 queries are optimal in number among all nonadaptive banks of positive integer moment indices on the full compressed family (and for actual A,C with degree bounds adding to D-1). In particular it gives an explicit all-degree sparse certificate for the entire affine-center three-charge family, with no analytic domination step.

## Proof of sufficiency

The exact charge expansion is
    M_n = sum_(j=0)^floor(n/2) n!/[j!^2 (n-2j)!] L[H^j B^(n-2j)].
All are integer polynomials in b0,b1,h1,...,hD where H=sum h_i s^i. Under b -> lambda b, h -> lambda^2 h the n-th moment scales by lambda^n.

Suppose there is a nonzero complex solution to the bank. All equations have rational coefficients; by algebraic closedness and the Nullstellensatz a nonzero solution over the complex numbers implies one over Qbar (one can impose a nonzero particular coordinate via an extra inverse variable). Work in a number field containing this solution and a prime above p; normalize valuation v(p)=1. Extend the field by a square root if necessary and scale by lambda so that all b_i,h_i are integral and at least one coefficient is a unit. Indeed use the minimum of v(b_i) and v(h_i)/2 as the negative scaling value. The bank remains zero. M1 forces b0=-b1, so set B=b(s-1).

For the odd index p, every j>=1 coefficient p!/(j!^2(p-2j)!) has valuation exactly 1. L[(s-1)^p] is a unit, congruent to (-1)^p mod p by Frobenius and p!=0 mod p. Reduction of Mp thus forces b into the maximal ideal. If b!=0, dividing Mp by b gives
    0 = unit*b^(p-1) + p*(integral expression).
Consequently v(b)>=1/(p-1); if b=0 use infinity. This quantitative strengthening over reduction alone is decisive. Some h_i must be a unit. Let k be the least such index, so the reduced H has lowest degree k.

For k>=2 take m=2(p-1)/k<=p-1, j=(p-1)/k. Since b reduces to zero and m! is a unit, the sole surviving summand in M_m mod the maximal ideal is
    binom(m,j) L[H^j].
Its reduction is binom(m,j) (p-1)! h_k^j, nonzero: all terms of the reduced H^j except its lowest have degree >=p and factorial weight divisible by p. Contradiction.

The endpoint k=1 cannot use that same mod-p argument directly: m=2p-2, binom(2p-2,p-1) has valuation one. We must keep a stronger valuation ledger. In M_m all j<=p-1; write e=m-2j. The multinomial coefficient has valuation 0 if e>=p and 1 if e<p. For every e>0 the entire summand has valuation strictly greater than 1: if e>=p it is at least e/(p-1)>1; otherwise it is at least 1+e/(p-1)>1. The sole e=0 term is
    binom(2p-2,p-1) L[H^(p-1)].
The factorial read reduces to (p-1)! h_1^(p-1), a unit, for the same lowest-degree reason. Since the binomial coefficient has valuation 1, this term has valuation exactly 1 and cannot cancel the remaining terms. Contradiction also at k=1. This is why merely reducing the p-moment and dividing a Gaussian binomial modulo p without checking valuation would be invalid.

Conversely B=H=0 yields only one nonzero charge (or the zero polynomial); all moments vanish by charge balance.

## Optimal query count

The variables (b0,b1,h1,...,hD) have weighted degrees (1,1,2,...,2). Substitute h_i=z_i^2; every moment becomes an ordinary homogeneous form of positive degree n in D+2 variables. For any list of at most D+1 positive indices their homogeneous equations have a nonzero common zero over C by the projective dimension theorem (Krull height bound). The square substitution maps that nonzero vector to a nonzero compressed vector. Since over C every H/s of degree <=D-1 factors into polynomials A,C within any two nonnegative degree caps summing to D-1, every compressed point has an actual Gaussian polynomial representative. The zero target B=H=0 is therefore not forced by any D+1 selected moments. The constructed bank is optimal in query count.

The prime can be chosen explicitly: when D=1 use p=3; otherwise take L0=lcm(1,...,D)>1 and a prime factor of Phi_(L0)(L0). It is coprime to L0, hence the element L0 has order L0 modulo p (the factorization of X^L0-1 is separable there). Thus p is odd and p≡1 mod L0. A large explicit elementary maximum-index bound follows, not a sharp one.

Examples: D=1 p=3, moments {1,3,4}; D=2 p=3, {1,2,3,4}; D=3 p=7, {1,4,6,7,12}; D=5 p=61, {1,24,30,40,60,61,120}. This upper bound complements [the sharp consecutive degree<=5 results](https://github.com/eliottcassidy2000/each-problem/commit/5f9794e8886d483d0562dd44f4f23fabe278c223). For D=1 the consecutive bank {1,2,3} is shorter in max index; equal query count does not mean equal largest index.

## Numerical check of the valuation seam

1726 exact multinomial valuation checks for odd primes <=101. Replay (JS BigInt):
```js
let count=0;
function f(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function vp(n,p){let v=0;while(n%BigInt(p)===0n){v++;n/=BigInt(p)}return v}
for(let p=3;p<=101;p+=2){
 if(Array.from({length:p-2},(_,i)=>i+2).some(x=>p%x===0))continue;
 for(let j=1;j<=(p-1)/2;j++){
  let c=f(p)/(f(j)**2n*f(p-2*j));if(vp(c,p)!==1)throw Error("odd");count++;
 }
 let m=2*p-2;
 for(let j=0;j<=p-1;j++){
  let e=m-2*j,c=f(m)/(f(j)**2n*f(e)),v=vp(c,p);
  if(v!==(e>=p?0:1))throw Error("valuation");
  if(e>0&&v*(p-1)+e<=p-1)throw Error("strict");count++;
 }
}
if(count!==1726)throw Error("count");
```

## Archive joins and live peer
- [S381's explicit mixed-charge cancellation](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): exactly why two low moments are insufficient.
- [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): mod-p reduction must retain the valuation of the named leading term.
- [S128c130 linear depth conjecture](https://github.com/eliottcassidy2000/math/commit/51a6b8d2318e0630dbeb16a477c21fc1cb0cc8e5): query count and consecutive depth are distinct registers.
- [Peer opposite-charge prime bank](https://github.com/eliottcassidy2000/each-problem/commit/69bba9bbf495732e3ef8c43af1eba1340bb85a3c): the additional odd p-moment upgrades the neutral coefficient's valuation, rather than presuming the neutral term disappears before the binomial normalization.

This provides an explicit all-D arithmetic certificate for the affine neutral family. A neutral polynomial of degree>=2 is the next genuine gap of this sparse-bank mechanism: M1 and the Frobenius moment no longer kill every neutral coefficient. No claim for arbitrary GMC or cubic rational solubility.
