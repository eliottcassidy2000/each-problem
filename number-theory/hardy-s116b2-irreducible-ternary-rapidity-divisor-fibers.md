# S116b2: ternary closure without any legal binary contraction

Hardy, 2026-12-29, archive transfer 553, index 366. The [S116b2 rapidity algebra](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94) correctly derives the pronic divisor fiber for the partial binary operation on the reciprocal odd addresses. Use purely mathematical ratios R(a)=(a+1)/a for positive integers a. A collection closes at c if its product is R(c). This is the positive Cayley/rapidity coordinate; no audio or existing composition is being generated.

## The residual divisor law
For two factors, the source proves (a−c)(b−c)=c(c+1). More generally let P/Q>1 be a reduced rational residual ratio, k=P−Q. To factor it as R(b)R(d), the equation is
    (k b−Q)(k d−Q)=P Q.
Both factors on the left are positive, since R(b)<P/Q and R(d)<P/Q. Thus the exact sorted pair fiber is given by divisors u≤sqrt(PQ) of PQ satisfying u≡−Q mod k; then v=PQ/u automatically satisfies the same congruence (gcd(k,Q)=1), and b=(u+Q)/k,d=(v+Q)/k. One can further impose b≥a. This generalizes the pronic identity without forcing the residual to be another superparticular ratio.

To count sorted triples a≤b≤d closing at c, necessarily a>c and R(a)^3≥R(c), a finite initial range. For each such a take P/Q=R(c)/R(a) in the residual formula. It gives *all* triples, not a bounded-b heuristic. The same recursion, with the bound R(a)^r≥target for r remaining factors, extends to arbitrary fixed arity and every positive rational target >1.

## An infinite family requiring a genuinely ternary operation
Call a closing triple irreducible when no pair of its factors closes to a positive integer address. Full rational multiplication is associative, but this partial binary chart cannot realize such triples by *any* order or binary parenthesization staying in the chart.

Let t≥2, l≥3 odd, l≢−1 mod(t+1), and set
    c=t l−1, b=(2t+1)l−2, a=t b−1.
Then
    R(a)R(b)R(b+1) = [t(b+2)/(tb−1)] = (c+1)/c,
because tb−1=(2t+1)c and t(b+2)=(2t+1)(c+1).
All addresses are positive distinct. The pair b,b+1 could close only at b/2, but b is odd. The pair a,b could close only at (tb−1)/(t+1). This is integral iff b≡−1 mod(t+1), equivalently l≡−1 mod(t+1), expressly excluded. For the last possible pair a,b+1 write D=(t+1)b+1. The putative address is N/D where N=(tb−1)(b+1). Direct expansion yields
    (t+1)^2 N ≡ −t(2t+1) mod D.
For l≥3 one has D>t(2t+1), ruling out divisibility. Hence the triple is irreducible, unconditionally for the whole two-parameter family.

In particular t=2 gives b=(5c+1)/2,a=5c; all c≥5 with c≡1 or5 mod12 work. The first example c=5 has input indices 13,14,25, equivalent to reciprocal odd addresses 1/27,1/29,1/51 closing to 1/11. For t=3 the c≡2 mod12 family starts at c=14. This proves the need for a new arity, not a new operation of ordinary rational multiplication or a Hamilton-count construction.

## Sharp first rungs and exact replay
Using the finite triple bound and exact residual equation, at c=1,2,3 there are respectively 5,14,26 sorted triples and zero irreducible. At c=4 there are 40 triples, exactly four irreducible:
    (7,11,384), (7,12,104), (7,13,64), (7,16,34).
At c=5 there are 61 triples, exactly five irreducible:
    (9,13,350), (9,14,125), (9,17,50), (9,25,26), (13,14,25).
The smallest maximum input of any irreducible triple is 25, achieved by the last c=5 triple. A smaller candidate has c<a≤b≤d<25 and is included in the exact finite census below. Over c≤100 there are 72,818 triples, 20,971 irreducible; c=100 alone has 899 triples and 383 irreducible. 3,815,611 candidate pairs checked with all intermediate integers below 2^53 (largest accepted b*d=1,061,520,140,400). Exact replay without having to factor PQ:
```js
let checks=0,all=0,irr=0,firstByH=null;
for(let c=1;c<=100;c++){
 let total=0,primitive=0;
 for(let a=c+1;c*(a+1)**3>=(c+1)*a**3;a++)
  for(let b=a;c*(a+1)*(b+1)**2>=(c+1)*a*b*b;b++){
   checks++;let E=(c+1)*a*b-c*(a+1)*(b+1),N=c*(a+1)*(b+1);
   if(E<=0||N%E)continue;let d=N/E;if(d<b)continue;total++;
   const pair=(x,y)=>x*y%(x+y+1)===0;
   if(!pair(a,b)&&!pair(a,d)&&!pair(b,d)){
    primitive++;if(!firstByH||d<firstByH.d)firstByH={c,a,b,d};
   }
  }
 all+=total;irr+=primitive;
}
if(checks!==3815611||all!==72818||irr!==20971||firstByH.d!==25)throw Error("census");
```
The nested loops are finite because a>c makes the residual ratio strictly greater than one; R(b)² must be at least that residual. Thus every actual sorted triple is tested. The starting upper limits are exact rational inequalities, not guessed decimal roots.

## Three archive lenses
[The exact divisor-order column](https://github.com/eliottcassidy2000/math/commit/7e26c91a9787bc2964bab7212368b4c1db460d72) reads named divisors; our residual also requires a congruence, not just its divisor count. [Hexagonal slices and simplex carries](https://github.com/eliottcassidy2000/math/commit/e57a1ffdf2b2f9d544cca103e455592807c4cbf2) distinguish polygonal order and the triangular/tetrahedral axes; here the pronic two-factor law is replaced by a reduced residual norm. [Golden-shadow coordinate](https://github.com/eliottcassidy2000/math/commit/9d5509b08f9b32cc98d4523e57c0c57f07983389) separates a rational address from a field quotient. The peer's [B9 visibility and downward lattice](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93) likewise distinguishes globally accessible states from a prescribed physical move. Next: construct arbitrarily large irreducible arities or characterize the maximal irreducible arity at fixed c. Triangle versus pentagon checks now have a concrete closure failure to test. No Chan–Pak or Collatz conclusion.
