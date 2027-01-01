# S116b2: genuinely ternary partial Cayley composition

Source: [actual S116b2 rapidity algebra](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94). The archived binary composition of the positive superparticular ratios R(a)=(a+1)/a lies in the same family iff c=ab/(a+b+1) is a positive integer, equivalently (a-c)(b-c)=c(c+1).

An actual higher-arity phenomenon, not a numerical analogy with tournament Hamilton counts: R(a)R(b)R(d)=R(c) may hold with NO binary pair in the family. Hence the partial binary operation does not generate all ternary closed products, despite associativity of multiplication of unrestricted ratios.

## Infinite family

For every c=1 mod3 with c>=4 put
a=c+3, b=c+(c(c+1)+1)/3, d=c(a+1)(b+1).
Then D=ab-c(a+b+1)=(a-c)(b-c)-c(c+1)=1. Multiplying the equation R(a)R(b)R(d)=R(c) through shows that it is equivalent to dD=c(a+1)(b+1), so it holds exactly.

No first pair can be composed inside the family: ab/(a+b+1)=c+1/(a+b+1) is nonintegral. For any x,y, the binary condition is equivalently x+y+1 divides x(x+1). Here d>a(a+1) because c(b+1)>a for c>=4, and d>b(b+1) because c(a+1)=c(c+4)>(c²+4c+1)/3=b. Thus neither pair with d can close. Every binary tree on three leaves has some sibling leaf pair, so this is irreducible under all parenthesizations and reorderings. Example c=4, (a,b,d)=(7,11,384).

## Complete finite compiler, all c

Sort a<=b<=d. Since each ratio exceeds 1, a>c. Reciprocating gives c/(c+1)=prod (1-1/(x+1)). For a fixed minimum a the right-hand side is at least 1-3/(a+1) by the product union bound. Hence a+1<=3(c+1). Once a is fixed, the remaining product of reciprocals equals c(a+1)/[a(c+1)], which is at least 1-2/(b+1). Thus b+1<=2a(c+1)/(a-c). Iterate these finite ranges; D must be positive, d=c(a+1)(b+1)/D integral and d>=b. The same union bound with k remaining factors gives a recursive finite compiler for rational targets at any fixed arity (in fact primitive recursive jointly in target and arity via elementary recursively updated integer bounds). Every realized product is checked exactly.

Complete first four output banks: c=1,2,3 have respectively 5,14,26 unordered ternary decompositions, all reducible somewhere. At c=4 there are 40, of which exactly four have no reducible pair: (7,11,384), (7,12,104), (7,13,64), (7,16,34). The replay below enumerates further banks through c<=20. No unrestricted mathematical conjecture follows from the small source values 7 or 21.

```js
for(let c=1;c<=20;c++){
 let total=0,primitive=[];
 for(let a=c+1;a<=3*(c+1)-1;a++)
 for(let b=a;b<=Math.floor(2*(c+1)*a/(a-c)-1);b++){
  let D=a*b-c*(a+b+1), z=c*(a+1)*(b+1);
  if(D<=0||z%D)continue;
  let d=z/D;if(d<b)continue; total++;
  let pair=(x,y)=>(x*y)%(x+y+1)===0;
  if(!pair(a,b)&&!pair(a,d)&&!pair(b,d))primitive.push([a,b,d]);
 }
 console.log(c,total,primitive.length);
 if(c===4)console.log(primitive);
}
```

Archive bridges: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b). The point is the difference between an unrestricted associative product and a partially closed tree language. It does not supply Turing universality or a relation between tournament presentation counts and rapidity.
