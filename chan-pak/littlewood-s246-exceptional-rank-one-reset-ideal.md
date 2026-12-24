# S246: first genuinely exceptional rank-one resets and exact trigger reduction

Archive [S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md), [THM-5120](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5120-lawful-rank-one-reset-transport-and-prime-word-avoidance.md). Pass 146, 2026-12-24 UTC. The archive proves a physical rank-one reset sublanguage, but leaves the full ideal open. We find the shortest exceptions to the known family, reduce all rank-one recognition to two-dimensional triggers, and extend the exceptional family to unbounded minimal word lengths.

## Nonnegative coordinates and exact rank trigger

From rooted state (D,E,U,d), set p=D-d, e=d-E, v=U-D-d+E, and retain E. Use ordered coordinates (p,E,e,v). The change is unimodular with inverse d=E+e, D=p+E+e, U=p+E+2e+v. In these coordinates the seed is (0,0,1,0). The three transfers are

    O:(p,0,E+e,p+2e+2v)
    Z:(2p+2e+v,E+e,0,v)
    J:(p+2e+v,p+e,E,0).

In particular they preserve the nonnegative cone, and D=p+E+e never decreases there. Each has rank three on the full rational space. Their image hyperplanes are respectively E=0, e=0, v=0; their kernels respectively span (0,-1,1,-1),(-1,-1,1,0),(-1,0,1,-1). A letter can reduce rank after an earlier letter only if its kernel belongs to that earlier letter's full image hyperplane. Exactly two ordered pairs qualify: OJ and JZ. Both are the same operator T, with

    T(p,E,e,v)=(2p+2E+4e+2v, p+E+e,0,0).

Its image P is the entire plane e=v=0. Starting at rank four, the first pair of this kind reaches rank two, never rank one. Rank zero is impossible because positive seed count is preserved.

Orient the relation OJ=JZ as a rewrite OJ→JZ. It terminates (one fewer O at each step), and there are no self-overlapping left sides, so disjoint immediate rewrites commute. The elementary terminating local-confluence argument gives a unique normal form, which exactly classifies equivalence under this relation (not necessarily under all possible matrix identities). In a normal word the only trigger is JZ. After any nonterminal rank-two trigger, its image is again P. Therefore **an arbitrary normal word has rank one iff at least one consecutive pair of JZ triggers, separated by a word w avoiding both OJ and JZ and not ending in O, induces determinant zero on P**. Precisely, test the two-by-two determinant of the first two coordinates of T M_w restricted to P. This includes overlapping issues by normalizing first; distinct JZ triggers do not overlap. The test is exact for every word, not a proposed finite-state recognition of all zero determinants.

## Shortest exceptional resets

The archive's rank-one family (OJ or JZ) Z^m O^k J, k>=1, becomes JZ^(m+1) JZ^k in normal form. A normal word contains a factor of this kind iff it contains JZ^+ JZ. Normalizing any context that contains an original known reset preserves such a factor: normalize inside it first, then a left boundary run of O's can only move its initial J left and lengthen the following Z run; the right boundary ends in Z and cannot undo it. Thus rank-one normal words without JZ^+JZ are genuinely outside the old reset sublanguage **even after the stated equivalence**.

Exhaustively evaluate the determinant test over all separating w of length 0 through 10. Exclude trivial w=Z^m, which is the known family. The exact numbers of accepted test candidates by length are 1,2,4,9,21,49,114,265,616,1432,3329 (sum 5842). There are no nontrivial zero determinants below separator length ten. At ten exactly two:

    w_A=OZJJJOZZJJ
    w_B=JJOOZJJJOZ.

Their full normal factors JZ w JZ both have length fourteen and matrices

    A: (18,7,0,0)^T (193,193,331,138)
    B: (138,55,0,0)^T (25,25,43,18).

For the literal physical seed D values are 8275=25*331 and 8299=193*43, respectively. A factor cannot have reduced rank before its second trigger; neither proper prefix nor proper suffix contains two whole triggers. This proves minimality as ordinary contiguous forbidden factors, and the determinant census proves there is no shorter exceptional normal word even after adding arbitrary leading or trailing context. Any shorter exceptional original word would normalize to a shorter exceptional normal word, or be equivalent to a known reset. Hence fourteen is the exact first new length relative to the archive's stated relation and family.

## Infinitely many new minimal factors and prime avoidance

Since Z acts on P as diag(2,1), insert Z^m immediately after the first JZ, for every m>=0, before either exceptional w. The P-image is unchanged, so the terminal determinant is always zero. Each word remains normal, with exactly two JZ triggers and with nontrivial intervening w. All are minimal rank-one factors: deleting either end removes a full trigger, and with fewer than two triggers no rank-one action is possible. In particular the two-sided reset ideal is not generated by a finite list of contiguous words (the already known arbitrary-Z gaps themselves also imply this), and the old parameterized family plus all OJ↔JZ equivalents misses infinitely many new minimal factors.

More explicitly for w_A use (s,t)=(69,55), output vector V=(18,7,0,0); for w_B use (s,t)=(9,7), V=(138,55,0,0). The rank-one factor with m inserted Z's has scalar charge row

    (2^(m+1)s+t, 2^(m+1)s+t, 2^(m+2)s+t, 2^(m+1)s).

All entries exceed one, so on any actual physical prefix (nonnegative integer state with D>=1) its scalar charge is at least two. The remaining integer vector V has D>=25, and all lawful suffixes preserve positivity and do not decrease D. Thus every actual occurrence forces composite Hamilton count under **every** prefix/suffix. Unlike THM-5120, we do not assert V itself is realized by a smaller standalone tournament; the compositeness proof requires only integer transfer and cone monotonicity. This flags a genuinely new necessary language constraint on prime-count physical words, not a proof of arbitrary prime realizability.

## Complete exact finite replay

```js
const O=[[1n,0n,0n,0n],[0n,0n,0n,0n],[0n,1n,1n,0n],[1n,0n,2n,2n]];
const Z=[[2n,0n,2n,1n],[0n,1n,1n,0n],[0n,0n,0n,0n],[0n,0n,0n,1n]];
const J=[[1n,0n,2n,1n],[1n,0n,1n,0n],[0n,1n,0n,0n],[0n,0n,0n,0n]];
const A={O,Z,J}, P=[[1n,0n],[0n,1n],[0n,0n],[0n,0n]];
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)));
const T=mul(Z,J), I=O.map((r,i)=>r.map((_,j)=>BigInt(i===j)));
const mat=w=>[...w].reduce((m,c)=>mul(A[c],m),I);
let all=[["",P]],tests=0,exceptional=[];
for(let l=0;l<=10;l++){
 let next=[];
 for(let [w,m] of all){
  if(!w.endsWith("O")){
   const B=mul(T,m);tests++;
   if(B[0][0]*B[1][1]===B[0][1]*B[1][0]&&!/^Z*$/.test(w))
    exceptional.push(w);
  }
  for(let c of "OZJ"){
   if((w.at(-1)==="O"&&c==="J")||(w.at(-1)==="J"&&c==="Z"))continue;
   next.push([w+c,mul(A[c],m)]);
  }
 }
 all=next;
}
if(tests!==5842||exceptional.join()!=="OZJJJOZZJJ,JJOOZJJJOZ")throw Error("census");
let controls=0;
for(let m=0;m<32;m++)for(let [w,s,t,V] of [
 ["OZJJJOZZJJ",69n,55n,[18n,7n,0n,0n]],
 ["JJOOZJJJOZ",9n,7n,[138n,55n,0n,0n]]]){
 const B=mat("JZ"+"Z".repeat(m)+w+"JZ"),q=2n**BigInt(m+1);
 const row=[q*s+t,q*s+t,2n*q*s+t,q*s];
 if(B.some((r,i)=>r.some((x,j)=>x!==V[i]*row[j])))throw Error("factor");
 controls++;
}
console.log(tests,exceptional,controls); // 5842, two separators, 64
```

## Connections

S246 explicitly compares Rule30 de Bruijn reset and factorial Gauss–Manin rank-one reset (THM-4204, THM-3182); neither gives this exceptional word geometry. S237 exact joint-bank receiver retains full formal state instead of the current count. S245's primitive Cantor cube loses interval coverage despite gcd2, whereas here an unexpected exact determinant zero creates an integer product obstruction. Hadamard's [S5973 missing parity word barrier](https://github.com/eliottcassidy2000/each-problem/commit/fc6535dd8d1b2a13aa541dee4aad1351a40f003e) is a complementary language constraint on actual dynamical trajectories: ours forbids specific reset words for prime counts in a finite physical graph grammar, not integer Collatz orbits.

Full classification of the two-dimensional zero-determinant separator set remains open. The finite shortest-exception statement and infinite extensions are exact; no general Chan–Pak or Rule30 prize solution follows.
