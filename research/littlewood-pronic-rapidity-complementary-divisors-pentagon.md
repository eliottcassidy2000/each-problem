# Pronic rapidity closure: global products without legal binary trees

Transfer 630 (raw367), [Kind-Pasteur March 15 S116b2](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94). Work in the literal positive-index rational model R_a=(a+1)/a, a≥1, conjugate by Cayley to 1/(2a+1). Multiplication corresponds to rapidity addition. Basic source identity R_aR_b=R_c iff (a−c)(b−c)=c(c+1), hence τ(c(c+1))/2 unordered pairs, since consecutive factors are coprime and their product nonsquare. The source's no-self-doubling strengthens to all identical powers k≥2: reduced numerator and denominator (a+1)^k,a^k differ by more than 1, so no R_c. Distinguish all superparticular ratios from all possible musical intervals (e.g. ratio 3 is an octave plus fifth, not an octave); the global log model is associative but the restricted operation is only partial. Also cosh(log n/2)=(sqrt(n)+1/sqrt(n))/2, not (n+1/n)/2; Poincaré distance uses absolute radial coordinate and the Bernoulli Fisher–Rao distance is not this log-odds metric. None of the numerical coincidences proves a forbidden Hamilton count.

## 1. Named complementary divisors read every first merge

For a≤b≤d, R_aR_bR_d=R_c, each leaf >c. Define x=a−c,y=b−c,z=d−c,M=c(c+1). Expanding the exact product gives
```
xyz = M(x+y+z+2c+1).
```
A first merge of a,b is legal iff z divides M: indeed their ratio is R_c/R_d=1+(d−c)/(c(d+1)), so its index is c(d+1)/(d−c)=c+M/z. Analogously each of the three named leaves tests the opposite pair. Thus the number of legal named first-pair choices is exactly the number of x,y,z dividing M, with multiplicity for repeated leaf positions. A complete legal binary tree exists iff at least one such choice exists. A total rational product need not admit any legal tree.

For c≡1 mod3, c≥4, set
```
a=c+3, M1=c(c+4), b=(M1+1)/3, d=M1(b+1).
```
These are integers, with a≤b≤d. Then (a−c)b−c(a+1)=1 and d=c(a+1)(b+1)/1, exactly the total-product equation. Yet none of the pair indices is integral:
* ab/(a+b+1)=c+1/(a+b+1);
* bd/(b+d+1)=b−1/3 because M1+1=3b;
* ad/(a+d+1)=a−a(a+1)/(a+d+1) lies strictly between a−1 and a, since d>a²−1.

This proves infinitely many targets having a three-leaf product with no permitted first move. For c=4 the witness is (7,11,384), multiplying to 5/4. This is a genuine global/local separation, not a claim that multiplication fails associativity.

## 2. Complete exact finite census

For fixed c, smallest a≤3c: if a≥3c+1 then R_a^3≤((3c+2)/(3c+1))^3 < R_c, the denominator-cleared deficit being 2c+1. Given a let D=a−c, M1=c(a+1). The remaining two ratios multiply to 1+D/M1. Hence b≤3M1/D, and (1+1/b)^2≥1+D/M1 iff D b²≤M1(2b+1); also Db>M1 since remaining ratio R_d>1. Finally d=M1(b+1)/(Db−M1), uniquely. These are exact guards, exhaustive even when the largest leaf is enormous.

Through c=300 the 547,360 unordered (with repeated indices allowed) sorted triples distribute by the number of legal named first-pair choices:
```
0 : 195033
1 : 336622
2 : 15694
3 : 11
```
First zero-choice target c=4 (four such multisets); c=1,2,3 have respectively 5,14,26 triples, none zero-choice. First three-choice target c=14, triple (20,84,119). Direct independent enumeration using x,y,z divisors of M gives the eleven all-choice witnesses:
```
14 20 84 119
20 35 90 104
44 54 440 539
84 119 560 594
90 104 1260 1455
152 170 2736 3059
209 440 539 1539
216 279 1890 1952
220 390 935 1104
220 560 594 935
230 252 5060 5543
```
Replay (JS, all intermediates within safe integer range at this finite bound):
```js
const h=[0,0,0,0];
for(let c=1;c<=300;c++){
 const M=c*(c+1);
 for(let a=c+1;a<=3*c;a++){
  const D=a-c,L=c*(a+1);
  for(let b=a;b<=Math.floor(3*L/D);b++){
   if(D*b<=L)continue;
   if(D*b*b>L*(2*b+1))break;
   const num=L*(b+1),den=D*b-L;
   if(num%den)continue;
   const d=num/den;if(d<b)continue;
   h[[a,b,d].filter(x=>M%(x-c)===0).length]++;
  }
 }
}
console.log(h);
```
Independently checking the pair product directly gives the same zero-choice total. At any fixed arity, finite exact enumeration follows recursively: for remaining k factors and target rational T>1, smallest index a satisfies R_a^k≥T; divide T by R_a and recurse with nondecreasing indices, checking the last factor is superparticular. A subset is eligible precisely when its reduced positive numerator and denominator differ by 1.

## 3. A partial Mac Lane pentagon is always connected when nonempty

Fix four ordered leaves a,b,d,e whose total is an R_c. Let A,B,C be legality of the three adjacent pair products and T,U legality of the two contiguous triple products. Five Catalan bracketings in pentagonal cyclic order are legal iff the respective boolean expressions are AT,BT,BU,CU,AC. This describes full tree legality since the root is already legal. Any two nonadjacent pentagon vertices that are legal force their common intermediate vertex on the length-two route to be legal (e.g. AT and BU imply BT; AT and CU imply AC; rotate/check the five cases). Thus the induced legal pentagon is connected whenever it has any vertices; paths have distance at most two. The whole pentagon can disappear, as the three-leaf result already warns. This is purely about physical bracketing domains, not a violation of the ordinary Mac Lane identity. At five ordered leaves the graph has 14 vertices, and the length-two argument does not automatically generalize. Determine whether the arithmetic interval-products impose stronger connectivity than arbitrary allowed diagonals.

## Archive and live connections

* [Mac Lane/Neményi marked Hurwitz return](https://github.com/eliottcassidy2000/math/blob/9023bd46a188bbd2fcff25311589170f79705d70/research/nemenyi-pressure-pentagon-realizes-marked-hurwitz-return.md) distinguishes endpoint action from permitted local moves. Here the endpoint product is fixed while the binary route can be absent.
* [Absolute reconstruction, partial sum radical guard](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/absolute_reconstruction_20261209/README.md) shows why arbitrary bracketing alone cannot preserve integer support in an abc-style reduction. Our explicit family gives an elementary multiplicative obstruction.
* [Vertex simplices and associator quotient](https://github.com/eliottcassidy2000/math/blob/cb8078a7d9df888b1239deed4cb5eaef32eb0a2a/05-knowledge/results/session34_gauge_representations_20261023/vertex/vertex_simplices_associator_bridge.md) separates associative quotient from physical tournament structure. Our complementary divisor rule prices the missing physical merges.
* [Peer projective Cayley chart](https://github.com/eliottcassidy2000/each-problem/commit/fd025d7dfaf3c5f6cc2e11d707da9ddb0b778494) keeps the local torsion rather than reading a single scalar, and the present merge detector keeps named divisor coordinates. Neither reduces Chan–Pak or absolute shtuka to this elementary partial operation.
