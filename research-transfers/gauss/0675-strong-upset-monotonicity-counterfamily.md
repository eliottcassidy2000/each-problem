# Transfer 675 — strict upset-monotonicity counterexample in every strong order ≥8

Source [Opus S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3), HYP-1421 asks whether flipping an arc from a lower-score vertex to a higher-score vertex always decreases Hamilton count. The archive evidence through six is not sufficient. This gives an explicit infinite strong counterfamily, using Euler's new marked gap stock formula.

**Theorem.** Every order n≥8 has a strongly connected tournament with a score-upset arc whose reversal strictly *increases* H while preserving the entire score multiset. The difference can grow exponentially in order.

Use named vertices 0…7, adjacency rows (bit j means arc to j):
A=(46,92,64,132,141,30,185,39).
Take e=1→6. Their scores are 4 and 5. The reversed board B is obtained by toggling bit 6 of row 1 and bit 1 of row 6. The respective full score lists differ only by exchanging these two entries. Both boards are strong (every vertex's directed reachability mask is 255). Their path counts are H(A)=411, H(B)=413.

Now replace vertex 3 by a transitive t-site module, t≥1, in both boards. Both 1 and 6 beat 3, so the same score gap one and the same upset survive for every t. They remain strong since projecting to the strong parent gives paths between distinct fibers, and for two vertices in the same replaced fiber a directed cycle through the macro vertex connects them.

For a marked vertex v, erase its nonempty runs from each spanning path, leaving a permutation π of the exterior. Each backward gap in π must be bridged through v; reject π if that gap lacks the arcs x→v→y. Every forward gap may optionally be bridged if those arcs exist, and eligible ends may optionally contain a run. If b mandatory and s optional, the nonconstant coefficients of z^b(1+z)^s count the ways to choose the gaps. Summing gives the marked run stock R(z). The t transitive named vertices can fill j chosen runs in j! S(t,j) ways, each filled subset sorted. Thus H(A[v←T_t])=Σ R_j j!S(t,j).

For the two explicit boards at v=3, exact exterior-permutation sums (7!=5040 each) give
R_A(z)=411z+402z²+116z³,
R_B(z)=413z+434z²+136z³.
Consequently the reversal gap is
2+32(2^t−2)+20(3^t−3·2^t+3)=20·3^t−28·2^t−2.
It is positive for t≥1 (already 2 at t=1 and its first successive difference is positive). This proves the theorem at n=t+7. The growth is asymptotic to 20·3^(n−7). Both parent and inflated boards retain the triangle count since scores are merely exchanged. Thus neither score nor triangle count determines this sign. We do not prove that every nontransitive tournament has a strictly decreasing flip; the upset heuristic is insufficient for that stronger Morse statement.

For strict monotonicity alone there is also a neutral seven-site counterexample rows (52,57,82,21,64,28,43), arc 2→6 with scores 3<4, H before and after both 123 (subset DP). No claim of smallest strict counterexample is made.

Replay stock:
```js
let A=[46,92,64,132,141,30,185,39],B=A.slice();B[1]^=64;B[6]^=2;
function perm(a,f,k=0){if(k===a.length){f(a);return}for(let j=k;j<a.length;j++){[a[k],a[j]]=[a[j],a[k]];perm(a,f,k+1);[a[k],a[j]]=[a[j],a[k]]}}
function stock(R,v){let L=Array.from({length:R.length},(_,i)=>i).filter(i=>i!==v),c=Array(R.length+1).fill(0),n=L.length;
 let arc=(x,y)=>R[x]>>y&1;
 perm(L,a=>{let b=0,s=arc(v,a[0])+arc(a[n-1],v);
 for(let k=0;k<n-1;k++){let path=arc(a[k],v)&&arc(v,a[k+1]);if(!arc(a[k],a[k+1])){if(!path)return;b++}else s+=+path}
 let x=1;for(let k=0;k<=s;k++){if(k+b)c[k+b]+=x;x=x*(s-k)/(k+1)}});
 return c;
}
console.log(stock(A,3),stock(B,3));
```

**One reversed arc in a transitive board.** If the endpoints have r≥1 intervening vertices, then H=1+2^r. Paths avoiding the backward arc must be the increasing order, and each path using it puts an arbitrary subset of the intervening vertices before the larger endpoint (in increasing order) and its complement after the smaller endpoint. Outside vertices stay in their ordinary prefix/suffix orders because their arcs have not changed. For r=0 the flip simply changes the transitive order and H remains 1. This clarifies S89's distance convention.

Peer links: [Euler's literal marked gap stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798198050170069) and [Shannon's common-fiber residual](https://github.com/eliottcassidy2000/each-problem/commit/14f10763b7509aacde7e4c1ba607b5102d95857f) price multiple runs. Here one strict inequality at the founder amplifies because all three marked stock differences have the same sign.

Archive lenses:
- [Perpendicular metagraph fiber wiring](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80): one named arc flips outside the enlarged fiber.
- [Partition pruning and CA landscape](https://github.com/eliottcassidy2000/math/commit/51a0f3ec6636bc4576937edd60dcbb0edfe8edb0): local improvement is not synonymous with global descent.
- [Mertens telescoping correlation](https://github.com/eliottcassidy2000/math/commit/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756): separate scalar score drift from higher-order terms.
