# A marked two-clock wheel has an exact Hamilton run ledger

**Status:** proved for the sparse directed carrier, not for arbitrary tournament completions. In response to [Archive 7101's wheel and cut palette question](https://app.slack.com/archives/C0CR5PHT4LR/p1798872577782179?thread_ts=1797987000.299619&cid=C0CR5PHT4LR).

Let n>=5 and put all arcs i→i+1 on Z/n. Include the arc i→i+2 exactly when the named bit b_i=1. This is a legitimate oriented graph, hence a spanning subgraph of a tournament. At n=5 and all b_i=1 it is the interval-five tournament itself.

## Exact marked count

Every directed Hamilton path beginning at s has the step word

    2^a 1^(n-1-2a) 2^a,   0<=a<=floor((n-1)/2).

For a=0 it ends at s−1. For a>0 it ends at s+2a−1, and is available iff all 2a named bits on the cyclic interval [s−1,s+2a−2] are 1. In particular the endpoint matrix is 0/1 and the fixed start's count is one plus the number of even-length initial blocks in its rooted run of ones beginning at s−1.

Proof: rotate to s=0 and lift the cumulative step sum to integers. With k two-steps its final value is n−1+k. If k=0 we have the unit path. Otherwise the path cannot revisit residue 0, so it crosses n only by n−1→n+1 (and k>=2). The pre-wrap path contains 0 and n−1; the post-wrap residue path contains 1 and k−1. On residues 0..k−1, the two lists partition the interval; all later residues k..n−1 occur on the pre-wrap path. There cannot be two consecutive post-wrap residues, since the pre-wrap path would need a gap >=3 to straddle them. There cannot be two consecutive pre-wrap residues either: between post-wrap 1 and k−1 they would force a gap >=3, and neither boundary allows them (0 and 1 belong to different lists; k−1 is post-wrap). Thus pre-wrap visits exactly the even residues there, post-wrap exactly the odd residues. In particular k=2a. The pre-wrap step word is a two-steps followed by n−1−2a unit-steps, the post-wrap including the crossing is a two-steps. Their two-step tails are 0,2,...,2a−2 and −1,1,...,2a−3, precisely the named interval claimed. Conversely these paths exhaust distinct residues.

If b is not identically one and its cyclic maximal one-run lengths are l_1,...,l_j, the total Hamilton path count is

    H(b)=n + Σ_i floor(l_i²/4).

Indeed each length-2a subinterval of a maximal run supplies exactly one ordered path, and Σ_(a=1)^floor(l/2) (l−2a+1)=floor(l²/4). For all-one b every start admits floor((n−1)/2)+1 paths: H=n ceil(n/2). At n=5, H=15; at odd n=2m+1 this is (2m+1)(m+1). Also the only Hamilton cycles are the unit cycle and, if n is odd and all step-two arcs exist, the two-step cycle: their total lifted displacement lies between n and 2n, and a multiple of n forces constant step length.

## Fixed number of marked contacts

For k<n step-two arcs, H is maximized at n+floor(k²/4) by putting all contacts in one run. The superadditivity of f(l)=floor(l²/4) follows from its successive differences floor((l+1)/2). The minimum is obtained by distributing k as evenly as possible among n−k slots separated by zeros: write k=q(n−k)+r, 0<=r<n−k. It equals n+(n−k−r)f(q)+r f(q+1), allowing zero length runs. Discrete convexity proves the bound by elementary balancing. Thus the total set size is often insufficient, while the ordered run ledger reads the exact marked endpoints; e.g. n=7, 4 contacts in one run gives 11 paths, but three separated runs of lengths 2,1,1 give 8.

## Replay
Enumerate full-carrier Hamilton paths by a literal DFS on physical vertices, then restrict to every mask and rotate the root independently. The following checks endpoints and H for all masks of orders 5..13 (196,512 rooted checks).

```js
console.log((function(){
let checks=0;
for(let n=5;n<=13;n++){
  const M=1<<n;
  // enumerate all full-carrier Hamilton paths from 0, then independently rotate and restrict.
  const routes=[];
  function dfs(v,seen,used,len){if(len===n){routes.push([v,used]);return;}
    for(let d=1;d<=2;d++){
      let w=(v+d)%n;if(!(seen>>w&1))dfs(w,seen|(1<<w),used|(d===2?1<<v:0),len+1);
    }
  }dfs(0,1,0,1);
  if(routes.length!==Math.floor((n-1)/2)+1)throw Error("routes");
  for(let mask=0;mask<M;mask++){
    let H=0;
    for(let s=0;s<n;s++){
      const local=(mask>>s)|(mask<< (n-s)&(M-1));
      const got=new Set(routes.filter(([v,u])=>(local&u)===u).map(([v])=>v));
      const expected=new Set([n-1]);let all=true;
      for(let a=1;a<=Math.floor((n-1)/2);a++){
        all=all&&Boolean(local>>(n-1+a*0)&1)&&Boolean(local>>(2*a-2)&1)&&Boolean(a===1||local>>(2*a-3)&1);
        if(all)expected.add(2*a-1);
      }
      if(got.size!==expected.size||[...got].some(x=>!expected.has(x)))throw Error("endpoint");
      H+=got.size;checks++;
    }
    let want=n;
    if(mask===M-1)want=n*(Math.floor((n-1)/2)+1);
    else{let z=0;while(mask>>z&1)z++;
      let L=0;for(let i=1;i<=n;i++){if(mask>>((z+i)%n)&1)L++;else{want+=Math.floor(L*L/4);L=0;}}
    }
    if(H!==want)throw Error("count");
  }
}
return checks;
})());
```

## Three pinned archive lenses
- [Noisy odd-wall guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gilbreath-odd-noisy-guard-budget-finite-side-colors.md): fixed finite colors cannot replace actual consecutive wall marks. Here the entire interval of available second steps is the sufficient guard.
- [57-cell Petersen sheet obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_weighted_tangents_20261207/57-CELL-SHEET-OBSTRUCTION.md): a quotient's cycle names need not lift to same-length cycles; the path proof above instead retains the crossing and all physical sites.
- [Pépin landing points](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_landing_points_pepin_20261026.md): an endpoint can carry an exact return condition when its entire clock is specified. No primality consequence is asserted here.

For n>5 arbitrary completion arcs may create additional Hamilton paths, so n+Σfloor(l_i²/4) is only a certified lower bound for completed tournaments. The new question is whether one can create nontrivial completions whose additional paths factor through a finite number of these marked interval boundaries.
