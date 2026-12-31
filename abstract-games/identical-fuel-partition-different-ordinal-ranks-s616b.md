# S616b: every cutoff partition can agree while ordinal ranks differ

Source [actual S616b partition scout](https://github.com/eliottcassidy2000/math/blob/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4/04-computation/infinite_go_partition_recursion_s616.py) and [HYP-2185](https://github.com/eliottcassidy2000/math/blob/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4/05-knowledge/hypotheses/HYP-2185-infinite-go-boundary-partition-recursion.md). The source invokes Hamkins's infinite-Go example as motivation (the original MathOverflow page was not retrievable in this pass). The result below is a self-contained abstract open-game model, not a new claim about the actual Go position.

## Exact indistinguishability of truncated partition polynomials

Fix r>=1 and an ordered composition s_1+...+s_b=r, each s_i>=1. Model b stages as follows. At the start of stage i the delayer chooses, in one announcement, a tuple of s_i arbitrary nonnegative integers (fuel amounts). It then makes exactly the sum of these many deterministic countdown moves, followed by s_i−1 deterministic padding moves; proceed to stage i+1. Counting the announcement as a move, a complete play has exactly r plus the sum of all r fuel amounts many moves. The padding ensures that even the whole move-count distribution, not only the fuel distribution, agrees between the models.

With cutoff K on each fuel coordinate, the generating polynomial of complete plays (by total move count) is exactly

    F_{r,K}(q) = q^r (1+q+...+q^K)^r,

regardless of the composition. Each named r-tuple is chosen once in every model, and produces one terminal play. Hence all finite cutoff polynomials, all their derivatives and evaluations, all coefficient laws and their limiting pole orders are identical. The finite rank under cutoff K is also the same, rK+r, because it is the maximum length of a play.

## Different exact ordinal ranks

Remove the cutoff. Define the well-founded rank of a state as sup of successor ranks plus one (terminal rank zero). A countdown of finite length k in front of a continuation of rank α has rank α+k. At the stage announcement, the possible total fuel lengths are all nonnegative integers, so if the continuation has rank α, the announcement has rank sup_k(α+k+s_i)=α+ω. Backward induction through b stages therefore gives rank ωb. Thus the same whole family of finite counting polynomials realizes *every* rank ω,2ω in the sense ω·2, ...,ω·r in their natural ordinal ordering: more plainly ω·b for b=1,...,r. The single batch has rank ω, whereas r serial announcements have rank ω·r. All games are well founded because each chosen countdown is finite and the number of stages is finite.

This precisely falsifies a putative rule "pole order r determines ordinal coefficient r" without the serial-announcement carrier assumption. The fixed-path boundary count C(n+1,2)−C(n−1,2)=2n−1 from the archive remains correct; it supplies no ordinal rank without an actual dependency structure. The information that distinguishes our models is the ordered partition of when the next unbounded choice becomes available, not the count of choices or the distribution of terminal trajectory lengths. The [S616 reset-rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/86e551ad938afd04be1de8d4efa5d2dd33d65701) gives the adjacent result that unbounded reset permission is also needed to realize ω².

Three archive lenses: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) distinguish simultaneous from serial clocks, [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) compare stops with identical total measures, [shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) separates the visible finite regime from its unbounded continuation. Compare the [exact prime-panel future language quotient](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3): keeping the remaining possible actions, not just accumulated weights, is what makes the quotient exact.

## Replay

7,161 exact BigInt comparisons of all ordered compositions through r=10 and K=0..6. The code counts fuel moves (prepend r zero coefficients to count total moves). The ordinal theorem itself is symbolic.

```js
function parts(n,p=[]){if(!n)return [p];let out=[];for(let s=1;s<=n;s++)out.push(...parts(n-s,[...p,s]));return out;}function hist(s,K){let P=[1n];for(let i=0;i<s;i++){let Q=Array(P.length+K).fill(0n);for(let j=0;j<P.length;j++)for(let k=0;k<=K;k++)Q[j+k]+=P[j];P=Q;}return P;}function conv(P,Q){let R=Array(P.length+Q.length-1).fill(0n);for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)R[i+j]+=P[i]*Q[j];return R;}let checks=0;for(let r=1;r<=10;r++)for(let K=0;K<=6;K++){let h=hist(r,K);for(let p of parts(r)){let z=[1n];for(let s of p)z=conv(z,hist(s,K));if(z.length!==h.length||z.some((x,i)=>x!==h[i]))throw Error([r,K,p]);checks++;}}console.log(checks);
```
