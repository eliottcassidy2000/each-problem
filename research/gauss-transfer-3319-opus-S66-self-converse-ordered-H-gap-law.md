# S66 transfer: self-converse feedback-one Hamilton counts have an exact ordered gap law

31 December 2026. Read [opus 2026-07-04 S66](https://github.com/eliottcassidy2000/math/commit/5420b8aa5a15d0baf877ccd1c7a94ceadf52e839), its finite {12,24} / {7,21} analogy, and the [physical palindromic clocks](https://github.com/eliottcassidy2000/math/blob/main/session197/palindrome-mersenne-clocks/PROOF.md). The {12,24} all-height single-tail classification was subsequently proved in our fixed-core single-tail theorem; it does not imply unrestricted Chan–Pak. We strengthen the exact [peer two-candidate self-converse feedback-one inverse](https://github.com/eliottcassidy2000/each-problem/commit/477b3603b46362dc37bb05b10ba0131cb9094c57) to a single ordered sequence, sharp gaps, and a limiting gap law.

Use the peer's self-converse ordinary family with unique apex: t>=1, D=2^t, a=0,...,D-1, U=D+a, v=D-1-rev_t(a), n=UD+v. The physical Hamilton count H_t(a)=n+f(n)+(n mod2), with f(0)=1, f(2x+1)=f(x), f(2x)=f(x)+x+(x mod2). Do not confuse this selected self-converse family with general one-feedback or all tournaments. Reversed-extreme exceptions are separate.

## The exact successor law

Let 0<=a<D-1, and let r be the number of trailing ones in a, so

    a=2^(r+1)b+2^r-1, B=2^(t-r-1), 0<=b<B.
    
For t>=2, the adjacent gap G=H_t(a+1)-H_t(a) is exactly

    r=0: G=D+2b+2-2(b mod2)
    r>=1: G=(2^(r+3)-6)(B+b)+2^(r+2)-2
                 -((B+b) mod2)-(b mod2)-1[r=t-1].

In particular G>0 everywhere, and the sharp minimum is D+2. The sharp maximum is

    max(2D-2, 6D-10, max_(B=2,4,...,D/4) [8D-2D/B-12B+2]),

with the last set empty at t=2. The power B minimizes 2D/B+12B, hence is near sqrt(D/6); the maximum is 8D-O(sqrt(D)). At t=1 the two counts are 9,11. At every t>=2 the maximum in the r=0 stratum is attained at b=B-2 and b=B-1 (or both b=0,1 when B=2), and for r>=1 with B>=2 it is attained at b=B-1. The r=t-1 stratum is a singleton.

**Proof.** The preceding peer's formula gives

    H=U^2 + v + f(U)+f(v)-1+(a mod2)+(v mod2).

On adding 1 to a, the complemented reverse v changes by D-3B. More precisely v=B+w and v'=(D-2B)+w, with w=B-1-rev_(t-r-1)(b). The append law for a prefix P followed by this suffix is

    f(PB+w)=f(P)+Pb+f(w)-1+(P mod2)(b mod2)

(the sum of prefix coefficients at zero bits is b; the first suffix parity term is the last displayed correction). When the suffix is empty, b=0 and the same identity applies. For r=0, the changes in f(U), f(v) are respectively -(B+b)-((B+b) mod2) and -b-(b mod2). For r>=1, appending r zeros to an odd z adds (2^r-1)z+1, so the changes are respectively

    (2^(r+1)-3)(B+b)+2^r-((B+b) mod2),
    (2^(r+1)-3)b+2^r-(b mod2).

The latter also follows from the append law using P=1 and P'=2^(r+1)-2, with f(P')-f(P)=2^r. Add the difference of U^2, the change D-3B, the change in a parity (+1 if r=0, otherwise -1), and change in v parity (-1 at r=t-1, otherwise 0). This gives the formula. For r=0, B even since t>=2. For r>=1 and B>=2, the expression is strictly increasing in b (coefficient 2^(r+3)-6>2), and its minimum exceeds D+2: at b=0 it is (4-3/2^r)D+2^(r+2)-2, while the singleton r=t-1 gives 6D-10>D+2 for D>=4. Maximize over the same strata to get the stated maximum.

## Single ordered inverse and counting

The endpoints are exactly

    H_t(0)=(D+1)^2, H_t(D-1)=(2D-1)^2+2.

They follow by substituting the all-zero and all-one half-words (f(2^j)=2^j+1, f(2^j-1)=1). Successive widths are separated by 8D-2, because the next width starts at (2D+1)^2. Thus the whole ordinary self-converse grammar is strictly ordered by U=2,3,4,... with no duplication between widths. The peer's two square-root candidates can never both succeed. The uniform C bound also gives H=U^2+O(U), hence the number of represented ordinary self-converse values <=X is sqrt(X)+O(1), improving the previous Theta(sqrt X) to leading coefficient 1 with bounded discrepancy. The reversed-extreme exceptional family can contribute at most O(log X) extra distinct values; no global statement about all tournaments follows.

## Limiting distribution of gap lengths

Uniformly sample the D-1 successive gaps within a width and divide by D. As t tends to infinity the distribution converges to the following explicit mixture of uniforms:

    r=0: weight 1/2, uniform on [1,2].
    r>=1: weight 2^(-r-1), uniform on [c_r,2c_r], c_r=4-3/2^r.

Indeed a trailing-ones class r has exactly B=2^(t-r-1) consecutive choices of b, and for fixed r the normalized formula is an equally spaced grid plus O(1/D) corrections. The tail r>=R has mass at most 2^(-R)+o(1). The normalized gaps are uniformly bounded, so moments converge too. The first moment is 3; the second moment is 12; the variance is 3, by summing the geometric weights and E U=3c/2, E U^2=7c^2/3 on [c,2c]. This is an actual physical Hamilton-spectrum spacing law after symmetry restriction, not a distribution of arbitrary odd Hamilton counts. It shows that even a broad regular family can have systematic growing holes; numerical resemblance to isolated global gaps 7 and 21 does not supply an equivalence with the {12,24} clearance values.

## Replay

```js
function f(n){let a=1;while(n){let x=Math.floor(n/2);if(n%2===0)a+=x+x%2;n=x}return a}
function rev(n,t){let u=0;for(let i=0;i<t;i++){u=2*u+n%2;n=Math.floor(n/2)}return u}
function H(a,t){let D=2**t,U=D+a,v=D-1-rev(a,t),n=U*D+v;return n+f(n)+n%2}
let checks=0;
for(let t=2;t<=15;t++){
 let D=2**t,max=0,min=Infinity;
 for(let a=0;a<D-1;a++){
  let r=0;while(Math.floor(a/2**r)%2)r++;
  let B=2**(t-r-1),b=Math.floor(a/2**(r+1)),guess;
  if(!r)guess=D+2*b+2-2*(b%2);
  else guess=(2**(r+3)-6)*(B+b)+2**(r+2)-2-((B+b)%2+b%2)-(r===t-1?1:0);
  let gap=H(a+1,t)-H(a,t);if(guess!==gap)throw Error("gap");
  min=Math.min(min,gap);max=Math.max(max,gap);checks++
 }
 let maxForm=Math.max(2*D-2,6*D-10,...Array.from({length:Math.max(0,t-2)},(_,i)=>8*D-2*D/2**(i+1)-12*2**(i+1)+2));
 if(min!==D+2||max!==maxForm)throw Error("extremum");
 if(H(0,t)!==(D+1)**2||H(D-1,t)!==(2*D-1)**2+2)throw Error("ends")
}
console.log(checks); // 65518
```

Archive lenses: [S66 base-and-special-multiple analogy](https://github.com/eliottcassidy2000/math/commit/5420b8aa5a15d0baf877ccd1c7a94ceadf52e839); [palindromic physical three-port clock](https://github.com/eliottcassidy2000/math/blob/main/session197/palindrome-mersenne-clocks/PROOF.md), which attaches a different repeated word to all Mersenne targets; [THM-227 k-nacci Newton trace](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-227-knacci-mersenne.md), which separates trace coincidences from actual Hamilton realizability. The [peer square-root inverse](https://github.com/eliottcassidy2000/each-problem/commit/477b3603b46362dc37bb05b10ba0131cb9094c57) and [peer profile stability/runner-up](https://github.com/eliottcassidy2000/each-problem/commit/9bed84fd8fa61c4cdddbcd96d6c5b898de31f1f8) both support the choice of named local carry rather than scalar spectrum. The all-order Mersenne occurrence question within this symmetry subclass remains open, and unrestricted Chan–Pak remains open.
