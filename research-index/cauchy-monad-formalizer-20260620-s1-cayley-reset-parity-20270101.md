# Cayley fold: exact reset parity and a pole-free permutation

Chronological archive: monad-formalizer:2026-06-20:S1. Actual source https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2 and the forwarded formal-group n-fold sum closed form. This is an elementary extension, not a new Lean replay. Atlas: https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/guarded-computation and https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/cross-fold-seams.

## The exact parity law

Work over the reals and suppose each input a differs from ±1. Interpret F(x,y)=(x+y)/(1+xy) with division by zero totalized to zero (the source's Lean convention). Let Q(a)=(1+a)/(1-a), so all input factors are finite nonzero and unequal to -1. Process the list from the innermost suffix outward. Start T=1, r=0. At an input a multiply T by Q(a); if that product equals -1, reset T=1 and increment r. Otherwise retain the product.

By induction the actual fold has Cayley value T, while the unbroken product P of all inputs so far equals (-1)^r T. Indeed, on an ordinary step the Cayley homomorphism holds. A collision T Q(a)=-1 is precisely 1+ay=0 for the current finite fold y; it returns 0 whose Cayley value is 1. No ordinary step produces ±1 since a,y avoid ±1. Hence if P differs from -1, the fold agrees with the global product formula iff r is even. If P=-1, the global formula is undefined as a partial rational expression; the ordinary projective value is infinity.

In particular the source's no-suffix-pole hypothesis is sufficient but not necessary for equality under totalization. Literal list [2,-1/2,2,-1/2] has two pole resets, global product Q=1, and actual fold and global formula both 0. The source's [2,2,-1/2] has one reset, global Q=3, ordinary expression 1/2 but actual fold 2. The distinction is between a denominator certificate for a calculation and accidental agreement after totalization.

## Existence of a safe order

If P is not -1, there is always an order with no reset, over the reals. For n>=2 remove a factor q such that P/q differs from -1, construct an order for the rest and append q (processing order). Such a q must exist: if all factors equal -P, then they are identical q with q^(n-1)=-1. A real q would have to be -1, excluded. The cases n=0,1 are immediate. This is a backward greedy algorithm (at most n(n+1)/2 equality tests). It need not preserve a supplied order. If the input also contains +1 or -1 but not both, put one such absorbing input innermost; the fold is its sign, without poles. If both signs occur the diagonal product has Pplus=Pminus=0, and no global quotient is asserted.

Realness matters. Over C take q=exp(i*pi/3), four copies. q≠-1 and q^4≠-1, yet every order passes q^3=-1. The greedy obstruction is exact for that bank. No universal complex ordering claim.

## Exact replay

Standalone Node/JS; folds are computed independently as rational fractions using BigInt. Enumerates all lengths 0..6 over seven inputs, including repeated inputs. Output 137257 words, 132661 globally defined orders tested by the greedy construction, 21868 with odd reset count, 2160 with at least two resets.

```js
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b){[a,b]=[b,a%b]}return abs(a)}
function R(a,b=1n){if(b===0n)return [0n,1n];let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g]}
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>R(x[0]*y[1],x[1]*y[0]);
const one=R(1n),neg=R(-1n),zero=R(0n);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const q=x=>div(add(one,x),add(one,R(-x[0],x[1])));
const qi=x=>div(add(x,neg),add(x,one));
const f=(x,y)=>div(add(x,y),add(one,mul(x,y)));
const bank=[R(-3n),R(-2n),R(-1n,2n),zero,R(1n,2n),R(2n),R(3n)];
let total=0,defined=0,odd=0,multiple=0,sort=0;
function test(v){let p=one,tail=one,r=0,a=zero;
 for(let x of v){let z=q(x);p=mul(p,z);tail=mul(tail,z);
  if(eq(tail,neg)){r++;tail=one}a=f(x,a)}
 if(!eq(q(a),tail))throw Error("tail");
 if(!eq(p,mul(r%2?neg:one,tail)))throw Error("reset");
 if(!eq(p,neg)){if(eq(a,qi(p))!==(r%2===0))throw Error("match");
  defined++;let rem=v.map(q),P=p;
  while(rem.length){let i=rem.findIndex(x=>!eq(div(P,x),neg));
   if(i<0)throw Error("permutation");P=div(P,rem[i]);rem.splice(i,1)}sort++}
 if(r%2)odd++;if(r>=2)multiple++;total++}
function go(v,n){test(v);if(n)for(let x of bank)go([...v,x],n-1)}
go([],6);console.log({total,defined,odd,multiple,sort});
```

The marked pole count is a precise boundary register, analogous to the two-triangle rhombus seam in the current Hadwiger–Nelson discussion: a global scalar product alone forgets where the calculation reset. No claim about a global conjecture is made.
