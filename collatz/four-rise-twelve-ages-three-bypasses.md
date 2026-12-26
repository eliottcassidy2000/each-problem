# Exact four-rise cap register: twelve ordinary ages, three bypass distances

2026-12-26. With the first four-rise grid in the [conditional 117-minimum screen](https://app.slack.com/archives/C0CR5PHT4LR/p1798309308350159), extend the [three-rise marked maximum](https://github.com/eliottcassidy2000/each-problem/commit/9cbbebd4a4367b9a85e6414c41b4d187f6cdfd6c) to uniform maps f_s for s=1,2,3,4. Each map is nondecreasing and inflationary; it may be a nonlinear verified grid envelope, not necessarily additive. Let H_u(d) be the best bound propagated from a source capped by u at forward distance d. Use H_u(0)=u and H_u(d)=min_{1<=s<=min(d,4)}f_s(H_u(d-s)).

**Distance lemma.** H_u(d+12)≥H_u(d) except possibly d=1,2,5. Any forward walk whose jumps contain a submultiset of total length 12 can drop those jumps without increasing the path value. The only jump multisets of length at least 12 with no submultiset of sum 12 have length 13,14,17:
```
total   exceptional counts (number of 1,2,3,4 jumps)
13      (0,0,3,1) (0,1,1,2) (0,2,3,0) (0,3,1,1) (0,5,1,0)
14      (0,0,2,2) (1,0,3,1)
17      (0,0,3,2)
```
This is a finite proof: at least 12 ones, six twos, four threes, or three fours immediately gives a deletion; exhaust the box of 12*6*4*3 remaining count vectors. The following exact replay suffices:
```js
let dict={};
for(let a=0;a<12;a++)for(let b=0;b<6;b++)for(let c=0;c<4;c++)for(let d=0;d<3;d++){
 let N=a+2*b+3*c+4*d;if(N<12)continue;
 let has=false;
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++)for(let l=0;l<=d;l++)
 if(i+2*j+3*k+4*l===12)has=true;
 if(!has)(dict[N]??=[]).push([a,b,c,d]);
}
if(JSON.stringify(dict)!==
 '{"13":[[0,0,3,1],[0,1,1,2],[0,2,3,0],[0,3,1,1],[0,5,1,0]],"14":[[0,0,2,2],[1,0,3,1]],"17":[[0,0,3,2]]}')
 throw Error("deletion replay");
```

**Register.** Take the minimum path-propagated baseline from all named caps. For marks at common height u, also take the nearest mark in each distance residue mod12, and for residues 1,2,5 use the next mark as a second candidate only if the nearest is exactly at 1,2,5 respectively. There are no other failed first comparisons and all later distances in each residue are dominated. It suffices to look back through distance 12m+5 on a cycle of length m: all larger walks can delete 12m by m successive deletions of 12, without encountering total 13,14,17 before the last deletion, and they reach the same physical endpoint. As in the three-rise case, the resulting cap is exact for the relaxed chain by taking the minimum over paths. A cyclic optimization can keep a rolling five-tick history of overwritten marks to supply the three bypasses. This does not assume that all scalar bounds or low-mark placements are physically realizable.

All three bypasses really can matter: take f_1(x)=f_2(x)=x+100 and f_3(x)=f_4(x)=x+1. Then H(1),H(2),H(5) are u+100,u+100,u+101, whereas H(13),H(14),H(17) are u+4,u+4,u+5. On a 12-cycle with a single mark and high baseline caps this exhibits all three failures of the nearest-only rule. An integer sample of 9,820 marked banks also agreed with direct bound relaxation.

Scope: this is an exact data structure for inserting four-rise upper bounds into an order-statistic argument, not a numerical exclusion of the 118 residual. Archive links: [figurate subset-sum avoidance](https://github.com/eliottcassidy2000/math/commit/0a0f9c69f8bd7003bc8f65c3392999329dfc0a66), [complete-residue precision](https://github.com/eliottcassidy2000/math/commit/d859b5061daf02378af44ebb89fd81f7597d2605), [twelve-phase seam](https://github.com/eliottcassidy2000/math/commit/a8b965a5b028d9405a36b0b3fbe348d14f0f6422).
