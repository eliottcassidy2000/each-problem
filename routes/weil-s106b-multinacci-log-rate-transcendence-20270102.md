# S106b: multinacci logarithmic rates are pairwise transcendental

Transfer1050 / 5415, manifest index282. Actual archive [S106b](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6), 678-line bases_and_tribonacci.py and 531-line output, read. It proposes an interpolation of bases from phi through tau to 2 and calls the raw digit-rate ratio a complexity measure. The literal logarithmic rates have the following rigorous arithmetic separation. The source's finite-projective-plane count at nonintegral q is only a polynomial evaluation, not a finite plane. Its own alternating signed-Tribonacci check prints 38 instead of 21 because the code shifts the index convention; the numerical identity 24-4+1=21 is valid with the stated one-based sequence. A unique integer recurrence digit coding is also not literally the same as representing the integer by a sum of powers of tau.

## Exact transcendence and field separation

For d>=2 let t_d in (1,2) solve

    t_d^d = 1+t_d+...+t_d^(d-1).

Then all t_d are algebraic integer units of degree precisely d, and all their other conjugates have modulus strictly below one. For any different positive integer indices d,e>=2, the real ratio log(t_d)/log(t_e) is transcendental. Also log(t_d)/log(b) is transcendental for every integer b>=2. In particular the normalized entropy deficiency 1-log_2(t_d) is a positive transcendental number tending to zero.

Proof. The equation sum_{k=1}^d x^-k=1 has a unique solution in (1,2), increasing in d. Write f_d(X)=X^d-X^(d-1)-...-1, so (X-1)f_d(X)=X^d(X-2)+1. On circles of radius r>1 sufficiently close to 1, |X^d(X-2)|>=r^d(2-r)>1 (the derivative at r=1 is d-1>0). By Rouche's theorem the latter perturbed polynomial has d roots inside |X|<r. Let r decrease to 1; all roots other than t_d lie in |X|<=1. A unit-circle root of the product must satisfy |X-2|=1, hence X=1, which f_d does not vanish at. Thus all remaining f_d roots lie strictly inside. A proper monic integer factor not containing t_d would have nonzero integral constant coefficient of modulus strictly less than one, impossible. Gauss's lemma proves irreducibility and the constant coefficient -1 gives the unit assertion.

For any positive integer a, Q(t_d^a)=Q(t_d): every conjugate of t_d over Q(t_d^a) must have the same modulus t_d>1 and is therefore t_d itself. Characteristic zero implies separability. Thus every positive power has degree d. A rational positive ratio of logarithms of t_d and t_e would force equal positive powers of distinct degrees, contradiction; similarly an equal power with an integer b would have degree one. If either ratio were algebraic irrational, Gelfond-Schneider applied to the corresponding algebraic base different from 0,1 would make t_d transcendental, contradiction. This proves the exact transcendence statement. It is pairwise multiplicative independence, not any assertion of joint algebraic independence across all d.

## Exact exponentially shrinking boundary with controlled coefficients

Let z=2^-d and epsilon=2-t_d. Then epsilon=z(1-epsilon/2)^(-d). Lagrange inversion gives the convergent positive series

    epsilon = sum_{r>=1} [binom((d+1)r-2,r-1)/(r*2^(r-1))] z^r.

The series represents the smaller real solution: u -> u(1-u/2)^d has its maximum at 2/(d+1), and at u=1 equals z. Its coefficient radius is 2*d^d/(d+1)^(d+1), strictly greater than z by that strict maximum. This radius also follows directly by the binomial Stirling asymptotic. Since the inverse branch from u=0 is the smaller solution, its value is epsilon, not the spurious u=1 solution from multiplying by x-1.

More precisely

    epsilon = z + (d/2)z^2 + (d(3d+1)/8)z^3 + O(d^3 z^4).

There is an entirely rational uniform upper tail: for d>=5 set rho=3(d+1)z<1. The discarded positive tail starting at r=4 is at most z*rho^3/(1-rho). Indeed binom(N,k)<= (e*N/k)^k, N=(d+1)r-2,k=r-1; for r>=2 divide by 2^(r-1) and use r/(r-1)<=2 and e<3 to majorize its coefficient by [3(d+1)]^(r-1). Therefore the entropy defect 1-log_2 t_d = epsilon/(2 log 2)+O(epsilon^2) supplies a transcendental clock with precise exponential rate, not the algebraic geometric epsilon itself. Neither of these is claimed to equal the proposed Cassidy constant.

Rational signs of u(1-u/2)^d-z were independently checked at the first-three-term lower bound and the rational tail upper bound for d=5,...,50, both on the increasing branch. No floating root tolerance used.

```js
let checks=0;
for(let d=5n;d<=50n;d++){
 let Z=2n**d;
 let ln=8n*Z*Z+4n*d*Z+d*(3n*d+1n),ld=8n*Z**3n;
 let rn=3n*(d+1n),rd=Z;
 let tn=rn**3n,td=Z*rd**2n*(rd-rn);
 let un=ln*td+tn*ld,ud=ld*td;
 if(!(ln*(2n*ld-ln)**d*Z<ld*(2n*ld)**d))throw Error("lower");
 if(!(un*(2n*ud-un)**d*Z>ud*(2n*ud)**d))throw Error("upper");
 if(un*(d+1n)>=2n*ud)throw Error("branch");checks++
}
if(checks!==46)throw Error("count");
```

Cross-domain roles: the archive [actual Lucas/Mersenne separate-return chart](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes spectral exponent from literal integer returns; [finite-precision versus height](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) explains why close numerical rates are not rational equality; [coherence versus cut cost](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923) is a reminder that a representation rate is not an actual decoder. The peer's [exact harmonic envelope refinement](https://github.com/eliottcassidy2000/each-problem/commit/d270d053251e93d89737495afe7726fe4aaf4705) uses physical discrete terms before a limiting expansion. The proposed tournament-optimal description language remains unspecified; nothing here proves the third forbidden Hamilton count or the requested Sierpinski minimality.
