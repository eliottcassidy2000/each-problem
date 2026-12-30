# Concurrent Petersen: equal contact 2-torsion is impossible

This closes the repeated nonzero 2-torsion fork of the marked smooth base-cubic cover, under the actual concurrent rank-five Petersen guards (not all cubic fourfolds). It uses the native three-conic chart in https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2 and the faithful A5/S5 label field/sign field guard from https://github.com/eliottcassidy2000/each-problem/commit/2b423e11da3f5bfccf3c4662f71bbd739a9163c3. The earlier ten-line compiler is https://github.com/eliottcassidy2000/each-problem/commit/a4665c176f74a4f2f9b8d1cfa4e9037c66e633ba.

## Galois and line descent

Write L for the full physical node splitting field and M=Q(s,omega), s^2+10s+64=0, omega^2+omega+1=0. The faithful label group of L is A5 or S5, and the surviving concurrent S5 sign field is Q(sqrt(13)), contained in M because M=Q(sqrt(-39),sqrt(-3)). In particular L M/M is A5 in the surviving case (alternatively it is a subgroup obtained by intersecting with an abelian extension, hence A5 or S5). A5 has no nontrivial abelian quotient and S5 has only the sign quotient. Thus L M cannot contain a biquadratic extension of M. All the native projective coordinates used below are defined over L M by the explicit normal form.

Over the quintic marked field E the chart's branch conics G0,G1,G2 are transitively permuted. The faithful A4 stabilizer in A5 acts freely and transitively on the 12 outside projected nodes. Its normal V4 fixes each conic and acts transitively on the four intersection points of each pair, since those four points are a V4-invariant fiber of the three-pair projection. This action persists over M: the A5 subgroup fixes the abelian constant fields, and in particular the V4 fixes E and M.

Suppose an E-defined smooth plane cubic C has equal nonzero contact classes tau_i. For pair G0,G1, their product restricts to a square, giving G0 G1-Q^2=C*l for a quadratic Q, nonzero linear l, with scale choices allowed. Over the field fixing C and both conics projectively, Q is determined projectively: a square root of the restricted section is unique up to scalar, and restriction of quadratics to C is bijective. Therefore the line l is fixed projectively by V4 and by every element fixing L M; it is defined over L M. The ten-line lemma forces l either to be a chord through two of the four crossings or a common tangent. The chord case is impossible because the four crossings are a transitive V4 orbit and an invariant two-element subset cannot exist. No three crossings are collinear by Bezout. We now exclude the common tangent even over the entire node splitting field.

## Dual squareclass calculation

In the diagonal chart write conic coefficient rows g,h; their dual conics have rows (1/g_i),(1/h_i). The squared coordinates of any common tangent in dual P^2 are proportional to their cross product, hence to
    D_i=(g_i h_i) (g cross h)_i.
Indeed the cross product of reciprocal rows is the negative of this vector divided by product_j g_j h_j. All entries here are nonzero by full spark. The tangent splitting field over M therefore contains the two square roots of ratios D0/D2 and D1/D2. We show that these are independent elements of M*/M*^2. This is stronger than a nonsquare test of the product alone.

Use the three native outside quotient points U from Euclid's exact computation; in the basis 1,s,omega,s*omega they are
    U0=[(-64,-26,64,-16),(-128,-10,-64,16),(0,6,0,0)]
    U1=[(0,-6,0,-6),(128,10,64,26),(64,26,128,10)]
    U2=[(64,-16,-64,-26),(0,0,0,6),(-64,16,-128,-10)].
Rows G_i=U_i cross U_(i+1); scaling any row does not change the ratios of D. Reduce using two embeddings into F43, both valid because 43 divides neither the quadratic discriminants nor the order's index.

* s=36, omega=6: G0=(22,13,6), G1=(36,3,35), G2=(38,1,18). D=(40,23,32). Both D0/D2=12 and D1/D2=37 are nonsquares.
* s=36, omega=36: G0=(1,38,18), G1=(3,36,35), G2=(13,22,6). D=(25,20,9). D0/D2=41 is a square, D1/D2=7 is a nonsquare.

All displayed numerator and denominator entries are units at these primes; the two squareclass characters (1,1),(0,1) distinguish every nontrivial product. Thus the common-tangent field contains a degree-four biquadratic Galois extension of M. It cannot be contained in L M by the group argument. (In the surviving case even a single nonsquare would suffice because L M/M=A5.)

This contradiction disposes of every possible l. Hence the equal-class case cannot occur on the actual marked smooth plane cubic. If the discriminant pullback has geometric genus at most one, its three nonzero 2-torsion classes must be distinct and the double cover is geometrically split. An independent constant quadratic twist and the existence of the candidate cubic, its E-point, and the original norm equation still have to be addressed. This is not a general rational-point obstruction and does not exclude a nodal base cubic, an E-line inside X, or a different projection.

## Minimal replay of the two residues

```js
const U=[[[ -64,-26,64,-16],[-128,-10,-64,16],[0,6,0,0]],[[0,-6,0,-6],[128,10,64,26],[64,26,128,10]],[[64,-16,-64,-26],[0,0,0,6],[-64,16,-128,-10]]];
const p=43,m=x=>(x%p+p)%p,squares=new Set(Array.from({length:p},(_,i)=>m(i*i)));
for(const w of [6,36]){
 const s=36;if(m(s*s+10*s+64)||m(w*w+w+1))throw Error("embedding");
 const v=U.map(a=>a.map(([a,b,c,d])=>m(a+b*s+c*w+d*s*w)));
 const cross=(a,b)=>a.map((_,i)=>m(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]));
 const G=v.map((x,i)=>cross(x,v[(i+1)%3]));
 const D=cross(G[0],G[1]).map((x,i)=>m(x*G[0][i]*G[1][i]));
 if(D.some(x=>!x))throw Error("unit");
 console.log({s,w,G,D,characters:D.slice(0,2).map(x=>squares.has(m(x*D[2]))?0:1)});
}
```
