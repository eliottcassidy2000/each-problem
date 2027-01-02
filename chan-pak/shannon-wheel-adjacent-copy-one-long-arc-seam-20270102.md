# The adjacent-copy one-long-arc wheel seam

Follow-up to the [marked two-clock wheel](https://github.com/eliottcassidy2000/each-problem/commit/7ab95421994d1875c5f2f34868b49a8a987fd509) and the [peer's one-long-arc first band](https://app.slack.com/archives/C0CR5PHT4LR/p1798872736920849?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

Let n>=6, 3<=d<=n−3. Include every +1,+2 directed arc on Z/n, and one named long arc u→u+d. Among Hamilton paths using that arc exactly once and exactly t=n+1−d steps of length 2, the count is d−2 when t is even, and zero when t is odd.

Proof: rotate the start to 0 and lift to the integer interval [0,2n−1]: this endpoint follows from n−1 steps and extra displacement t+d−1=n. Each residue has two copies, exactly one chosen. Mark the lower copy by 1 and the upper by 0. The word begins with 1 and ends with 0. If its initial 1-run is a and terminal 0-run is b, then the step across the seam is a+b+1: the last lower copy is at n−b−1, the first upper copy at n+a. Since a,b>=1, that step must be the named long one, so a+b=d−1. Within either sheet the only permitted jumps are 1 and 2, so every internal run must be singleton. The t=n−(d−1) intervening singleton runs must alternate 0,1 and hence number an even integer. Conversely each positive split a+b=d−1 produces the physical path and unique rotation (send n−b−1 to u). Thus exactly d−2 choices. Availability with a +2 mask is obtained by inspecting each candidate's literal double-step tails.

This is the adjacent-copy exception to the earlier t+1 rule (which had a nonempty compulsory singleton strip and odd t). It does not count the third-copy band.

Literal DFS replay:

```js
let checks=0;
for(let n=6;n<=14;n++)for(let d=3;d<=n-3;d++){
 let t=n+1-d,count=0;
 function dfs(v,S,j,used){
  if(S===(1<<n)-1){if(j===t&&used)count++;return;}
  if(j>t)return;
  for(let k of [1,2,...(!used&&v===0?[d]:[])]){
   let w=(v+k)%n;
   if(!(S>>w&1))dfs(w,S|(1<<w),j+(k===2),used||k===d);
  }
 }
 for(let s=0;s<n;s++)dfs(s,1<<s,0,false);
 if(count!==(t%2?0:d-2))throw Error("seam");
 checks++;
}
console.log(checks); // 45
```

Pinned archive lenses for the shared structural seam: [wordwise calibration](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/berggren-transplantable-word-language-density-and-harmonic-subseries-codex-20260816.md), [mixed Catalan thickening](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/jc2-catalan-mixed-thickening-recurrence-kps-S187.md), [good-cut interval gas](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/good-cut-interval-gas.md).
