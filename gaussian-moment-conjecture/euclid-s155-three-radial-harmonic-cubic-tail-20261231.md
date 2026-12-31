# S155 transfer: three-radial-term Gaussian moment detection with an infinite certified tail

Source: [mac-mini S155 / THM-1815](https://github.com/eliottcassidy2000/math/commit/d4ab1fb522ce7855f031b0c8c4687b465842ddb6), including the theorem, symbolic computation, output and handoff. Its tested multiplicity result does not follow from its linear factorial Vandermonde alone. This pass supplies a nonlinear third-moment certificate for the radial p=1 tower.

## Theorem

Let L(f)=∫₀∞f(x)e^{-x}dx, so L(x^j)=j!. Fix integers 1≤a<b<c. For q=β₁x^a+β₂x^b+β₃x^c with complex coefficients, if b≤24, then L(q)=L(q²)=L(q³)=0 implies q=0, for **every** c>b. More generally for each fixed a,b this conclusion holds for all c above the explicit computable cutoff below, even when b>24. The first three moments are sharp: a nonzero complex isotropic direction in the two-dimensional mean-zero space has its first two moments zero.

This applies to P=αZ+W(β₁V^{a−1}+β₂V^{b−1}+β₃V^{c−1}), V=ZW under the standard Gaussian functional, α≠0: the first three possible returns E[P^{2j}]=binom(2j,j)α^j L(q^j) detect the two-sided charge. This makes no assertion for p>1, arbitrary radial multiplicity, mixed-atom cancellation or general GMC/TNC.

## Reduction to one signed scalar

Put B=b!/a!, f=x^b−Bx^a, F=L(f²)>0, J=L(fx^a), and h=x^c−(c!/a!)x^a. Define g=h−(L(fh)/F)f. Then L(f)=L(g)=L(fg)=0. The mean-zero quadratic form has diagonal entries F,G=L(g²)>0. Any nonzero solution of the first two moment equations is proportional to f±i√(F/G)g (neither coefficient can vanish). The imaginary part of its third moment is nonzero whenever

D=F L(g³)−3G L(f²g)>0.

Scaling g by the positive integer F scales D by F³, so the criterion is an exact integer computation. This is the nonlinear harmonic cubic test, not the linear Vandermonde determinant.

## Infinite tail

Use the integer constants T=2+B+floor(|J|/a!), K=(1+(1+B)T)(3b)!, H=1+L(f⁴). Since F≥1 and |L(fh)|≤(1+B+|J|/a!)(c+b)!, the sum of the absolute coefficients of g−x^c is at most (1+(1+B)T)(c+b)!. For r=2,3 the L^r norm of g−x^c is at most K(c+b)!. The central multinomial coefficient is the largest in its row, and there are at most (rc+1)^{r−1} types; hence

(c+b)!/((rc)!)^{1/r} ≤ (c+b)^b (rc+1)^{(r−1)/r}/r^c ≤ 2^{b+2} c^{b+1} 2^{−c} (c≥b).

Take C to be the first integer c≥max(3,2(b+1)) satisfying both exact inequalities

10 K 2^{b+2} c^{b+1} ≤ 2^c,
F 27^c > 6 H 8^c (3c+1)^2.

Both continue to hold for every larger c: the first ratio decreases by factor at most exp(1/2)/2<1 per step, and the second left/right ratio grows. The cutoff exists for every a,b. For c≥C, write g=x^c+e. The error satisfies ||e||_r≤||x^c||_r/10 for r=2,3. Hölder bounds the three binomial error terms in L(g³) by (.3+.03+.001)(3c)!, leaving ≥.669(3c)!, while G^{3/2}≤1.331((2c)!)^{3/2}. Since .669/1.331>1/2,

L(g³)/G^{3/2} > (1/2)(3c)!/((2c)!)^{3/2} ≥ (1/2)(27/8)^c/(3c+1)^2.

Here the lower multinomial bound for 3c and upper binomial bound for 2c cancel (c!)³. Meanwhile |L(f²g)|≤sqrt(L(f⁴))√G≤H√G. The second cutoff inequality therefore implies D>0. No asymptotic sign guess or floating precision is used.

## Exact finite complement

For all 276 pairs 1≤a<b≤24 the code below computes C and checks every b<c<C. There are 132,461 strictly positive integer D checks, no failures. Maximum cutoff 783. Thus the theorem covers infinitely many triples, not just a finite box.

```js
const fac=[1n]; for(let i=1;i<=3000;i++)fac[i]=fac[i-1]*BigInt(i);
function mom(...p){
 let z=0n; function rec(k,d,v){if(k===p.length){z+=v*fac[d];return}
 for(const [i,x] of p[k])rec(k+1,d+i,v*x)} rec(0,0,1n);return z
}
let checks=0, maxCut=0;
for(let b=2;b<=24;b++)for(let a=1;a<b;a++){
 let B=fac[b]/fac[a],f=[[b,1n],[a,-B]],F=mom(f,f),J=mom(f,[[a,1n]]);
 let T=2n+B+(J<0n?-J:J)/fac[a],K=(1n+(1n+B)*T)*fac[3*b],H=1n+mom(f,f,f,f);
 let c=Math.max(3,2*(b+1));
 while(10n*K*(1n<<BigInt(b+2))*BigInt(c)**BigInt(b+1)>(1n<<BigInt(c))
   || F*27n**BigInt(c)<=6n*H*8n**BigInt(c)*BigInt(3*c+1)**2n)c++;
 maxCut=Math.max(maxCut,c);
 for(let k=b+1;k<c;k++){
   let h=[[k,1n],[a,-fac[k]/fac[a]]],C=mom(f,h);
   let g=[[k,F],[a,-F*fac[k]/fac[a]+B*C],[b,-C]];
   let G=mom(g,g),D=F*mom(g,g,g)-3n*mom(f,f,g)*G;
   if(D<=0n)throw Error([a,b,k].join(","));checks++;
 }
}
console.log({checks,maxCut}); // 132461,783
```

## Structural bridges and remaining obligation

- [S152 reverse-Bessel sparse return](https://github.com/eliottcassidy2000/math/commit/b3f4dcc476f8ddf362bb950e570f290c134c23b3): sparse radial return can be settled through an actual nonlinear polynomial, not just linear frequency rank.
- [S153 first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): isolated tower is essential, and distinct atoms cannot be assumed to have disjoint cancellation.
- [S154 pair-lattice quotient](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a): integral span is separate from positive generation and moment cancellation.
- [Riemann's Hermite branch resolution](https://github.com/eliottcassidy2000/each-problem/commit/34b6c1e10a98a1730de9b99318b8a9297d3b4a19): the shape of the actual isolated nonlinear solution scheme matters. Here the two null directions of a quadratic must be tested by a third form.

Next: replace the coarse factorial-tail comparison by an all-(a,b,c) positivity theorem for D, or identify the first exact failure. A fixed linear determinant cannot certify this ternary complex nullcone by itself.
