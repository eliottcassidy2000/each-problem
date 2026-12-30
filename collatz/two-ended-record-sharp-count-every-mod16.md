# Sharp two-ended record entropy on every dyadic cylinder of depth four

Strengthen the [sharp two-ended shell count](https://github.com/eliottcassidy2000/each-problem/commit/2784b08902c593b1d8b3b80f1b41b1d84148ba9e). For every fixed r mod16, its collection of distinct two-ended integer records y in (3^(n−1),3^n] satisfying y≡r mod16 still has
```
log count = sigma n log 3 − (C+o(1)) n^(1/3),
sigma=H_2(1/log_2 3),  C=(3/2)(pi² v lambda²)^(1/3),
v=(log_2 3)(log_2 3−1), lambda=log((log_2 3)/(log_2 3−1)).
```
The error is uniform in the sixteen classes. Thus these local two-ended record witnesses allow every four-step forward parity tape: for example one may force an immediate drop or four consecutive upward odd steps, at the same leading and cube-root price. This is not a statement for a forward window of logarithmic growing length or for global A-intersection coverage.

**Finite high-digit selector.** Let M=3^8. Take all lists of eight positive exponents with strict positive accumulated log growth: at the jth odd index the total exponent K_j satisfies 2^K_j<3^j. (This is exactly D_j=j log_2 3−K_j>0, not a 7/4 debt test.) For each list, the endpoint of its eight odd moves has a forced residue a modulo M. There are 173 words giving 137 different residues. For every circular translation s of these residues modulo M, the representatives Q in [M/3,M) cover all sixteen classes modulo 16. The certificate is the following finite loop; every integer operation is exactly representable in JS Number for this input.
```js

function inv(x,m){let a=x,b=m,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a%b];[u,v]=[v,u-q*v];}if(a!==1)throw Error("not a unit");return ((u%m)+m)%m;}
const M=3**8;
let words=[[0,0]];
for(let j=1;j<=8;j++) {
 const next=[];
 for(const [K,B] of words) for(let L=K+1;2**L<3**j;L++)next.push([L,3*B+2**K]);
 words=next;
}
const A=[...new Set(words.map(([K,B])=> (B%M)*inv((2**K)%M,M)%M))];
if(words.length!==173||A.length!==137)throw Error("word bank");
for(let s=0;s<M;s++){
 let mask=0;
 for(const a of A){const Q=(a+s)%M;if(Q>=M/3)mask |= 1<<(Q%16);}
 if(mask!==65535)throw Error("missing shifted phase");
}
```

**Physical lift with both tests.** Use the lower-bound construction of the cited sharp theorem, but replace its two initial gap pairs by this bank of eight-gap prefixes. They all have every D_j>0 and bounded initial D_8, independent of n. Keep the same long middle strip and ending upward buffer; the bounded variation in D_8 cannot change validity of those guards. Change the one adjustment gap to one of 1,...,2·3^7 to force the total suffix exponent K after the eight-prefix to be a multiple of 2·3^7. This is bounded in n and hence eventually negligible compared to the buffer of order n^(1/3); it costs only a fixed factor in the tilted count. In particular the endpoint gain and both comparisons with all earlier sites retain the same bounds with o(n^(1/3)) changes. The resulting final output residue is congruent, modulo 3^n, to
```
2^(-K)B_suffix + 3^(n−8) a  (mod 3^n)
```
because the multiplicative order of 2 modulo 3^8 is 2·3^7. Thus the least representatives have the form l+3^(n−8)Q with common l in [0,3^(n−8)) and Q running through a translate of the finite bank. The common l is positive (the last gap is 1, so the endpoint residue mod 3 is 2). The certificate forces Q≥M/3, which puts the representative in the correct shell, and also permits any prescribed y mod16, since 3^(n−8) is a unit mod16. The affine congruence gives integral inverse iterates, and the real guards in the cited construction give a positive strict minimum-to-maximum witness. Selecting one prefix per suffix costs no more than the same polynomial multiplicity bound: at a fixed clock and y a start lies in an interval of length n/3, and determines the full word; there are O(n) clocks. Hence restricting to one of the sixteen classes has no cost on the cube-root log scale. The upper bound is inherited from the whole shell.

Archive lenses: the [reverse trie](https://github.com/eliottcassidy2000/math/commit/024af597ebd614ef46b197fb5c5a74780e0943f1) keeps actual integral lifting; [Fano erasure charts](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md) suggest compensating a hidden offset by a finite marked bank; [clock versus Smith cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) distinguishes a usable shift from only knowing a modulus. One still needs a real selector for the full forward survival window, or a branch of descent on the physical owners.