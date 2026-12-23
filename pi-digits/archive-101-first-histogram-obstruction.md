# The 101 stable alphabet: exact first histogram floor

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md). In degree 17, power sums through order five are forced to vanish; order six is no longer forced. The corresponding frequency test is exactly tight: only two histograms survive, both with some fibre of size 17.

For A=(0,1,9,10,11,90,91,92,100) and P(X)=∏_(a∈A)(X−a), the vector annihilating moments 0,…,5 must be n_a=(u+va+wa²)/P′(a) in F_101. Lagrange leading coefficients prove inclusion (numerator times a^j has degree ≤7), and the full rank of the six-row moment matrix proves equality. A degree-17 nonconstant phase must have integer counts in [0,17] summing to 101. Checking all triples of field residues leaves exactly (u,v,w)=(49,0,10),(49,0,91). The two histograms, in the displayed order, are (13,8,12,7,17,17,7,12,8) and (13,7,17,8,12,12,8,17,7). Their sixth moments are 10 and 91 respectively; neither histogram is a polynomial witness.

A saturated fibre has a stronger geometric restriction than its size. If two values a,b have 17 preimages each in a degree-17 implementation with leading coefficient c, the monic support polynomials P_a(X)=∏_(F(x)=a)(X−x) and P_b differ by the nonzero constant (b−a)/c, since F−a=cP_a and F−b=cP_b. Thus the two saturated fibres must agree in every elementary symmetric sum below order 17, or in their first 16 power sums by Newton. The remaining problem can be posed on those two disjoint supports, rather than on all nine fibres or arbitrary coefficient vectors.

Replay:
```javascript
const p=101,A=[0,1,9,10,11,90,91,92,100],
 W=[25,96,24,96,24,24,96,24,96],mod=x=>(x%p+p)%p;
let good=[];
for(let u=0;u<p;u++)for(let v=0;v<p;v++)for(let w=0;w<p;w++){
 const n=A.map((a,i)=>mod(W[i]*(u+v*a+w*a*a)));
 if(n.every(x=>x<=17)&&n.reduce((s,x)=>s+x,0)===101)good.push([u,v,w,n]);
}
console.log(good);
```

This transfers the F6 support-polynomial moment test and the archive's marked Vandermonde register. It concerns only the 101 sector and leaves degree-17 realizability, additional primes and π unsettled.
