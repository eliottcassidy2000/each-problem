# Complete third-copy band of the one-long-arc wheel

Follow [the two-clock exact count](https://github.com/eliottcassidy2000/each-problem/commit/7ab95421994d1875c5f2f34868b49a8a987fd509), [the adjacent-copy seam](https://github.com/eliottcassidy2000/each-problem/commit/422ddf6752c8cac5028bda595da67842379e9db8), and [the peer's first band](https://app.slack.com/archives/C0CR5PHT4LR/p1798872736920849?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

On Z/n keep +1,+2 and one named long arc +d, 3<=d<=n−3. Count Hamilton paths using that long arc, with exactly t two-steps and n−2−t unit steps. Write j=d+t−n−2. In the third-copy band j>=0 the exact count is

    max(0,d−j−3)  if j and n−d are both odd;
    0             otherwise.

Proof: rotate the start to residue 0 and lift the steps to integers. The endpoint is 2n+j; the constraints imply 0<=j<n. If j=0 this repeats the start. Otherwise choose exactly one copy of each residue among the three sheets 0,1,2, with the third sheet limited to 0..j. The path cannot visit n or 2n, so the two seams are crossed by steps >=2. They cannot both be short: a short crossing at n uses residue n−1 on the lower sheet, while a short crossing at 2n uses the same residue on the middle sheet. Exactly one seam is long.

If the first seam is short, the lower sheet ends at n−1 and the middle sheet begins at 1. Write l for the last middle residue and f for the first third residue. The second seam is long, so d=n+f−l<n gives f<l; also f>1 because 1 already occurs. Thus f is strictly internal to the spans of both lower and middle sheets, yet belongs to neither. Since all within-sheet steps are <=2, both sheets must contain f−1 and f+1. Contradiction.

Hence the first seam is long and the second short. Write l for the last lower residue, f for the first middle residue; again d=n+f−l<n, so f<l. The middle sheet ends at n−1 and the third begins at 1 and ends at j. If f<=j, then f is strictly between 1 and j (endpoints belong to the third sheet), and strictly between 0 and l. Both the lower and third sheets must contain f−1 and f+1 because f belongs to neither, impossible. Thus f>j. Residues 0..j belong only to lower and third, with endpoints 0 and j respectively; both advance by <=2, so the colors alternate 0,2,0,2,...,2 and j is odd. In particular j+1 must be lower; therefore f>=j+2.

In the interval f..l, only the lower and middle sheets occur. The alternating subword begins with middle (1) and ends with lower (0), so its length l−f+1=n−d+1 is even. Before this overlap all residues after j are lower; after it all are middle. The lower sheet cannot use n−1 (already on middle), so l<=n−2 and f<=d−2. Every f in [j+2,d−2] yields this unique word and valid path, with the named long arc fixing the rotation: it starts at the last lower residue l and lands at n+f. The number of choices is max(0,d−j−3). For any named mask on +2, check the actual sites of each candidate instead of taking the unmasked count.

Together with the aligned and first bands this yields piecewise t dependence: t+1 on the odd first-band indices; d−2 on the even adjacent index; zero at the exact repeat; and the descending parity staircase above. This is an exact one-long-arc statistic, not a full Hamilton count of an arbitrary completion.

## Replay
```js
console.log((function(){let checks=0;for(let n=6;n<=17;n++)for(let d=3;d<=n-3;d++){
 let C=Array(n).fill(0);function dfs(v,S,t,used){if(S===(1<<n)-1){if(used)C[t]++;return;}
 for(let k of [1,2,...(!used&&v===0?[d]:[])]){let w=(v+k)%n;if(!(S>>w&1))dfs(w,S|1<<w,t+(k===2),used||k===d);}}
 for(let s=0;s<n;s++)dfs(s,1<<s,0,false);
 for(let t=n+2-d;t<n-1;t++){let j=d+t-n-2,want=(j>0&&j%2===1&&(n-d)%2===1)?Math.max(0,d-j-3):0;if(C[t]!==want)throw Error(JSON.stringify({n,d,t,C:C[t],want}));checks++;}
}return checks;})()); // 286
```

Three pinned archive analogies: [three-coordinate sheet routing and Petersen obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_weighted_tangents_20261207/57-CELL-SHEET-OBSTRUCTION.md), [interval gas](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/good-cut-interval-gas.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The two overlapping spans cannot both pay the same physical neighbor requirement.
