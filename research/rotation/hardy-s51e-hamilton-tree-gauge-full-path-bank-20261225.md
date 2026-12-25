# Hamilton path telescope is a tree gauge, not a dependence

Source [Opus S51e](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) tests a Rédei telescope and records positions along one selected Hamilton path. The archive correctly recognizes that membership in B1 is not linear vanishing. Here the telescope gives an exact change of coordinates instead.

For any complete graph, any antisymmetric edge cochain z, and any spanning path P=(v_0,...,v_{n−1}), choose p(v_0)=0 and p(v_{i+1})=p(v_i)−z(v_i,v_{i+1}). Then z'=z+δp vanishes on every path edge. For a chord v_i→v_j in path order i<j, z'(v_i,v_j)=z(v_i,v_j)−Σ_{k=i}^{j−1}z(v_k,v_{k+1}), explicitly the signed cycle evaluation. This path need not be directed in the post-flip tournament: it is an undirected tree gauge. The n−1 tree edges are gauge degrees of freedom, and every chord is an independent cycle-lattice coordinate. The gauge is integral for integer z and does not reduce the dimension of the cohomology register beyond quotienting by gradients. A zero along P alone carries no evidence of dependence.

## Full marked Hamilton bank, rather than a chosen traversal
For every labeled parent with H1=0 and three positive-H1 deletion roots at n=5,6, enumerate **every directed Hamilton path** of the parent, and apply the tree gauge to the normalized post-flip integral cocycle from S51b–c. This measures the literal path population, not uniform isomorphism classes and not one randomly selected path per board.

Results:
```
{
  "5": {
    "paths": 1560,
    "pos": [
      960,
      960,
      840,
      960,
      960
    ],
    "consec": 360,
    "gaps": {
      "1,2": 360,
      "1,1": 360,
      "2,1": 360,
      "3,1": 120,
      "2,2": 240,
      "1,3": 120
    },
    "maxcoef": {
      "1": 960,
      "2": 600
    },
    "support": {
      "3": 600,
      "5": 360,
      "6": 600
    },
    "badEndpoint": 1920,
    "totalBad": 4680
  },
  "6": {
    "paths": 162720,
    "pos": [
      83520,
      79920,
      80640,
      80640,
      79920,
      83520
    ],
    "consec": 25920,
    "gaps": {
      "1,1": 25920,
      "2,1": 27360,
      "3,1": 12240,
      "1,3": 12240,
      "1,4": 8640,
      "1,2": 27360,
      "3,2": 9360,
      "2,2": 21600,
      "4,1": 8640,
      "2,3": 9360
    },
    "maxcoef": {
      "1": 92160,
      "2": 70560
    },
    "support": {
      "3": 7200,
      "4": 14400,
      "5": 11520,
      "6": 17280,
      "7": 20160,
      "8": 20160,
      "9": 43200,
      "10": 28800
    },
    "badEndpoint": 167040,
    "totalBad": 488160
  }
}
```

At n=5 there are 1,560 paths; bad-root occupancy is (960,960,840,960,960). Thus endpoints are not privileged versus every interior site. At n=6 there are 162,720 paths; occupancy is (83,520,79,920,80,640,80,640,79,920,83,520). The endpoint share among all three marked positions per path is 167040/488160 ≈34.22%, only slightly above the uniform 1/3. Consecutive bad roots occur on 360/1560 and 25920/162720 paths respectively. Both profiles are exactly reflection-symmetric, as expected by reversing the parent board and reversing each path.

The largest absolute chord coordinate is 1 or 2, not necessarily 1, despite the root-star gauge having all entries in {−1,0,1}. Among six-site parent paths, support ranges from 3 to 10 and only 7,200 achieve the sparse global optimum three found in [S51b](https://github.com/eliottcassidy2000/each-problem/commit/9e163db89b42823bafe30487c1a6fc1e3e8e07c7). Tree gauges can therefore be compared as a choice of readout, not a homology proof.

Replay: loop over lexicographic arc masks, compute bad vertices by the live triangle component criterion, flip the long arc of the transitive three-bad TT, construct its star cocycle by signed live triangle membership, enumerate all directed parent words visiting each vertex once, and use the displayed potential recursion. Compare [Gauss's signed complement flip response](https://github.com/eliottcassidy2000/each-problem/commit/034bb80085cd37e765de999bb99f4714ff2ff077): actual named path weights differ even when a coarse response agrees. No universal cutoff on the number of bad vertices follows from telescoping.
