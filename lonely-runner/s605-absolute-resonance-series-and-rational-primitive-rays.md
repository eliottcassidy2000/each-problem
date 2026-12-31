# S605 transfer — absolute resonance summability and exact rational primitive-ray integration

The [actual S605 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/resonance-lattices-everywhere-s605.md) correctly observes that negation preserves Fourier weights but proposes a sign-reversing symmetry without a criterion. Here is an exact alternative resummation, with no unknown determinant identity.

Let V=(v_1,...,v_m) be positive integer speeds, m>=2, delta in (0,1/2), L=ker(V dot), and kappa(0)=1-2delta, kappa(c)=-sin(2pi delta c)/(pi c) otherwise.

## Absolute convergence and uniform hard-cutoff error

For each i define a_i on Z by a_i(v_i c)=|kappa(c)|, zero elsewhere. The map c->v_i c is injective. Put p=m/(m-1). Then each sequence has finite ell^p norm at most A_p=(1+2 zeta(p))^(1/p). (The harmless factor 1/pi in nonzero coefficients has been discarded.)

The sum over L of the absolute product is exactly the zero coefficient of a_1*...*a_m. Repeated discrete Young inequality bounds it by A_p^m: after k factors the exponent is m/(m-k) for k<m, and the last convolution is in ell^infinity. One can first use finite truncations and then monotone convergence. This proves absolute summability, independent of the physical heights. Fejer-smoothed step indicators, bounded between zero and one, converge off their finitely many endpoints; the product converges in the time integral. Absolute summability then identifies the full resonance sum with the actual strict-safe mass and legitimizes arbitrary grouping, not just a formal rearrangement.

For the ordinary unweighted box truncation |c_i|<=R (R>=1), truncate one a_i to c with |c|>R. Its ell^p norm is at most (2/(p-1))^(1/p) R^(-1/m) by the integral tail estimate. Union bound over the m possible escaping coordinates and the same Young inequality give the explicit uniform error

    |p_0 - sum_{c in L, max |c_i|<=R} product kappa(c_i)|
      <= m A_p^(m-1) (2/(p-1))^(1/p) R^(-1/m).

This is a bound on the ordinary hard Fourier cutoff; Fejer smoothing can provide better rates for differently weighted sums. It does not make exact zero recognition a finite shell test.

## Exact rational ray sum
Partition nonzero c in L into primitive integral directions u modulo sign and all nonzero integer multiples k u. Write S=supp(u), r=|S|>=2 (no one-coordinate relation), z=1-2delta. Then the contribution of the complete ray is

    W(u)= z^(m-r) (-1)^(r+1)/(r! product_{i in S} u_i)
         * sum_{epsilon in {-1,+1}^S}
           (product_i epsilon_i) B_r({delta sum_i epsilon_i u_i}).

Here B_r is the Bernoulli polynomial and braces mean fractional part. To prove it, express every sine as a signed pair of complex exponentials, then use the [periodic Bernoulli Fourier identity, DLMF 24.8.3](https://dlmf.nist.gov/24.8.E3) for r>=2 on each finite sign term. The factors (2pi i)^r cancel, leaving the displayed rational expression. The sign normalization is independent of the representative u versus -u because kappa is even. Every full ray contribution is rational for rational delta; the countably many primitive rays still have to be summed. If one nonzero u_i is divisible by the zero period of the sinc numerator (b/gcd(2a,b) when delta=a/b reduced), that entire ray vanishes. For full support with |u_i|=1, delta=1/4, the ray contribution is -1/16 in three coordinates and +1/48 in four. Thus neither absolute direction nor sign negation is a sign-reversing cancellation rule.

For two movers, the relation lattice is rank one so the ray formula is already the entire nonconstant sum (for V=(2,1), delta=1/3, it equals -1/9, canceling the constant 1/9 exactly). In higher rank, this is a rational resummation per direction, not a finite root-of-unity polynomial over abstract flows.

## Numerical sanity replay, with analytic tail bound
```js
let Bs={2:x=>x*x-x+1/6,3:x=>x*x*x-1.5*x*x+.5*x,4:x=>x**4-2*x**3+x*x-1/30,5:x=>x**5-2.5*x**4+(5/3)*x**3-x/6};
function ray(c,a,b){
 let r=c.length,sum=0;
 for(let mask=0;mask<1<<r;mask++){
  let z=0,s=1;for(let i=0;i<r;i++){let e=mask>>i&1?1:-1;z+=e*c[i];s*=e}
  sum+=s*Bs[r](((z*a%b+b)%b)/b);
 }
 let fac=1;for(let i=1;i<=r;i++)fac*=i;
 return (-1)**(r+1)*sum/(fac*c.reduce((x,y)=>x*y,1));
}
let checks=0;
for(let c of [[1,-2],[1,1,-1],[1,1,1,-1],[1,-2,3],[2,3,-5,7],[1,-1,2,3,-4]])
for(let b=3;b<=12;b++){
 let x=ray(c,1,b),y=0,K=20000;
 for(let k=1;k<=K;k++)y+=2*c.reduce((s,u)=>s*(-Math.sin(2*Math.PI*k*u/b)/(Math.PI*k*u)),1);
 let r=c.length,err=2/Math.PI**r/c.reduce((s,u)=>s*Math.abs(u),1)*K**(1-r)/(r-1);
 if(Math.abs(x-y)>err+1e-12)throw Error("ray");checks++;
}
console.log(checks)
```
60 numerical consistency checks; exact rational identity is proved above, not certified by floating point. All tested directions have mixed signs and may occur in positive speed relation lattices. Compare [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) and [the actual fixed-mover compiler](https://github.com/eliottcassidy2000/each-problem/commit/754d2cb3246c2c947e7b4f0d12945b4ed2473a30). The S605 slogan "solved iff determinant symmetry" is not a theorem; exact ray aggregation is a different kind of cancellation. No global LRC proof or Collatz implication.
