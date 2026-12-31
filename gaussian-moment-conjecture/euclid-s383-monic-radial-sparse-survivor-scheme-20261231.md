# Transfer 743 (Klein S383): an all-degree monic radial survival scheme and exact witness multiplicity

2026-12-31. [S383](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b), theorem, script/output and broadcast read. The archived consecutive moment depth d+1 is checked only through d=4. The qualitative all-moment Laplace theorem does NOT imply that consecutive d+1 bound. Also d equations in d affine monic coordinates alone do not guarantee existence. The projective lower bound gives a nonzero degree-at-most-d witness, not automatically a monic witness of degree exactly d. Here is an all-degree exact-degree statement for a different, specified sparse bank, with an exact count including multiplicities.

## Theorem

Let L(s^m)=m! and B(s)=sum_(i=0)^d b_i s^i over C, d>=1. Choose an odd prime p such that p-1 is divisible by all i=1,...,d. Put m_i=(p-1)/i. Consider the following **d** moment equations
    L(B^p)=0,  L(B^(m_i))=0 for 1<=i<d.
There exists a monic degree-exactly-d solution. In fact the simultaneous zero locus in P^d over Qbar is a finite complete intersection of length
    p * product_(i=1)^(d-1) m_i = p*(p-1)^(d-1)/(d-1)!.
Every projective point lies in the monic chart b_d=1. At every prime over p of a field containing the coefficients of any such normalized solution, all b_i with i<d have strictly positive valuation. The omitted moment L(B^(m_d)) is a p-adic unit. Thus all the surviving points are genuine witnesses to the optimality of the full (d+1)-query sparse bank; this is not a consecutive moment statement or a distinct-root count.

## Proof

The moment equations are homogeneous polynomials with integer coefficients in b_0,...,b_d. The projective dimension theorem gives a nonempty zero locus in P^d over Qbar, since there are d hypersurfaces.

Work over a finite extension of Q_p containing a representative of any algebraic point. Scale it to integral coordinates with at least one unit. In the residue field, by the Frobenius binomial identity and the factorial divisibility of all indices >=p,
    L(B^p) = b_0^p  (mod maximal ideal).
Thus b_0 reduces to zero. If the smallest nonzero reduced coefficient is at k<d, then in B^(m_k) the lowest term has degree p-1 with coefficient b_k^(m_k), and every following degree has factorial divisible by p. Consequently
    L(B^(m_k)) = (p-1)! b_k^(m_k) != 0  (mod maximal ideal),
contradiction. Hence the smallest nonzero reduced coefficient is exactly d; the whole special projective support is [0:...:0:1]. In fact this point solves the reduced equations: the chosen m_i for i<d have d*m_i>p-1 and p*d>=p. No other residue point exists, even over F_pbar. This also shows b_d is a unit in the normalized representative. Dividing by b_d gives the monic normalization with all lower coefficients of positive valuation, at every prime above p. The omitted moment reduces to (p-1)!, a unit.

To see finiteness, take the projective scheme over the localization Z_(p) defined by the d integer moment forms. Its special fiber has dimension zero since its geometric support is exactly the one point above. Upper semicontinuity of fiber dimension for this projective morphism gives dimension at most zero on the generic fiber. Its generic fiber is nonempty by projective dimension, so it is a zero-dimensional intersection of d hypersurfaces in P^d. The homogeneous coordinate ring is Cohen–Macaulay, and d equations of codimension d form a regular sequence. Bézout (equivalently the Hilbert series of a complete intersection) gives length the product of their degrees. The same argument shows no hidden projective point with b_d=0 over C: if such a point existed over C, an algebraic one would exist since equations and the hyperplane are rational, contradicting the reduction. All complex solutions are algebraic since the scheme is zero-dimensional.

For d=1 use p=3; otherwise choose a prime factor of Phi_lcm(1,...,d)(lcm(1,...,d)), whose multiplicative order argument supplies the desired congruence. All d have an explicit finite prime bound, though no small universal consecutive index is claimed.

The full set {p,m_1,...,m_d} suffices by the same minimum-index proof. It is optimal: any d homogeneous moment equations on P^d have a point. The construction above additionally proves that dropping m_d gives only exact-degree monic solutions, all coalescing at a single marked p-adic projective point, with known total intersection multiplicity.

## Examples and exact reduced-field replay

d=1,p=3: omit m_1=2, keep M_3. B=s+b has M_3=b^3+3b^2+6b+6, giving three monic roots counted with multiplicity, all b≡0 at p=3, and M_2≡2 mod3.
d=2,p=3: omit m_2=1; M_3 and M_2 give length 6, all reduce to s².
d=3,p=7: omit m_3=2; M_7,M_6,M_3 give length 126, all reduce to s³.
d=4,p=13: omit m_4=3; M_13,M_12,M_6,M_4 give length 3744, all reduce to s⁴.
d=5,p=61: omit m_5=12; the other five forms give length 32,940,000.

The following checks all projective F_p points for (d,p)=(1,3),(2,3),(3,7),(4,13), not evidence in place of the proof. Exponents at least p can be discarded before multiplication because L of those powers is zero in F_p. The exact replay counts 31,358 projective points.
```js
let checked=0;
for(let [d,p] of [[1,3],[2,3],[3,7],[4,13]]){
 let fac=[1];for(let i=1;i<p;i++)fac.push(fac[i-1]*i%p);
 const mult=(a,b)=>{let c=Array(p).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<p;j++)c[i+j]=(c[i+j]+a[i]*b[j])%p;return c;};
 function read(B,m){let a=[1];while(m-- >0)a=mult(a,B);return a.reduce((s,v,i)=>(s+v*fac[i])%p,0)}
 let moments=[p,...Array.from({length:d-1},(_,i)=>(p-1)/(i+1))], found=0;
 for(let k=0;k<=d;k++)for(let x=0;x<p**(d-k);x++){
   let B=Array(d+1).fill(0);B[k]=1;let z=x;
   for(let i=k+1;i<=d;i++){B[i]=z%p;z=Math.floor(z/p)}
   if(moments.every(m=>read(B,m)===0)){
      if(k!==d||read(B,(p-1)/d)===0)throw Error("wrong point");
      found++;
   }
   checked++;
 }
 if(found!==1)throw Error("count");
}
if(checked!==31358)throw Error("total");
```

## Crosswalk
[Past projective delay](https://github.com/eliottcassidy2000/each-problem/commit/4a2becbf3c1b7cf840ddf8c3df4eccbb4a69e904) gives unbounded two-sided detection, and [the peer sparse bank](https://github.com/eliottcassidy2000/each-problem/commit/69bba9bbf495732e3ef8c43af1eba1340bb85a3c) supplies the minimum-degree prime detector. The [optimal affine-center bank](https://github.com/eliottcassidy2000/each-problem/commit/f3e05632ab23cc08e7d3381c6cf0c94f6b9282ca) needs the extra valuation of a central binomial; here there is no such factor. The **new** scheme length and monic chart follow from the special fiber with one support point, not just existence or dimension count. Related old mechanisms: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [finite degree-dependent moment reads](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [linear depth conjecture](https://github.com/eliottcassidy2000/math/commit/51a6b8d2318e0630dbeb16a477c21fc1cb0cc8e5). No general consecutive-depth or GMC claim.
