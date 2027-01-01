# S66 transfer: exact random-circulant fourth moment and fluctuation tariff

Source [actual opus S66 random matrix script](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa), index 210. The source identifies the sine rotation but uses a semicircle / circular-unitary analogy and treats Paley at primes 1 mod 4 as a tournament. Those claims need correction. The actual standardized signed Fourier magnitudes of a uniformly random skew set have a Gaussian empirical limit, not a semicircle. Here is an exact finite variance refinement. This concerns a random circulant, not an extremal Hamilton count.

For p odd prime >=7 and m=(p-1)/2, put O_ij=2 sin(2 pi ij/p)/sqrt(p), i,j=1..m. This is orthogonal. For independent fair signs e_j, let X=Oe and M4=(1/m)sum X_i^4. Directly,

E M4 = 3-6/p,
Var M4 = [64+24(p-5)(p-7)]/(m p^2).

In particular p Var M4 ->48 (rather than 96 for independent unconditioned standard Gaussians: the sine rotation preserves the squared norm exactly).

## Walsh derivation

One row a of O expands (sum a_j e_j)^4 into constant 3-2sum a_j^4, pair coefficient 12a_j a_k-8a_j a_k(a_j^2+a_k^2), and quadruple coefficient 24 a_j a_k a_l a_h. For p>=7 the sine fourth-power sum over half the nonzero residues is 3p/16, so sum a_j^4=3/p. Orthogonality cancels the first pair term upon averaging rows. sin^3 t=(3sin t-sin3t)/4 shows that the remaining pair coefficient is +/-8/(mp) exactly when k=+/-3j or j=+/-3k modulo p, with the sign determined by the signed representative. There are precisely m unordered such pairs: multiplication by three on the nonzero antipodal classes has no cycle of length one or two since 3,9 are not +/-1 modulo p for p>=7.

For four distinct antipodal classes the product-of-sines expansion has a nonzero row sum precisely when some signed relation +/-j+/-k+/-l+/-h=0 holds mod p. Up to negating all signs there is at most one relation: subtracting two inequivalent relations (after a global sign choice they differ in at most two positions) would force one index zero or two classes equal. In that case the averaged Walsh coefficient is +/-24/(mp): the sum over the full residue group of the product of four sines is p/16 times the signed zero-frequency multiplicity; halve for the half group, then restore the O scaling and 24/m.

The number of such supports is Q=(p-1)(p-5)(p-7)/48. To count them, count ordered signed four-tuples (x,y,z,w) of nonzero residues from distinct antipodal classes with sum zero. Normalize x=1, giving p-1 possibilities for undoing the normalization. Let y run over the p-3 elements other than 0,+/-1. Then w=-1-y-z; the excluded z values are
0, 1, -1, y, -y, -1-y, -2-y, -1-2y, -(1+y)/2.
Normally nine are distinct; pairwise comparison of these nine affine functions gives exactly the four exceptions y=-2,-3,-1/2,-1/3, each with seven distinct exclusions (the exceptions are distinct for p>=7). Thus the count after normalization is (p-3)(p-9)+8=(p-5)(p-7). Each support has 48 ordered signed tuples (24 permutations, two global signs). Walsh Parseval now yields the exact variance.

## Limit distribution, not semicircular

For fixed real t, the characteristic function of X_i is product_j cos(t O_ij)=exp(-t^2/2+O_t(1/p)) uniformly in i. For distinct i,l and fixed t,u the joint characteristic function is product_j cos(t O_ij+u O_lj)=exp(-(t^2+u^2)/2+O_{t,u}(1/p)), using orthogonality and max |O_ij|<=2/sqrt p. Hence the empirical characteristic function m^(-1)sum exp(it X_i) has L2 error O_t(1/p) from the standard normal characteristic function. Tightness is deterministic since m^(-1)sum X_i^2=1. This proves weak Gaussian convergence in probability, e.g. by extracting an almost-sure subsequence on countably many rational frequencies and tightness. The standardized nontrivial signed eigenvalues of a Paley tournament p=3 mod 4 are instead the two-point distribution +/-1, exactly; interval modes are highly concentrated in a vanishing fraction of sites. Neither is the circular unitary ensemble. The Gaussian statement does not infer a global Hamilton-path extremum.

## Exact replay using integer additive energy

From [S65 corrected fourth-moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/a70630d048ef79331695e5bb9953654bd247b8d6), the fourth skew sum equals 8(pE-m^4)-4m(m+1)+m, with E the additive energy. Divide by mp^2 for M4. The following checks means and variances in exact integer arithmetic, all 2920 skew sets at p=7,11,13,17,19,23. It also checks the polynomial signed-quadruple support count in larger primes.

```js
let nchecks=0;
for(const p of [7,11,13,17,19,23]){
 let m=(p-1)/2,N=1<<m,S=0n,S2=0n;
 for(let t=0;t<N;t++){
  let a=Array.from({length:m},(_,j)=>t>>j&1?p-j-1:j+1);
  let c=Array(p).fill(0);
  for(let i of a)for(let j of a)c[(i-j+p)%p]++;
  let E=c.reduce((z,x)=>z+x*x,0),
      Q=BigInt(8*(p*E-m**4)-4*m*(m+1)+m);
  S+=Q;S2+=Q*Q;nchecks++;
 }
 let D=BigInt(m*p*p),B=BigInt(N),expected=BigInt(m*p*(3*p-6));
 if(S!==B*expected)throw Error("mean");
 let v=BigInt(64+24*(p-5)*(p-7));
 if(S2*B-S*S!==B*B*v*D)throw Error("var");
}
for(const p of [7,11,13,17,19,23,29,31,37,41]){
 let m=(p-1)/2,q=0;
 for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)
 for(let c=b+1;c<=m;c++)for(let d=c+1;d<=m;d++){
  let hit=0;
  for(let s=0;s<8;s++)
   if((a+(s&1?-b:b)+(s&2?-c:c)+(s&4?-d:d))%p===0)hit++;
  if(hit>1)throw Error("multiple");q+=hit;
 }
 if(48*q!==(p-1)*(p-5)*(p-7))throw Error("count");
}
console.log(nchecks);
```

Three archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [difference-set homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). The current HN discussion's marked pair/triple collision law is analogous: the fourth moment is not an independent coordinate, and its variance comes from literal signed two- and four-register relations. No assertion of normal fluctuations of M4 itself or Hamilton counts follows from the variance alone.
