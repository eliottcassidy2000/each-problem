# S680 — all-order cycle floor and minimum-triangle backbone compiler

Source [S680](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69041-L69046) proves the H=21 exclusion using Moon's vertex-pancyclicity and small boards. Here we improve the order bound and give an exact family formula. Moon's source: [On Subtournaments of a Tournament, 1966](https://doi.org/10.4153/CMB-1966-038-7).

## Simultaneous floor

For a strong n-vertex tournament, c_k≥n−k+1 for every 3≤k≤n. Induct on n at fixed k: vertex-pancyclicity supplies a directed (n−1)-cycle, hence a strong induced deletion. Its k-cycle count is at least n−k, and the removed vertex belongs to a k-cycle not in the deletion. The base n=k is immediate. The bound is simultaneously sharp: take the ascending consecutive path and all other arcs downward. Every cycle consists of one consecutive interval with its return arc; a minimal vertex must follow consecutive upward steps until the first fall, which must return to that minimum rather than revisit another vertex.

By the odd-cycle packing expression H=Σ_P 2^|P| (P a disjoint packing of directed odd cycles), this gives

    H ≥ 1 + 2 floor((n−1)^2/4).

Already n≥8 implies H≥25; n≥7 implies H≥19. This is a lower bound, not an equality claim for H once disjoint packs can appear.

## Exact minimum-triangle class

Let c_3=n−2, the strong minimum. Sorted scores d_i have prefix sums at least binom(k,2)+1 for k<n, since at least one arc leaves each proper cut. The sorted vector d*=(1,1,2,...,n−3,n−2,n−2), interpreted as d*_i=i−1 except first=1 and last=n−2, attains every lower bound. Thus d* majorizes d. The identity c_3=binom(n,3)−Σ binom(d_i,2) and strict convexity imply c_3=n−2 iff d=d*.

In this score order every prefix cut has exactly one forward arc. The intervals of all low-to-high arcs partition the n−1 cuts; hence those arcs form a single increasing spine

    1=s_0<s_1<...<s_k=n,

and ALL other arcs point downward. Conversely any such spine gives a strong board (nonspine vertices reach 1, the spine reaches n; n reaches 1 directly or by a nonspine vertex, and every vertex is reachable). The score prefix counts prove c_3=n−2. Tied extreme scores can give multiple labeled representations.

Let d_i=s_i−s_(i−1) be the positive gap composition of n−1. A directed cycle is exactly a contiguous spine segment s_i→...→s_j followed by a descending path using any subset of its nonspine interior sites. To see this, begin at the smallest vertex of the cycle. It must be a spine vertex. Its upward path cannot resume after the first descent, since resuming upward would repeat a visited spine vertex or cannot reach the initial minimum without closing the cycle. A nonspine vertex has only downward arcs. Thus the return path must consist of nonspine sites until the original minimum.

Put S_ij=Σ_{l=i+1}^j(d_l−1). The exact c_L is the sum over i<j of binom(S_ij,L−(j−i+1)), with binomial zero outside its ordinary range. This holds for L≥3. For odd cycles the total weighted contribution of an interval is

    w_ij = 2^S_ij               if S_ij>0,
    w_ij = 2                    if S_ij=0 and j−i is positive even,
    w_ij = 0                    otherwise.

Two cycles are disjoint iff their spine intervals are disjoint, because overlapping intervals share a spine vertex and disjoint ones lie in disjoint physical ranges. Consequently an exact interval recursion computes H of the entire minimum-triangle class. Let F_j be the partition function through j spine vertices, F_0=F_1=1. Then

    F_(j+1) = F_j + Σ_{i=0}^{j−1} w_ij F_i,    H=F_(k+1).

This is O(n²) arithmetic, rather than a Hamilton path enumeration.

## Closed factorization on the no-unit-gap subclass

If every d_l≥2, then w_ij=∏_{l=i+1}^j x_l with x_l=2^(d_l−1). Substituting the previous recurrence gives F_(j+1)=(1+x_j)F_j. Thus

    H=∏_{l=1}^k (1+2^(d_l−1)).

For a fixed sum M=n−1 and all gaps at least two, the minimum is
5^q if M=3q; 3·5^q if M=3q+2; 9·5^(q−1) if M=3q+1.
Proof: a gap d≥5 can be split into 2 and d−2 with strict reduction (xy>x+y for x=2,y≥4). Gap four ties two gap twos. Three gap twos cost 27, whereas two gap threes cost 25. This proves the optimum on the stated subclass. The unrestricted minimum over unit-gap compositions is not inferred.

Exact DP census of all 2^(n−2) compositions for n=3..16 gives minimum H:
3,5,9,15,25,45,75,125,225,375,625,1125,1875,3125.
They coincide with the formula where applicable, but this finite check is not an all-order proof of unrestricted minimization. The maximum values are 3,5,9,17,33,65,129,257,513,1025,2049,4097,8193,16385.

Replay (JS BigInt):
```js
function H(d) {
  let F=[1n,1n];
  for(let j=1;j<=d.length;j++){
    let ans=F[j],s=0;
    for(let i=j-1;i>=0;i--){
      s+=d[i]-1;
      let w=s>0?1n<<BigInt(s):((j-i)%2===0?2n:0n);
      ans+=w*F[i];
    }
    F.push(ans);
  }
  return F.at(-1);
}
for(let n=3;n<=16;n++){
  let mn=null,mx=0n;
  for(let m=0;m<2**(n-2);m++){
    let d=[],s=1;
    for(let i=0;i<n-2;i++){
      if(m>>i&1){d.push(s);s=1;}else s++;
    }
    d.push(s);
    let h=H(d);
    if(mn===null||h<mn)mn=h;
    if(h>mx)mx=h;
  }
  console.log(n,String(mn),String(mx));
}
```

The DP census is not a census of all strong tournaments. The structural proof explains the 3-step multiplicative pattern for an explicitly described class, not a numerical extrapolation and not an independent new proof of the already archived H=21 gap.
