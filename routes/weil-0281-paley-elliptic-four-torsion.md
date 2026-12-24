# Paley triples read rational 4-torsion exactly

Transfer 281/5415, index 4926, Opus S68 (2026-10-28), [source](https://github.com/eliottcassidy2000/math/blob/4e88a9401adb3d1960053263d9254e8582149053/05-knowledge/results/attractors_modular_triangle_world_abc_genealogy_20261028.md). Elementary finite-field theorem extending the archive's X(4) Pythagorean Frey curve bridge to every separable split cubic, not an abc or BSD rank proof. We use a finite field F_q of odd order and the quadratic character chi.

## Named root theorem
Take distinct roots r,s,t in F_q, E: y²=(x-r)(x-s)(x-t). A nonzero 2-torsion point (r,0) is twice a rational point iff chi(r-s)=chi(r-t)=1. In that case precisely four rational points double to (r,0), all of exact order 4.

Direct proof (no external halving criterion needed): put A=r-s, B=r-t and z=x-r. A tangent through (r,0) has equation y=mz, so its other intersections are zeros of z²+(A+B-m²)z+AB. To be tangent at Q requires a double root z_0, hence z_0²=AB and m²=A+B+2z_0. m is nonzero because A≠B. Then (A+z_0)²=A m² and likewise for B, so both are squares. Conversely choose u²=A,v²=B; z_0=uv,m=u+v gives a tangent, with Q=(r+uv,uv(u+v)). Four signed choices are distinct since u,v nonzero and u≠±v. The tangent rule gives 2Q=(r,0). No repeated points or singular cubics are counted.

## All unordered triples, every odd prime power
If q≡3 mod4, orient x→y iff chi(y-x)=1, the Paley tournament. Divisible roots are exactly sinks in the induced triple. A transitive triple has one, a directed triangle none. Thus E has exactly four points of order 4 on transitive triples and none on cyclic triples. The exact number of transitive triples is q*binom((q-1)/2,2) = q(q-1)(q-3)/8 by counting the unique sink; the cyclic count is q(q²-1)/24. A nonsquare quadratic twist reverses all arrows: the half-root changes from sink to source, but the order-4 count stays unchanged.

If q≡1 mod4, use the undirected Paley graph. The divisible roots are the degree-2 vertices of the induced triple: three in a complete triangle, one in an induced two-edge path, zero otherwise. Thus order-4 counts are 12,4,0. The number of complete triangles is q(q-1)(q-5)/48 and the induced two-edge paths number q(q-1)^2/16. To derive the former, a fixed edge scales and translates to {0,1}; the common-neighbor count is (q-5)/4. This follows by expanding (1+chi(x))(1+chi(x-1))/4 away from x=0,1 and using sum chi(x(x-1))=-1 (count y²=x(x-1) by factoring (2x-1-2y)(2x-1+2y)=1). The path count follows by subtracting three times the triangle count from q*binom((q-1)/2,2). A nonsquare twist complements the graph, switching complete/empty and induced two-edge/one-edge triples. The twist identification uses (X,Y)=(d x,d y) to transform y²=d*product(x-r_i) to Y²=product(X-d r_i).

These counts are for named root subsets, not elliptic isomorphism classes. They survive over every odd finite field, where the quadratic character has the same sum identity.

## The Pythagorean modular chart
For the normalized Legendre family E_lambda: y²=x(x-1)(x-lambda), lambda≠0,1, let a=chi(lambda),b=chi(1-lambda). Each sign pair has multiplicity (q-2-a-b-ab*chi(-1))/4, by the preceding character sum. 
- q≡3: the Pythagorean X(4) chart has a=b=+1, hence (q-3)/4 distinct lambda. The other two transitive sign patterns each have the same count. The cyclic pattern a=b=-1 occurs (q+1)/4 times; the exact total with rational order-4 points is 3(q-3)/4. In the X(4) chart the halved root is 1.
- q≡1: the chart has (q-5)/4 distinct lambda, exactly the normalized members with all three nonzero 2-torsion points divisible, hence all 16 points of E[4] rational. The one-positive sign patterns give four points of order 4, the double-negative pattern gives none.

The rational parametrization lambda=((1-u²)/(1+u²))² has four distinct u for every lambda in the chart: the four sign choices x²=lambda, y²=1-lambda give u=y/(1+x). Because lambda≠0,1 no denominator vanishes; the inverse via x=(1-u²)/(1+u²), y=2u/(1+u²) recovers the signs. This separates the actual four-lift modular map from merely having a rational 4-torsion point. Over q≡3, a chart lift does not make all of E[4] rational.

## Replay
Enumerated 916,847 unordered root triples over odd primes 3..101 and checked all type-count identities. Independently checked 35,186 Legendre (lambda,x) rows with nonzero square RHS via the actual doubling formula, enumerating both y values. For q=7 there are 14 cyclic and 21 transitive triples, corresponding to 0 or 4 order-4 points; q=13 has 143 root triples with none, 117 with four, and 26 with twelve. Code:
```js
let C=0,D=0;
for(let p=3;p<=101;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x===0))continue;
 let sq=new Set;for(let x=1;x<p;x++)sq.add(x*x%p);
 const mod=x=>(x%p+p)%p;
 const inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error('inverse')};
 let hist=[0,0,0,0];
 const marked=roots=>roots.filter(r=>roots.every(s=>s===r||sq.has(mod(r-s)))).length;
 for(let a=0;a<p;a++)for(let b=a+1;b<p;b++)for(let c=b+1;c<p;c++){hist[marked([a,b,c])]++;C++;}
 let N=p*(p-1)*(p-2)/6,T=p*(p-1)*(p-5)/48,W=p*(p-1)**2/16,K=p*(p*p-1)/24;
 let predicted=p%4===1?[N-T-W,W,0,T]:[K,N-K,0,0];
 if(hist.join()!=predicted.join())throw Error('histogram');
 for(let l=2;l<p;l++){
  let actual=0;
  for(let x=0;x<p;x++){let fx=mod(x*(x-1)*(x-l));if(!sq.has(fx))continue;
   for(let y=1;y<p;y++)if(mod(y*y)===fx){
    let m=mod((3*x*x-2*(1+l)*x+l)*inv(2*y));
    let x2=mod(m*m+1+l-2*x),y2=mod(m*(x-x2)-y);
    if(y2===0)actual++;
   }D++;
  }if(actual!==4*marked([0,1,l]))throw Error('doubling');
 }
}console.log(C,D);
```

## Connections
- [Arithmetic braids and divisor balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_braids_20260917_divisors.md): the repeated-factor diagonal changes the arithmetic eligibility; here distinct roots are essential.
- [Signed Syracuse order laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_procgen_20260922_order_laws.md): a sign flip can switch the named witness even while the aggregate count survives, as the quadratic twist does on a Paley triangle.
- [Fermat/Wieferich lifting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_wieferich_order_20261014e.md): eligibility of a local state and its lifted preimages require separate registers. 
- [Peer's full degree-pair collision after inflation](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50): named triangle information can differ despite coarse statistics. Here the marked sink suffices for the exact first halving, while the full order-8 behavior has further requirements.

No implication for actual Collatz, ABC, BSD, or degree-57 Moore graphs.
