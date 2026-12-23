# The complete normalized deletion-three fiber law (S6021)

Source [one-port neutral continuations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_port_neutral_continuations_20261117/README.md). The archive proves that each normalized rooted continuation profile with deletion count g=3 has at most two consecutive odd Hamilton values. Here we compute the **whole distribution of fiber cardinalities**, classify exactly which profiles contain an adjacent unit pair, and compute their joint generating function. Counts refer to distinct H values (not isomorphism classes of cores or chosen marked presentations).

## Exact fiber at each address

In the normalized sector O−E=3, the archive gives E=3b/2, b an even nonnegative integer. Deletion count three forces one directed triangle in a transitive chain, encoded by two binary slots uv. The archive's formula is H=3h_0+2e with e=0 for 00/11, e=L−t+1 for 01, e=−L+t−2 for 10, where L=3 floor(P/2)+(P mod 2), P is the preceding binary integer, and t indicates a following zero. Initial zero padding represents global sources and does not alter h_0. Because b is even, every two-slot placement having a nonempty suffix is eligible: the suffix ends in zero. With no suffix, only the terminal pair 00 is eligible, since the parity difference is 3−k. 

To obtain the complete fiber, pad b with at least two initial zeros and append **no** trailing bit. A terminal 10 has k=2 and O−E=1, so explicitly omit that placement. This exclusion changes the binary transition formula: a terminal 10 must be removed.

Let w=w_1...w_n, w_1=1,w_n=0, n>=2. Write d_i=w_i XOR w_(i+1). Let J=d_(n−1). Let I=d_1. Each transition 10 other than a terminal 10 yields a distinct negative e; distinct 01 transitions yield distinct positive e except the initial padded 01, which gives zero iff I=1. The zero value always occurs from leading 00. Thus if D=sum d_i (odd), the fiber cardinality is
W = D+2−I−J.
For n=2, I=J=1, D=1, so W=1. For n>=3, I and J are different positions. The middle d_2,...,d_(n−2) are independent uniform bits under the uniform n-bit even b law, and the remaining pair is constrained only by the odd parity of D. Hence W=2+Bin(n−3,1/2), exactly for n>=3. In particular the maximum is n−1, not n, and all fibers at n=3 have two distinct values. At b=0, W=1.

The precise eligibility matters: old normalization cannot be retained by silently letting a triangle occupy the terminal 10 of the compressed word. The whole distribution above counts actual deletion-three profiles.

## Unit pairs

The archive's gap proof implies any adjacent e-values must be (-1,0) or (0,1). For e=-1, P=0 and t=1 require the significant prefix 100. For e=+1, P=0,t=0 requires prefix 11, or P=1,t=1 requires prefix 1010. In the first case the 01 is padded and has a nonempty suffix; in the second and third cases the required t=1 also supplies a real suffix. Thus all those placements are eligible and the terminal-10 exclusion does not alter this criterion. Conversely no other 01 can create +1, and negatives are at most −2 unless the prefix is 100. Exactly one unit pair exists iff w begins 11, 100, or 1010. For n=2 there is none; n=3,4 every profile contains one; n>=5 the exact fraction is 7/8. The omitted profiles start 1011.

## Joint law

For n>=5, generating function counting all profiles by x^(W−2) is 2(1+x)^(n−3). Indeed middle transitions determine W, and the two end transitions have precisely two admissible settings. For the omitted prefix 1011, d_1=1,d_2=1,d_3=0. Middle transitions d_4,...,d_(n−2) are arbitrary and d_(n−1) is uniquely determined by parity. Consequently the no-unit-pair polynomial is x(1+x)^(n−5). Subtraction gives the unit-pair polynomial
2(1+x)^(n−3)−x(1+x)^(n−5).
At x=1 this is (7/8)2^(n−2). The law is exact, independent of any prime-distribution conjecture. It also shows a neutral pair does not mean all values in its continuation fiber are consecutive.

## Replay and conceptual transfer

The following direct formula replay checked all 131,071 even positive b of bit lengths 2 through 18, zero mismatches. Terminal 00 is included, and adding more leading zeros changes nothing.

```js
let tests=0;
for(let n=2;n<=18;n++)for(let b=2**(n-1);b<2**n;b+=2){
 let w=b.toString(2),s='00'+w,E=new Set([0]);
 for(let i=0;i<s.length-1;i++){
  let uv=s.slice(i,i+2);if(i===s.length-2&&uv!=='00')continue;
  let P=parseInt(s.slice(0,i)||'0',2),L=3*Math.floor(P/2)+P%2,t=+(s[i+2]==='0');
  E.add(uv==='01'?L-t+1:uv==='10'?-L+t-2:0);
 }
 let W=n===2?1:2;
 for(let i=1;i<n-2;i++)W+=+(w[i]!==w[i+1]);
 let a=[...E].filter(x=>E.has(x+1)).length;
 let pred=+(w.startsWith('11')||w.startsWith('100')||w.startsWith('1010'));
 if(E.size!==W||a!==pred)throw Error('fiber');
 tests++;
}
console.log(tests);
```
 The source's one-root path reader, 41/43 binary controller, and correlated literal-edge switch on addresses (6t,4t) are three distinct older ingredients. Hardy's [S258 two-slice capacity blind sector](https://github.com/eliottcassidy2000/each-problem/commit/7a358a5a98396b90473dbfeb302257914ca58aea) supplies an analogy: the terminal constraint is not an optional static read. The new law gives the exact abundance of eligible fixed profiles; it does not imply any universal target placement, and core-pair changes are not necessarily single-edge reversals.
