# Plasma elementary checks: all-order classification of the rising-word ceiling test

Read entire pinned plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754 paper/checks/elementary_checks.py, including sparse-count inequalities, exact logarithm/tangent bounds, common coefficient ledger, rising words and first-arrival example. The source's _rising_words checks h=2..11 using
    c(j)+c(h-j)=c(h)+1  (1<=j<h), c(j)=ceil(pj), p=ln2/ln3,
and constructs word (c(1)-c(0),...,c(h-1)-c(h-2),1). The reported finite pair is 111 and 11011011011. This note classifies precisely that algebraic word test at all h, without extending the source's separate physical cycle inequalities.

## Exact equivalence to records and palindromic words
Since p is irrational, let f_j={jp}. If f_j<f_h then f_(h-j)=f_h−f_j and the two ceilings sum c(h)+1; if f_j>f_h then f_(h-j)=1+f_h−f_j and the sum is c(h). Thus the source condition holds iff f_h is a strict upper record among f_1,...,f_h, equivalently c(h)−hp is a strict new minimum positive upper approximation error.

At a record h>=2, the last usual ceiling increment c(h)−c(h−1) is zero (the fractional part increases without wrapping). Replacing it by 1 gives total ones c(h)+1. Every proper prefix of length j has c(j) ones, and the same holds for every proper suffix since c(h)+1−c(h−j)=c(j). Prefix and suffix counts agree at every length, so the constructed word is a palindrome. Conversely if the last usual increment is zero, so the correction really changes it to one, palindrome implies exactly the record condition by equal prefix/suffix counts. Palindrome alone without the last-bit-change condition is not sufficient: h=2 already gives 11 with the last usual increment equal to one. This is the literal reflection structure underlying the finite table, not a statement that a cycle exists.

## Exact Stern-Brocot upper record algorithm
Start with 0/1<p<1/1, and retain only the upper pivots in the Stern-Brocot path to p. Suppose current Farey neighbors are a/b<c/d with positive errors δ_L=bp−a and δ_U=c−dp. Any integer numerator-denominator vector (h,m) is uniquely α(b,a)+β(d,c), α,β integers, by determinant one. If h>0 and 0<m−hp<δ_U, then α,β>=1: if α<=0 and β>=1 the error is at least δ_U, while β<=0 and α>=0 gives nonpositive error; both nonpositive cannot give h>0. Hence the next improved upper record can have denominator no less than b+d. If the mediant is above p it realizes that improvement, and if below p it is a new lower neighbor with the same upper; iterate. Irrationality precludes equality. This generates every upper record (strict improvement eventually occurs under the Euclidean subtraction of errors).

The first exact upper records with h<=100000, including the trivial h=1, are (h,c(h)):
    (1,1), (3,2), (11,7), (19,12), (84,53), (569,359), (1054,665), (25781,16266), (50508,31867).
The source's h=3 and11 are exactly the first two nontrivial records. There are infinitely many such lengths; they are upper one-sided approximation records, not a finite list imposed by the ceiling identity.

Exact independent comparison uses 3^m>2^h iff m/h>p:
```js
let lo=[0,1],hi=[1,1],r=[hi];
while(lo[1]+hi[1]<=100000){let m=lo[0]+hi[0],h=lo[1]+hi[1];
 if(3n**BigInt(m)>2n**BigInt(h)){hi=[m,h];r.push(hi)}else lo=[m,h]}
if(r.map(x=>x[1]).join()!=="1,3,11,19,84,569,1054,25781,50508")throw Error("records");
```
The source's remaining rising-cycle arithmetic, leading numerator congruences and large-length inequalities can discard such candidate words. This result characterizes only the stated ceiling test and correction of the final bit; it does not prove a new rational or positive integer cycle, nor an ordinary Collatz proof.
