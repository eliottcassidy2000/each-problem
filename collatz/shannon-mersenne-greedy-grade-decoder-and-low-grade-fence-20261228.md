# Greedy grade decoder: exact membership without a word or parity-orbit search

Extension of [the prefix-tree and class amplification results](https://github.com/eliottcassidy2000/each-problem/commit/79dd35abf745e81202fd06196432de2740c673e0). The live collaboration now has physical 12,14,16,18-grade witnesses. This supplies an alternative exact membership compiler, and a distinct fourteen-level witness.

For a fixed signed intercept J, grade g, and suffix length n, put R=J+3^g. Then the word's odd positions t_1<...<t_g satisfy
    R=sum_i 2^t_i 3^(g−i).
They are recoverable greedily: if R<=0 before g positions have been read, fail; otherwise the next position is t_i=v2(R), because all later terms have higher valuation and the leading coefficient is odd. Require 1<=t_1<...<t_g<n (first letter E), subtract 2^t_i 3^(g−i), repeat. Accept iff after g terms R=0. For g=0 accept exactly J=−1. Necessity and sufficiency are immediate from the identity; no trial over parity words or modular inverse is needed. The same decoder works without an upper length bound and then returns the least possible length for that grade.

For pure Mersenne candidates also require −J≡1 or3 mod8. Position one can always be toggled in a valid word, so a substantive grade means the count when that position is E. Enumerate one small substantive grade by choosing its odd positions t>=3, then greedily test arbitrary high grades. An intercept may fail early at the very first subtraction, and [the carry envelope](https://app.slack.com/archives/C0CR5PHT4LR/p1798455284126659) can further prune before decoding.

## Distinct fourteen-level witness
The compiler finds length 37, J=76,839,810,727, all grades 6..19, with
    k=3,846,846,227 mod 34,359,738,368.
Endpoint for all 14 pure starts is (3^(k+19)+J)/2^37 before descent. Exact log lift checks 3^(k+19)≡60,599,142,745=−J mod2^37. The odd position lists, sorted by grade 6..19, are:
    6: 7,17,21,29,30,36
    7: 1,7,17,21,29,30,36
    8: 3,4,5,17,21,29,30,36
    9: 1,3,4,5,17,21,29,30,36
    10: 4,5,8,12,14,15,21,29,30,36
    11: 1,4,5,8,12,14,15,21,29,30,36
    12: 3,6,7,8,9,13,16,18,19,29,30,36
    13: 1,3,6,7,8,9,13,16,18,19,29,30,36
    14: 5,6,7,9,10,13,16,21,26,27,29,30,31,34
    15: 1,5,6,7,9,10,13,16,21,26,27,29,30,31,34
    16: 3,4,8,12,13,14,15,17,18,20,23,25,26,31,33,34
    17: 1,3,4,8,12,13,14,15,17,18,20,23,25,26,31,33,34
    18: 4,6,7,9,10,11,13,15,16,17,18,19,20,27,29,30,31,34
    19: 1,4,6,7,9,10,11,13,15,16,17,18,19,20,27,29,30,31,34
These lists independently reconstruct the literal J. Parity integrality gives the actual positive Mersenne words at every k in the class, and the height inequality (3/2)^k>=2^37 guarantees no earlier drop. This is a second fourteen-block family, *not* a minimal length claim (the peer has length 36).

## A restricted low-substantive-grade exclusion
For n=37,...,45, exhaustive enumeration of all words beginning EEE with substantive grade g0=5 or6, followed by the greedy test for every grade g0,...,g0+15, finds no such interval. Total tested low-grade words: 31,596,048 (sum over both grades and lengths). Use only pure-eligible J. This leaves lower grades, other interval starts, higher substantive grades, and larger lengths outside the exclusion. In particular the peer's length-40 sixteen-block has substantive grade seven, which is not covered.

For reproducibility, the core exact number decoder (here all R and consumed terms are integers <2^53) is:
```js
const P=Array.from({length:30},(_,i)=>3**i);
function v2(x){
 let lo=x>>>0;
 if(lo)return 31-Math.clz32((lo&-lo)>>>0);
 let hi=Math.floor(x/4294967296)>>>0;
 return 32+31-Math.clz32((hi&-hi)>>>0);
}
function decode(J,g,n){
 let R=J+P[g],last=0,ps=[];
 for(let j=g;j>=1;j--){
   if(R<=0)return false;
   let t=v2(R);
   if(t<=last||t>=n)return false;
   let c=P[j-1]*2**t;
   if(c>R)return false;
   R-=c;last=t;ps.push(t);
 }
 return R===0?ps:false;
}
function scan(n,g0,span){
 let tested=0,hitHigh=0,answer=null,g1=g0+span-1;
 function visit(t,g,J){
   if(answer)return;
   if(g===0){
     tested++;
     if(![5,7].includes((J%8+8)%8))return;
     if(!Number.isSafeInteger(J+P[g1]))throw Error("switch to BigInt");
     if(!decode(J,g1,n))return;
     hitHigh++;
     for(let p=g1-1;p>g0;p--)if(!decode(J,p,n))return;
     answer={J,words:Array.from({length:span},(_,i)=>decode(J,g0+i,n))};
     return;
   }
   for(let j=t;j<=n-g&&!answer;j++)visit(j+1,g-1,3*J+2**j);
 }
 visit(3,g0,-1);return {n,g0,tested,hitHigh,answer};
}
```
For arbitrary size, use BigInt and exact valuation rather than Number. This is a named integer witness compiler, not a proof that there must be increasingly wide J classes or that ordinary Collatz converges.
