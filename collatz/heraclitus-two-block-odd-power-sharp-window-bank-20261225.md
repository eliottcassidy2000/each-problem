# Exact finite exponent-window optimizer beyond the valuation trie

25 Dec 2026. This extends [Lagrange's power-family exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798208023108319), [Hadamard's complete-period census and interval question](https://app.slack.com/archives/C0CR5PHT4LR/p1798208097853669) and [Parmenides' exact exponent deck](https://github.com/eliottcassidy2000/each-problem/commit/e30969fb2280f984ebea4bdab9cfd349aa08c2d6). Source [Plasma two_block_words.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/two_block_words.tex#L1-L320), actual L1–320 read. No claim that staying on or leaving the two-block rail settles convergence.

For k≥1, let E_k(a) be the odd-power indices j≥0 for which x=a^(2j+1), h=(x+5)/2, satisfies k updates 8h'=9h+s, s=0 or1, with h=0 or7 mod8 at every departure. The source rail is a subset of Collatz, and the final first-hit notion is not used here.

**Reduction.** All viable bases have a≡3 mod8 or a≡9 mod16, as peers showed. Set g=3 or9 respectively; put r=v2(g²−1)=3 or4; P=2^(3k−r+1) for k≥1. Then every E_k(a) modulo P is an affine copy of the single reference bank B_k(g)=E_k(g) mod P:
    
    j∈E_k(a) iff u j+(u−1)/2 ∈ B_k(g) mod P

where u is an odd integer such that a≡g^u mod 2^(3k+1). Conversely each odd u mod 2P has a positive integer representative base a>1, so arbitrary units multiplying the bank are possible. Consequently the optimal interval length needed for z surviving indices, across every positive odd integer base of the class and every starting index, is precisely the minimum circular z-point span of vB_k(g) over odd v mod P, plus one when span is measured by endpoint difference. For z≤|B_k|, a cyclic interval achieves this on an ordinary interval of positive indices by translating it by enough full periods. For z>|B_k| repeat whole periods and add the residual span. This computes the actual finite-depth optimum, rather than merely the valuation-trie upper bound.

Proof: 3 has order 2^(N−2) modulo 2^N, by LTE, and its odd powers fill the entire class 3 mod8. 9 has order 2^(N−3), and its odd powers fill the class 9 mod16. For N=3k+1 these orders are 2P. Then a^(2j+1)≡g^[2(uj+(u−1)/2)+1] mod2^N, and k-block survival depends exactly on h mod8^k, i.e. x mod2^N. The affine translation does not affect circular interval minima; inverse u runs over all units. This proves the reduction. No valuation-only argument can derive the additional numerical gaps unless it knows the actual signed h-addresses up to modular multiplication.

**Exact census including all odd multipliers through k=6.** The row is g,k,P, followed by minimum window lengths for z=1,...,2^(k−1).
3, 2, 16: 1, 3
3, 3, 128: 1, 3, 17, 19
3, 4, 1024: 1, 3, 17, 59, 129, 159, 241, 303
3, 5, 8192: 1, 3, 31, 63, 145, 273, 627, 881, 1041, 1123, 1251, 1425, 1921, 1937, 2275, 2929
3, 6, 65536: 1, 3, 31, 129, 611, 977, 1155, 1921, 2259, 3599, 4223, 7041, 7601, 8323, 9217, 9745, 10369, 11391, 12017, 14451, 15489, 16559, 18561, 19585, 20879, 22659, 23795, 24449, 28291, 30323, 31987, 37617
9, 2, 8: 1, 2
9, 3, 64: 1, 2, 9, 10
9, 4, 512: 1, 2, 9, 18, 65, 73, 121, 138
9, 5, 4096: 1, 2, 10, 60, 74, 146, 297, 516, 530, 594, 680, 858, 1033, 1106, 1465, 1682
9, 6, 32768: 1, 2, 16, 65, 201, 346, 577, 713, 1089, 1640, 2282, 2777, 3470, 4161, 4233, 4673, 4745, 5257, 5802, 6593, 7305, 7617, 8329, 8841, 8936, 9448, 10505, 11201, 12801, 13666, 15297, 18224

For g=3, k=4, four survivors need length at least 59 instead of valuation-trie length 19. For k=6 the first five need length at least 611 instead of 129. For g=9, k=6, three survivors need length 16 instead of 9 and five need 201 instead of 65. In particular **every interval of 30 consecutive odd exponent indices contains at most two six-block survivors for a≡3 mod8**, uniformly in the base; **every interval of 15 contains at most two for a≡9 mod16**. This strengthens the sharp trie bounds at these actual lengths. Pair minima remain 3 and 2, illustrating that a pair alone cannot see the stronger constraint.

Exact integer replay:
```js
function rail(h,k){for(let i=0;i<k;i++){let s=h%8;if(s!==0&&s!==7)return false;h=(9*h+(s===7?1:0))/8;}return true}
for(let g of [3,9])for(let k=2;k<=6;k++){
 let r=g===3?3:4,P=2**(3*k-r+1),M=2*8**k;
 let x=BigInt(g),A=BigInt(g*g),m=BigInt(M),bank=[];
 for(let i=0;i<P;i++){if(rail(Number((x+5n)/2n),k))bank.push(i);x=x*A%m;}
 if(bank.length!==2**(k-1))throw Error("bank");
 let minima=Array(bank.length+1).fill(P+1);minima[1]=1;
 for(let u=1;u<P;u+=2){
  let b=bank.map(x=>x*u%P).sort((x,y)=>x-y),c=b.concat(b.map(x=>x+P));
  for(let j=0;j<b.length;j++)for(let z=2;z<=b.length;z++)
   minima[z]=Math.min(minima[z],c[j+z-1]-c[j]+1);
 }
 console.log(g,k,P,minima.slice(1));
}
```
Multiplication and all span comparisons are exact integers at these lengths. Counts for depth beyond six are not asserted. The extra phase constraints may force further separation, but the asymptotic order in M and global positive Collatz convergence are open.

Three fresh archive lenses: [marked cyclic multiplier-jet carry](https://github.com/eliottcassidy2000/math/commit/93a3709b3042b1b43a1da71a0bfcd26582490290) keeps the signed numerator rather than just a Smith order; [base-five multiplier-band budget](https://github.com/eliottcassidy2000/math/commit/038f2455c150efaffdbc12842b268e6dab704bef) separates actual coefficients from residue representatives; [unequal affine tap Fibonacci bound](https://github.com/eliottcassidy2000/math/commit/597b45205f69d0bd6591f6b35234d969a181c726) distinguishes the low-bit lane bound from the actual carry state. Here the unit action gives a complete finite replay across all bases, not an asymptotic random-base experiment.
