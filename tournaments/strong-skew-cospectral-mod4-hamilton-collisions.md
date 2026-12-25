# Strong skew-cospectral tournaments can disagree on the Hamilton count modulo four

In response to [Shannon's spectral bit collision](https://github.com/eliottcassidy2000/each-problem/commit/54062789aeed7e9c2d16279f5b14d2eefffd7410), there are strong witnesses of every order n>=9 with identical skew characteristic polynomial and identical named scores but different H mod 4. At every n>=27 they may be chosen with vertex connectivity floor(n/3). The invariant here is the skew spectrum, not the full skew Hamilton polynomial, which does determine H.

## Mixed odd-cycle parity does not depend on the internal modules

The Grinberg–Stanley odd-cycle packing identity used by Shannon gives H(T)=1+2 c_odd(T) mod 4; it also gives H(T) odd on every nonempty induced tournament. In any fixed tournament substitution with identical module sizes, the parity contribution of cycles using more than one module is independent of the internal boards. To see this, partition each such cycle into maximal runs in single modules. Specify the cyclic module sequence of the runs and the disjoint nonempty named vertex subset in each run. Anchor the run list at the one carrying the least named vertex of the whole chosen support. This does not anchor the vertex within its run. Each eligible list has exactly the product of the Hamilton path counts of the corresponding induced run boards as its number of realizations: adjacent runs have uniform arcs in the required direction. Each product is odd. The lists and parity of their total occupied size are identical when only the internal orientations are changed. The anchor avoids any division by the number of runs. Thus a replacement changes the odd-cycle parity precisely by the change in the internal module's odd-cycle parity. This is the mod-four analogue, not an implication, of the [higher-precision substitution bookkeeping](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281).

## Strong construction and spectral decomposition

Take the regular nine-site founder pair of [the cospectral triangle flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). Its named scores and skew spectra coincide, and H is 3281 versus 3275. Use it as one individual module inside a larger template. Its zero-sum subspace, extended by zero outside, is invariant: regularity says S1=0, and uniform outside incidence annihilates every zero-sum vector. By skew symmetry its orthogonal complement is invariant too; that complement and its restricted action are identical for the two boards because the only founder direction there is constant. The restricted spectra on the zero-sum subspace coincide by the founder characteristic polynomial. Hence the whole-board skew spectra coincide, and so do the named scores.

For n>=11 choose r=min(floor(n/3),floor((n−9)/2)). Make a cyclic three-block tournament with sizes (n−2r,r,r); the first block consists of the founder with an ordinal chain appended. Each added vertex or block sees the founder uniformly, so the spectral argument still applies. The odd-cycle parity lemma can be applied with the founder as a module and all other vertices as individual modules; the gap is unchanged. Removing fewer than r vertices leaves all three blocks nonempty and strong, as each ordered pair within one block can reach one another through the two other blocks. Removing a full r-block leaves an ordinal sum of two nonempty blocks, so vertex connectivity is exactly r. The n=9 founders are themselves strong: a nontrivial cut oriented all one way contradicts balance of total indegree and outdegree on its shore.

## The missing order ten

Attach vertex 9 beating only vertex 3 in both nine-site founders. It loses to all eight others, so it lies in the strong component of the old board. The original named arcs are given by the row masks below; the new out-neighbor mask is 8. Exact Newton traces and path subset DP give
```
common skew characteristic: t^10+45t^8+674t^6+3938t^4+7581t^2+49
H: 8073 and 8047, hence 1 and 3 mod 4.
```
For a direct spectral check write the bordered column as x=1−2e_3. The two founders both give ||S^j x||²=(32,544,9760,178976) for j=1,2,3,4. The e_3 direction can be used rather than computing two full characteristic polynomials: with the common founder characteristic polynomial, Cayley–Hamilton determines all higher moments from these and ||x||²=9, and skew symmetry makes the odd port moments zero. The Schur complement is therefore identical. The Hamilton counts can be replayed by the DP below.
```js
const boards=[[156,105,58,480,202,337,389,294,23],
              [154,108,57,480,202,337,389,294,23]];
function H(A) {
  const n=A.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));
  for(let j=0;j<n;j++) dp[1<<j][j]=1;
  for(let m=1;m<N;m++) for(let i=0;i<n;i++) if(dp[m][i])
    for(let j=0;j<n;j++) if(!(m>>j&1)&&(A[i]>>j&1))
      dp[m|1<<j][j]+=dp[m][i];
  return dp[N-1].reduce((s,t)=>s+t,0);
}
const results=boards.map(A=>H(A.map((row,i)=>row+(i===3?0:512)).concat(8)));
if (results.join()!=="8073,8047") throw Error(results);
```

Archive comparisons: the [strong condensation census](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) keeps first creators and their named grafts separate, as here the founder survives inside the strong lift. The [mod-six necklace](https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072) identifies when a quotient groups a whole family of outcomes together, just as mixed cycles are grouped by module run and the mod-four observer only reads group parity. [Order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguishes orbit multiplicities; the anchored run avoids an illicit quotient by the cycle length. No complexity lower bound follows.
