# Exact affine-word distance and the binary carry budget (S547o)

Source: [oracle:2026-06-01:S547o](https://github.com/eliottcassidy2000/math/commit/93073c0abf6a6099cabc9d68e993b90de3bafd74), HYP-2046. The actual source proposes a line/tree synthesis for +2 and doubling. Here is the literal directed integer geometry, which does not require identifying a treebolic space with a Diestel–Leader graph.

## Theorem

Let even positive integers 2r, 2s satisfy r <= s. In the directed graph with edges x -> x+2 and x -> 2x, put d = floor(log_2(s/r)). Then the shortest directed path length is

    d + floor(s/2^d) - r + popcount(s mod 2^d).

For a prescribed number j of doubling edges, the minimum number of additions is floor(s/2^j)-r + popcount(s mod 2^j), provided 2^j r <= s; otherwise the target is unreachable with j doublings. There is one shortest word with that prescribed j. Across all j the shortest word is unique except when r=1 and d>=1, when exactly two shortest words occur (j=d-1 and j=d).

Proof. Divide all labels by two. A word with j doublings acts by s=2^j r+sum_{i=0}^j a_i 2^i, where a_i counts additions before exactly i remaining doublings. This is a bijection between word and the nonnegative tuple (a_j,...,a_0). Any a_i>=2 for i<j can be replaced by a_i-2 and a_{i+1}+1, preserving s and reducing cost by one. Hence the unique minimum has binary digits below j and a_j=floor(s/2^j)-r. The total length L_j is the stated expression with j in place of d. When j+1 is feasible, write floor(s/2^j)=2floor(s/2^{j+1})+b_j and let b_j be the next binary digit. The popcount increases by b_j, so L_{j+1}-L_j=1-floor(s/2^{j+1}). This is <=0, and equality requires floor(s/2^{j+1})=1, which implies r=1 and j+1=d. This proves both distance and uniqueness.

## Exact depth-budget ball

Fix j doublings, at most a additions from 2r, and count *distinct endpoints*. The canonical carried words give exactly

    sum_{k=0}^{min(j,a)} binom(j,k) (a-k+1).

Proof: choose the k lower binary digits, then choose the top coefficient 0 through a-k. Distinct digit patterns give distinct endpoints. This is the exact integer realization of the branching budget at fixed vertical depth, not a mere path count. In particular at fixed j and large a the count is 2^j(a+1)-j 2^(j-1), for j>=1 and a>=j.

## Scope and checks

The relation D A = A^2 D (composition D after A) is exact. The monoid has an affine representation on the line and on Z_2 simultaneously; translations also act in the 2-adic topology. The 2-adic ruler function records valuations of labels, not the height of a vertex in an affine group Cayley graph. The full adeles use a restricted product; the treebolic space uses a hyperbolic-plane height function, and DL(2,2) uses two trees. No equality of those spaces or LRC local-global theorem follows.

Replay (2094 exact distances):

```js
for(let r=1;r<=12;r++)for(let s=r;s<=180;s++){
  let best=Array(s+1).fill(Infinity);best[r]=0;
  for(let x=r;x<=s;x++){
    if(x+1<=s)best[x+1]=Math.min(best[x+1],best[x]+1);
    if(2*x<=s)best[2*x]=Math.min(best[2*x],best[x]+1)
  }
  let d=0;while(r*2**(d+1)<=s)d++;
  let pc=x=>x.toString(2).replace(/0/g,"").length;
  if(best[s]!==d+Math.floor(s/2**d)-r+pc(s%2**d))throw Error("distance");
}
```

Archive cross-connections:
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): canonical carry normal form versus raw words.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): exact number of endpoint states at fixed height.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): translation clock and exponent clock are different registers.
- The [previous alternating-zero-mask Collatz fiber](https://app.slack.com/archives/C0CR5PHT4LR/p1798692145201749) also needs endpoint rather than word accounting, but its odd inverse division by 3 changes the carries; the binary proof does not control that full tree.

No Collatz, Goldbach or Lonely Runner convergence/existence assertion.
