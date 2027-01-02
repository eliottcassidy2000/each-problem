# Integral pair-product chart for equal three-shore Walsh shape energies

For three fixed color occupancies a,b,c, the difference between the fourth-level P5 and two disjoint wedge reveal probabilities is, up to nonzero factors, the peer-derived symmetric polynomial 9xyz-(x+y+z-2)(xy+xz+yz), with x=a-1,y=b-1,z=c-1. This note does NOT rederive that Walsh expansion; it classifies a natural exact subchart of its supplied equality equation.

## Complete integer factor chart

Suppose x,y,z can be written, after sorting, as x=AB,y=AC,z=BC with positive integers A<=B<=C. Then the equality equation holds **if and only if**

(A,B,C)=(r,r+1,r+2), r>=1, or (A,B,C)=(2,2,4).

Consequently the shifted occupancies are (r(r+1),r(r+2),(r+1)(r+2)), or the exceptional (4,8,8). Adding one to each produces actual positive occupancies. The first family is completely distinct and infinite. This is a full classification in the integral pair-product subchart, not all equality triples (e.g. shifted (3,6,7) need not admit integer latent factors).

Proof: after substituting the products and canceling ABC, the condition is

(A+B+C)(AB+AC+BC-2)=9ABC.

The left-hand difference without the 2 equals the standard identity

A(B-C)^2+B(A-C)^2+C(A-B)^2=2(A+B+C).

Put A=m, B=m+u, C=m+u+v, u,v nonnegative integers. Rearranging yields

2m(u²+uv+v²-3)+(2u+v)[u(u+v)-2]=0.

If u,v>=1, both terms are nonnegative; equality requires u=v=1, and then every m works. If v=0,u>=1, at u=1 both terms are negative, for u>=2 both positive. If u=0,v>=1, the equation is m(v²-3)=v. v=1 impossible, v=2 gives m=2, and v>=3 gives 0<m<1. u=v=0 impossible. This exhausts all integer latent factors.

For an arbitrary positive equality triple x<=y<=z, membership in this subchart can itself be checked without search: A=sqrt(xy/z), B=sqrt(xz/y), C=sqrt(yz/x) must all be positive integers. The chart explains the consecutive-product family by a genuinely different higher-order identity, not just a fitted sequence.

## Finite replay

All 88,560 sorted latent triples up to 80 are tested directly.

```js
let checked=0,sol=[];
for(let a=1;a<=80;a++)for(let b=a;b<=80;b++)for(let c=b;c<=80;c++){
 let x=a*b,y=a*c,z=b*c,l=9*x*y*z,r=(x+y+z-2)*(x*y+y*z+z*x);
 let p=(b===a+1&&c===a+2)||(a===2&&b===2&&c===4);
 if((l===r)!==p)throw Error(JSON.stringify({a,b,c}));
 if(p)sol.push([a,b,c]);checked++
}
console.log({checked,solutions:sol.length})
```

Returns 88560 tests and 79 solutions. Arithmetic is exact in this test range.

Related: [the literal two-shore Walsh law and three-shore shape distinction](https://github.com/eliottcassidy2000/each-problem/commit/c10ddd700fe8aaa1fad99476ed62d19245c6b83a), [named wedge-cut code](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1), [allocation ANOVA](https://github.com/eliottcassidy2000/math/commit/52a1992c21d436e91876779795e235fe45b51724). No conclusion about general Chan–Pak count realization follows.
