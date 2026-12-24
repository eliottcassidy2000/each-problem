# Full odd-cycle independence polynomial: an infinite strong log-concavity counterfamily

Transfer 319, [March 5 KPS S14](https://github.com/eliottcassidy2000/math/commit/0654d455472e02108d9a8082a7de8c24867ec264), THM-020 (real-rootedness only through order eight). Later [THM-025](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-025-real-roots-disproved.md) refutes real-rootedness at nine, but its displayed coefficients (1,94,10,1) satisfy ordinary log-concavity: Newton's stronger normalized inequality fails, not necessarily the unnormalized one. We prove actual ordinary log-concavity fails at every order 3k, k≥4, even for strong tournaments.

Construct T_k from the ordinal sum of k directed triangles C3, reversing just one arc from a designated vertex b in the last triangle to a designated vertex a in the first. This creates a return from last to first; T_k is strong. Let I_k(x) count all packs of disjoint directed odd cycles by number of cycles, without slot or covered-size weighting. Then
    I_k(x)=(1+x)^k + (x/2)[9(x+10)^(k−2)−(x−2)^(k−2)].
Proof. Cycles confined to a single shore are the k original triangles. Every cross-shore cycle uses the single reversed arc, so at most one in a pack. Cut that cycle at the return: it is a path a→...→b moving monotonically through the shores, using a directed path within each visited shore. In the first and last shore there is exactly one path of each length 1,2,3 with the required designated start/end. Every internal shore can be skipped (then its triangle may or may not be independently packed, factor 1+x), or traversed by 3 paths of each length 1,2,3. Mark the crossed cycle's vertices by y. At y=1 the two terminal factors give 9, interior factors x+10; at y=−1 the terminal factors give 1, interior x−2. Odd parity extraction and the extra x for the return cycle give the formula. The unavailable direct a→b arc has only length-two support and is automatically excluded by odd parity. QED.

For k=3, I_3=1+49x+7x²+x³, with ordinary top log-concavity equality. For k=4,
    I_4=1+452x+98x²+8x³+x⁴,
and 8²<98·1. Thus n=12 is an explicit ordinary log-concavity failure. For k=4,...,71 the top inequality fails directly: (k+4)² < binom(k,2)+46(k−2).

## All k≥4
Let b_r=[x^(k−r)]I_k. For 1≤r≤k−1,
    b_r=binom(k,r)(1+X_r),
    X_r= r(k−r)/(2k(k−1)) [9·10^(r−1)−(−2)^(r−1)].
For k≥2000 take the first r≥1 with X_r≥1. Since X_1=4/k, X_2<92/k, X_3<1344/k, we have r≥4; X_floor(k/2)>1, so r≤floor(k/2) and k−r≥1000. The ratio X_r/X_(r−1)≤(4/3)·10.1<13.5; the ratio X_(r+1)/X_r≥9.9·(999/1000)>9.8. (The exponential-bracket ratios are within the listed bounds by factoring 9·10^(r−1) and bounding the correction by (1/9)5^(−(r−1)).)
Put x=X_r, so 1≤x<13.5, X_(r−1)≥x/13.5 and X_(r+1)≥9.8x. Then
    b_r²/(b_(r−1)b_(r+1))
      ≤ (5/4)(1001/1000) (1+x)²/[(1+x/13.5)(1+9.8x)]
      ≤ (5/4)(1001/1000) (14.5)²/[2(1+9.8·13.5)] < 1.
The last rational function is increasing on x≥1 (differentiate, giving a linear numerator of positive value at 1 and positive slope). Thus a literal inequality fails near r≈log₁₀ k. For the finite range 4≤k<2000, exact integer coefficient recurrence supplies a violating r in every case. Reproducible JS (b₀=1):
```js
for(let k=4;k<2000;k++){
 let p=1n,q=0n,C=1n,D=1n,u=1n,v=1n,hit=false;
 for(let r=1;r<=k;r++){
  C=C*BigInt(k-r+1)/BigInt(r);
  let b=C+(r===k?0n:D*(9n*u-v)/2n);
  if(r>=2 && p*p<q*b){hit=true;break;}
  q=p;p=b;
  if(r<k-1)D=D*BigInt(k-r-1)/BigInt(r);
  u*=10n;v*=-2n;
 }
 if(!hit)throw Error(k);
}
```
All 1,996 values pass this failure test. This proves all k≥4. Padding the k=4 witness by ordinal singleton components preserves I, so the unqualified all-order log-concavity conjecture fails at every n≥12 (these padded boards need not be strong). The statement does not claim minimal failure order or exclude an eventual theorem for random tournaments.

Archive lenses: [single-return two-shore permanent cancellation](https://github.com/eliottcassidy2000/each-problem/commit/2054348cd9465275661c7f33bb2cf2ff214d9eeb), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), and [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The mixture of two very different coefficient scales, not just root-density intuition, creates the failure. H(T)=I(T,2) remains exact.
