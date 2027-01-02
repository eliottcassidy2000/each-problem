# Exact minimum one-long-arc correction across wheel completions

Combine [first band](https://app.slack.com/archives/C0CR5PHT4LR/p1798872736920849?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), [adjacent band](https://github.com/eliottcassidy2000/each-problem/commit/422ddf6752c8cac5028bda595da67842379e9db8), and [third band](https://github.com/eliottcassidy2000/each-problem/commit/c1ef537fcd6bd720f77326e294bf24f7a858a367), for the complete +1,+2 wheel on n>=6 sites.

For a specified long arc of step d, 3<=d<=n−3, put r=ceil((n−d)/2). The exact number of Hamilton paths using this one long arc and no other long arc is

    F(n,d)=r(r+1)+1_{n−d odd} floor((d−1)^2/4).

Indeed first band t<=n−d contributes r(r+1) from odd t. Adjacent correction is d−2 when n−d odd; third-copy correction is the sum of d−j−3 over positive odd j where this is positive, i.e. floor((d−3)^2/4), also when n−d odd. Their sum is floor((d−1)^2/4). The exact-repeat seam contributes zero.

In ANY tournament completion, the number of paths using exactly one long arc is thus at least

    B_n = n Σ_{3<=δ<n/2} min(F(n,δ),F(n,n−δ))
          + 1_{n even,n>=6} (n/2) F(n,n/2).

This is the SHARP minimum for the one-long-arc stratum: each missing undirected pair can be independently oriented in its cheaper direction; moreover the counted paths of different long arcs are disjoint. Paths with >=2 long arcs are not controlled by this statement.

Uniform parity asymptotics:
- odd n: B_n=n^4/24+O(n^3);
- even n: B_n=3n^4/64+O(n^3).

For odd n, if δ is even, the cheaper cost is δ²/4+O(n) (the other cost contains the nonnegative extra term and is asymptotically larger). If δ odd, the direction with d=δ has cost (n−δ)²/4+O(n), and its converse additionally has δ²/4 up to O(n), so the minimum is (n−δ)²/4+O(n). For even n, even δ again has min δ²/4+O(n); odd δ has min [δ²+(n−δ)²]/4+O(n), since both directions have the extra term. Sum the degree-two polynomials over every other integer 3..n/2, with n copies per distance and only n/2 at the antipode. For odd n the leading integral is n/8 times integral_0^(n/2)[x²+(n−x)²]dx=n^4/24. For even n it is n/8 times integral_0^(n/2)[2x²+(n−x)²]dx=3n^4/64. The discretization and uniform O(n) per arc give O(n^3).

This sharpens the first-band-only quartic lower bound, with different leading constants by parity. The sparse no-long baseline contributes n ceil(n/2) additional paths. Full H may be much greater, so this is not an unrestricted count-realizing constructor.

Replay: literal DFS on all n=6..17 and long directions, counting all paths with the marked long arc, gives 78 exact agreement cases.

```js
let checks=0;
for(let n=6;n<=17;n++)for(let d=3;d<=n-3;d++){
 let C=0;
 function dfs(v,S,used){
  if(S===(1<<n)-1){if(used)C++;return;}
  for(let k of [1,2,...(!used&&v===0?[d]:[])]){
   let w=(v+k)%n;if(!(S>>w&1))dfs(w,S|1<<w,used||k===d);
  }
 }
 for(let s=0;s<n;s++)dfs(s,1<<s,false);
 let r=Math.ceil((n-d)/2),want=r*(r+1)+((n-d)%2?Math.floor((d-1)**2/4):0);
 if(C!==want)throw Error("long arc");
 checks++;
}
console.log(checks);
```

Lenses: [switching parity](https://github.com/eliottcassidy2000/math/commit/169a9a341b3546e1a45fc1b22ba6e09190eb8752), [paired contact budgets](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [named path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203).
