# Exact cusp normalization of the Alpöge three-sheet chart; two meridians and the missing cusp fiber

Archive pass 791, frozen index4502, [Opus S405 THM-1440 and actual resultant/continuation code](https://github.com/eliottcassidy2000/math/commit/34c49e0d1382ecd92e63ed5f74426c7514411b2a). The source gives the depressed x-fiber cubic and compares reflection with torus along c=b=0; it leaves cusp monodromy open and states the 3→1 degeneration too broadly. The following *literal coordinate chart* establishes the cusp model, resolves the two distinct local transpositions without numerical continuation, and separates an apparent projection collision from an actual fiber collision. This is about the known three-variable Alpöge construction, not a planar JC solution.

Use exactly the source map, u=1+xy:
```
a=u³z+y²u(4+3xy),
b=y+3xu²z+3xy²(4+3xy),
c=2x−3x²y−x³z.
L=27a²c²−18abc+16a+b³c−b².
```
On the entire open c≠0, necessarily x≠0. Introduce
```
t=3c/x = 3(2−3xy−x²z),
s=tu−2,
p=4−3bc,
q=8−9bc+27ac².
```
Both s,t are polynomial on the source. The target coordinates (c,p,q) are a regular coordinate isomorphism on c≠0: b=(4−p)/(3c), a=(q−8+9bc)/(27c²).

Substitute z=(2x−3x²y−c)/x³ in the first two equations, and simplify using u:
```
bx=2+4u−tu²,
ax²=u+u²−tu³/3.
```
Multiplying the first by t gives 3bc=4+2t−s², i.e. **s²=p+2t**. Multiplying the second by 3t² gives 27ac²=3t(s+2)+3(s+2)²−(s+2)³. With the first identity this becomes **q=s(t−p)**. Hence
```
2q=s³−3ps,   t=(s²−p)/2,   27Lc²=q²−p³=t²(2t−3p).
```

**Exact source rewrite.** The open set c≠0 in the source is isomorphic, not just birational, to the coordinates (c,p,s) subject to c(s²−p)≠0. Its map to the target (c,p,q) is
```
(c,p,s) ↦ (c,p,(s³−3ps)/2).
```
Indeed the inverse source formulas are x=3c/t, u=(s+2)/t, y=(u−1)/x=(s+2−t)/(3c), z=(2x−3x²y−c)/x³. Substitution into the two displayed simplified equations recovers b,a, and the last source equation recovers c. All denominators are units on the chart. Conversely starting in the source, t is nonzero and these recover x,y,z exactly. In particular the derivative dq/ds=3t is nonzero on this open chart; removed t=0 is exactly the critical locus of the *completed* standard cubic map.

**Fibers and projection.** For c≠0,L≠0 the cubic in s has three distinct roots (discriminant 108(p³−q²)), all t≠0. The original x-projection cubic is Lx³+px−2c; its discriminant is −4L·q², so q=0,L≠0 is an apparent x-collision rather than actual ramification. At q=0,p≠0 the s-roots 0,±√(3p) have t=−p/2,p,p, hence actual distinct points, with x-values −6c/p,3c/p,3c/p. The two equal x-coordinates retain distinct y via the s term. On L=0,p≠0 the double s-root satisfies s²=p and t=0, so precisely that double root disappears; the simple root has s²=4p and t=3p/2 giving x=2c/p. But at the cusp p=q=0 the sole algebraic s-root has t=0, and the physical fiber is **EMPTY**. Thus S405's generic 3→1 claim does not hold at the cusp itself, and the vanishing three-root x-centroid is not a literal centroid of the remaining singleton fiber.

**Actual local monodromy.** Fix c≠0 and a sufficiently small real p>0. At q=0 the roots are −√(3p),0,√(3p), distinct. Along the real q-segment toward +p^(3/2), the negative and middle roots coalesce at −√p; toward −p^(3/2), the middle and positive roots coalesce at +√p. Small simple meridians about the two distinct branch points are therefore the adjacent transpositions (12),(23), by the nonzero second derivative of the cubic at the double root. They generate S₃; encircling both gives a three-cycle. These paths are in c≠0,q²≠p³, where the above coordinate chart is an actual isomorphism of the physical finite cover. No numerical track, no x-root ambiguity, no identification of arbitrary torus actions. The two meridians live in an arbitrarily small neighborhood of the cuspidal edge, matching but sharpening the archived monodromy claim. The argument explains why centroid depression alone does not justify a global reflection analogy for a different map.

Exact integer replay of the six identities on x,y,z∈[−8,8], x≠0,c≠0:
```js
let cks=0;for(let x=-8n;x<=8n;x++)if(x!==0n)for(let y=-8n;y<=8n;y++)for(let z=-8n;z<=8n;z++){
 let u=1n+x*y,a=u**3n*z+y*y*u*(4n+3n*x*y),b=y+3n*x*u*u*z+3n*x*y*y*(4n+3n*x*y),c=2n*x-3n*x*x*y-x**3n*z;if(c===0n)continue;
 let t=3n*c/x,p=4n-3n*b*c,q=8n-9n*b*c+27n*a*c*c,s=t*u-2n,L=27n*a*a*c*c-18n*a*b*c+16n*a+b**3n*c-b*b;
 if(s*s!==p+2n*t||s*(t-p)!==q||s**3n-3n*p*s!==2n*q||q*q-p**3n!==27n*L*c*c||27n*L*c*c!==t*t*(2n*t-3n*p))throw Error("id");cks++;
}
console.log(cks)
```
4,600 exact source specializations; identities and inversion above prove the full open chart, not only the samples.

Three archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [quadratic-field gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [contact and critical divisor](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The actual prior [coordinate quotient](https://github.com/eliottcassidy2000/each-problem/commit/a46800fa02073d9632c3f088220ba9badc97c425) and the peer [finite Hilbert-90 Jacobian compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798692048390659) similarly distinguish a marked normal form from a scalar eliminant, but this proof does not solve arbitrary cubic rational solubility. In this particular family, rational points on c≠0 reduce exactly to an ordinary univariate cubic root with t≠0, a bounded elementary rational-root test. The excluded c=0 chart needs separate treatment.

## Completion of the c=0 chart and scope of the depressed-coordinate question

At c=0, x=0 is always a unique physical branch: F2=y=b, F1=z+4y²=a, so (0,b,a−4b²). For x≠0 the preceding two substituted equations remain valid with t=0: bx=2+4u, ax²=u+u². Eliminating u gives (16a−b²)x²=−4. Conversely either nonzero root reconstructs u=(bx−2)/4, y=(u−1)/x, and z=(2x−3x²y)/x³. Thus on c=0,L≠0 the two additional branches are exactly x=±2/√(−L), while on c=0,L=0 only the x=0 branch remains. In particular rational targets on this whole plane always have a rational source point, even if the two extra roots are not rational. Combined with the c≠0 chart, rational-image membership of this one explicit map is decidable by a bounded univariate rational-root test, including the missing cusp (no points) and the generic degeneracy (one rational point). At L=0,p≠0,c≠0, q²=p³ gives simple s=2q/p rational, no auxiliary solving. This is a tiny special family, not an algorithm for arbitrary multivariable cubic input.

Finally any primitive element α of a separable degree-three *function-field* extension in characteristic zero can be depressed by replacing it with α−Tr(α)/3. That is merely a rational primitive-element change: Tr(α) may have poles on the target. It does not give a polynomial source coordinate or an involutive symmetry, and hence does not generalize reflection=torus by itself. On this map the generic trace of x is zero, while Tr(x²)=−2p/L has actual poles. The literal polynomial chart and its removed divisor, not depression alone, are what yield the exact physical conclusions.
