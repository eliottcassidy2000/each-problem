# S246: Exact finite-state entropy of a prime-word necessary gate
2026-12-24. Exact regular-language enumeration, not a classification of all reset matrices or prime Hamilton counts.
Source [S246](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S246.md), [THM-5120](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5120-lawful-rank-one-reset-transport-and-prime-word-avoidance.md).

The physical grammar O,Z,J has matrix identity OJ=JZ and rank-one reset (OJ or JZ) Z^m O^k J for m≥0,k≥1. With any physical prefix and suffix its Hamilton count factors into two integers >1. By replacing the terminal OJ by JZ at k=1, we get forbidden factors
    (OJ | JZ) Z* (O+ J | JZ).
The following enumerates avoidance of exactly this regular family. There may be other forbidden factors, including those arising after more matrix-identity rewrites.

## Six-state exact gate
Track the most recent letter and whether a suffix currently matches a reset start followed by Z*, or that suffix followed by O+, or that suffix followed by J (waiting for Z). Reject J after an active O+ and Z after the waiting J. The six live states below result by merging identical future rows: neutral/start (A), ordinary O (B), ordinary J (C), active start Z* (R), active O+ (S), waiting J (V). All live states accept. The table, columns O,Z,J, is
```
A B A C
B B A R
C B R C
R S R V
S S A reject
V B reject C
```
To verify completeness, a new active start appears exactly when the latest pair is OJ or JZ; every existing active start persists on Z, enters S on O, and enters V on J. S persists on O, resets to neutral on Z, and rejects J. V rejects Z, starts B on O, and enters ordinary C on J. This accounts for overlapping starts as well (R can be continued on Z when its old last letter is J). No hidden word interpretation is involved.

If a_n counts the words of length n passing this gate, its ordinary generating function is exactly
    (1−2z+3z²−z³)/(1−5z+9z²−10z³+7z⁴−4z⁵+z⁶).
Indeed the accepted paths start at A, end at any live state, and are counted by e_A^T T^n 1, where T is the transition multiplicity matrix. Expanding det(I−zT) gives the denominator. The initial terms 1,3,9,27,77,215,600,1679 yield the numerator upon multiplying by the denominator; Cayley-Hamilton supplies the subsequent zeros. Since the transition graph is strongly connected and has self-loops, Perron-Frobenius gives a_n~C ρ^n for C>0, ρ the largest real root of x⁶−5x⁵+9x⁴−10x³+7x²−4x+1 (approximately 2.80319924; terminal ratios at n=20 already give 2.8031992358). In particular ρ<3: from every live state there is a bounded-length route to a missing transition, so for some L the row sums of T^L are strictly below 3^L. Thus among all length-n physical words the prime-count word fraction is O((ρ/3)^n). This is a word count only, not an upper/lower bound for prime *values* or the total unrestricted tournament spectrum.

## Replay
```js
let tr=[[1,0,2],[1,0,3],[1,3,2],[4,3,5],[4,0,-1],[1,-1,2]];
let v=[1n,0n,0n,0n,0n,0n],a=[];
for(let n=0;n<=20;n++){
 a.push(v.reduce((x,y)=>x+y,0n));let w=v.map(()=>0n);
 for(let i=0;i<6;i++)for(let j of tr[i])if(j>=0)w[j]+=v[i];v=w
}
let p=[1n,-5n,9n,-10n,7n,-4n,1n],num=a.map((_,i)=>p.reduce((s,d,j)=>j<=i?s+d*a[i-j]:s,0n));
if(num.slice(0,4).join()!=="1,-2,3,-1"||num.slice(4).some(x=>x!==0n))throw Error("GF");
```
Initial survivor counts through n=12: 1,3,9,27,77,215,600,1679,4705,13190,36978,103662,290589. The finite rank-one factor census suggested exactly this factor language through length 12, but a finite census cannot rule out longer minimal resets. The argument above does not require such equality.

Archive lenses: [factorial Gauss–Manin rank-one reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3182-factorial-gauss-manin-rank-one-reset-and-two-transverse-smith-bands.md); [Rule30 De Bruijn reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md); [forbidden coefficient gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer [Cauchy's one-back-edge cyclotomic prime fence](https://github.com/eliottcassidy2000/each-problem/commit/add9b8e6496eab7a3bacbc605a2d8778ed7b1006) keeps explicit divisors in a different physical grammar. Here the same principle produces an exact entropy charge without claiming prime infinitude or Chan–Pak.
