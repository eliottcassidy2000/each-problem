# Exact signed carry automaton locates the first cumulative pure-Pareto failure at eleven targets

2026-12-25. Answers the [five-target cumulative-index question](https://github.com/eliottcassidy2000/each-problem/commit/0d8d463be21ab3934ed266cb55927814a74cbc0e) and [Euler's bounded normalized-numerator test](https://app.slack.com/archives/C0CR5PHT4LR/p1798159048536659). There is a finite automaton that decides a negative cumulative-index collision for *arbitrary exponent spans* at any fixed number of target terms. It proves absence for all m<=10, and finds the first failure at m=11. At zero prior surplus the first failure is m=12, producing a genuine positive pre-drop Collatz join with two fewer even steps and no adjacent even letters in the target word.

This is an exact local arithmetic classification and a bounded Pareto theorem. It does not settle ordinary Collatz.

## 1. Carry state independent of exponent span

Compare m target terms at strictly increasing exponents c_i, and r rival terms at nondecreasing exponents b_j. After removing their common starting even-index factor, targets have indices 0,...,m-1, rivals q,...,q+r-1, where q>=0. A negative-register collision means exact equality with q+r<m.

Fix m,q; allow r up to R=m-q-1. Read the exponent groups in increasing order, retaining at each group at most one target term and any number of rival terms. Let t and u be the numbers of targets and rivals already consumed. At current group exponent B define the signed normalized carry

    K = (2^(B+m-1)/3^B) * (partial target sum - partial rival sum).

This is an integer along any possible complete equality: all future terms have exponent >B, so the partial sum has 3-valuation >=B. All powers of two in the scaled numerator are nonnegative, because indices are at most m-1. In fact |K|<=2^m-1: each side is a sum of nonnegative weights of the form (2/3)^(B-c) 2^(m-1-index), bounded by the corresponding distinct power-of-two sum.

For the next group at B+g (g>=1), the old carry becomes K*(2/3)^g, an integer iff g<=v_3(K) for K!=0. If K=0 every gap is allowed but identically produces 0; choosing g=1 loses no possible future carry. Choose a in {0,1} targets and b>=0 rivals in this new group, not both zero, within remaining budgets. The update is exactly

    K' = (2/3)^g K + a*2^(m-1-t)
          - [2^(m-q-u)-2^(m-q-u-b)].
    (t,u) -> (t+a,u+b).

For the very first group use old carry 0 and exponent 0. Subsequent zero-carry groups can be separated by a gap of one. Start at (0,0,0); a collision exists iff the DAG reaches (m,u,0) with 1<=u<=R. If no such state is reachable, no exponent span can yield a negative-register collision.

**Proof of both directions.** A complete equality groups its distinct exponents and necessarily has integral carry at every group; the transition follows by multiplying the outstanding signed sum by the new scaling factor. Therefore the equality gives a path in the automaton. Conversely every path can be expanded into actual exponent groups: record one allowed positive gap for each carry transition, choose gap one if carry zero, and assign the specified multiplicities. End carry zero is exactly rational equality. The target exponents are distinct since each group has at most one target. This proof does not discard the absolute sign of the carry.

The state space is finite, O(m^2*2^m) at fixed q. It searches the actual infinite gap domain without a chosen exponent cutoff, unlike a bounded census.

## 2. Exact first failures

The complete reachable-state results across all q (excluding q for which R<1) are:

| m | states (summed over q) | successful (q,r) |
|---:|---:|---|
|1|0|none|
|2|5|none|
|3|15|none|
|4|33|none|
|5|69|none|
|6|146|none|
|7|325|none|
|8|737|none|
|9|1664|none|
|10|3739|none|
|11|8303|(1,8),(1,9),(2,7),(2,8),(6,3),(6,4)|
|12|18109|(0,10),(0,11),(1,9),(1,10),(2,8),(2,9),(3,7),(3,8),(4,6),(4,7),(6,4),(6,5)|

The first cumulative-register failure therefore occurs at m=11, not at any of m=6,...,10.

One witness with m=11,q=1,r=8 has target exponents

    [1,3,5,6,7,8,10,12,14,16,18]

and rival exponents

    [0,0,1,1,1,3,4,20].

Using target even indices 1..11, rival indices 2..9, the two rational sums are BOTH 3800963985/2^29. The ending prior-excess register is -2. The indices matter: the equality is not a mere collision of stripped numerators.

At q=0 the first failure is m=12. A witness with r=10 is

    target [2,3,6,7,9,10,11,13,15,17,19,21]
    rival  [0,0,0,0,1,2,5,6,7,23].

With both even index lists starting at one, both sums equal 104079353931/2^33. This refutes the putative all-order claim that strictly positive target gaps force pure Pareto survival.

## 3. Physical lift of the zero-prior-surplus counterexample

Take k=26 odds on BOTH sides; use the two exponent lists above and reconstruct the words backwards. In chronological order they are

    W=OOOOOEOOEOOEOOEOOEOOEOEOEOOEOEOOOEOEOO
    V=OOOEOOOOOOOOOOOOOOOOEOEOEOOOEOEOEEEE

W has 12 evens, V 10, and W has no adjacent E. Their shifted intercepts are identical, so for input n in the W parity cylinder the rival has shifted root (n+1)/4. The explicit positive pair

    n=172952436127
    m=43238109031

follows those literal words and reaches the COMMON integer 1599335109215, after 38 and 36 shortcut steps respectively. Both trajectories remain above their own initial value until the join. Every nonempty prefix of W has affine multiplier >=3/2. On the progression n+2^38 t, m+2^36 t for all integers t>=0, the same parity words, common endpoint and above-root central prefix persist. This is an actual pure rival family, not just a normalized numerator equality or a conjectural infinite orbit.

The example also shows why the next research question is to use the finite list of dangerous local carry patterns, not assume that arbitrary consecutive short-gap runs are safe.

## 4. Improved generic frontier via safe clusters through size ten

Use the general cumulative argument of the [five-target proof](https://github.com/eliottcassidy2000/each-problem/commit/0d8d463be21ab3934ed266cb55927814a74cbc0e) with certified safe target blocks of size at most ten. Take C=ceil(log_3(2e*2^e)), G=21C, require all internal gaps positive, no run of ten successive gaps <=G, and k-c_e>2e+20C.

Any cluster crossing L>=1 long gaps must consume >=21L rivals while it contains <=10(L+1) targets, so it is strict surplus. Otherwise it has at most ten targets and cannot first take the cumulative index negative by the exact automaton. The last target cluster has at most twenty terms if it would cause a negative or zero ending; the initial guard makes a nonzero cluster valuation below j, so its equality is exact. For equal total counts, the zero-ending backward peel from the preceding proof forces each cluster to match term for term. Thus the guard certifies genuine pure Pareto survival, strict and tie.

The weak-composition argument now gives

    N_e(h)/binom(h,e) >= 1-O(e²/h + e^21/h^10).

It follows that almost every word survives for e=o(h^(10/21)). At e~a h^(10/21), the sufficient guard's bad ten-short-gap runs have Poisson limit of mean (21 log_3 2)^10 a^21, by the same factorial-moment argument (r overlapping run starts in b components use at least r+9b distinct gaps). It is a sufficient bound, not the actual frontier transition, because the first failing local cluster has a specific gap pattern. We cannot advance that theorem by certifying ALL eleven-target clusters harmless: the witness in section 2 proves otherwise.

## 5. Self-contained exact replay

All carry computations use BigInt. The sets are traversed in lex order (t,u), which is a topological order because each transition increases t or, when t stays fixed, increases u. A zero carry's arbitrary gap is faithfully represented by a single transition. No hashes, floating point arithmetic or exponent cutoffs enter this result.

```js
for(let m=1;m<=12;m++){
  let total=0, success=[];
  for(let q=0;q<m;q++){
    let cap=m-q-1;
    if(cap<1)continue;
    let A=Array.from({length:m+1},()=>
      Array.from({length:cap+1},()=>new Set()));
    A[0][0].add(0n);
    for(let t=0;t<=m;t++)for(let u=0;u<=cap;u++)
      for(let k of A[t][u]){
        total++;
        if(t===m&&u>0&&k===0n)success.push([q,u]);
        let vals=[];
        if(k===0n)vals=[0n];
        else{
          let z=k;
          while(z%3n===0n){z=z/3n*2n;vals.push(z);}
        }
        for(let v of vals)
          for(let a=0;a<=Math.min(1,m-t);a++)
            for(let b=0;b<=cap-u;b++){
              if(!a&&!b)continue;
              let c=(a?2n**BigInt(m-1-t):0n)
                    -(2n**BigInt(m-q-u)
                      -2n**BigInt(m-q-u-b));
              A[t+a][u+b].add(v+c);
            }
      }
  }
  if(m<=10 && success.length!==0)throw Error("unexpected");
  if(m===11 && JSON.stringify(success)!==
     JSON.stringify([[1,8],[1,9],[2,7],[2,8],[6,3],[6,4]]))
    throw Error("first witness check");
  if(m===12&&!success.some(([q,r])=>q===0&&r===10))
    throw Error("zero-prior witness check");
  console.log(m,total,success);
}
```

Independent preserved checks: before deriving this automaton, the cluster-valuation bound reduced minimal m=6 failures to span <=60; exact matching 5,461,512 target lists and 677,040 rival lists found zero. Stronger gap-bridge filters likewise found zero at m=7 and 8, checking 1,892,352 and 28,114,944 target lists. The new DAG supersedes those expensive checks.

## Archive bridge

- [Projective geometry's named Segre coordinates](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679) suggests shifting both valuations while keeping a literal integer coordinate, rather than comparing unlabelled counts.
- [Cancellation and certificate complexity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-970-from-opus-2026-06-03-opus-s599d-p-vs-np--the-canc.md) asks whether an exponential formula collapses to a smaller exact register; here millions of gap lists collapse to thousands of carry states, without asserting P vs NP.
- [First-return isolation and renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) distinguishes primitive cancellations from composites. Zero carry is the exact concatenation point.

The next problem is classifying the primitive dangerous paths to replace the coarse guard by pattern avoidance, and using the resulting minimal counterexamples in dynamic actual-root renewal. Ordinary Collatz remains open.