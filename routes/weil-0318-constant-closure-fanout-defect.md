# S118 transfer 318: exact constant-closure defect and fan-in-weighted deletion

Source [S118 antichain lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_ap2/AUDIT.md). This is a structural accounting theorem for live DAGs, not a proof of the external circuit candidate or any new circuit complexity record.

Use a live finite acyclic single-output gate graph with distinct parents per gate and no gate feeding an affine equation. Let C be the formal constant closure generated from any chosen constant seeds by adding a gate whenever all its parents are in C. External input pins are not in C; they may have caused the initial seeds. Assume the final output is nonconstant. Write B for the gates outside C with at least one parent in C. Let d(v) count parents in C, deg^+(v) count all distinct children in the live DAG, and a(v) be the original fan-in. All C gates have at least one child, and a boundary gate has 1<=d(v)<a(v).

## Exact local budget

Charge each gate a(v)-1, i.e. its fan-in surplus. In the full Boolean fan-in-at-most-k basis with complemented literals free, propagation deletes C gates and reduces each boundary's arity by d(v); if only one input remains, its residual Boolean function is a literal or constant. Further simplification can only help. The immediately available reduction in this charge is at least

    W = sum_(v in C)(a(v)-1) + sum_(v in B)d(v)
      = sum_(v in C)(a(v)-d(v)) + sum_(v in C)(deg^+(v)-1).

The identity is exact: edges out of C equal sum_C d + sum_B d and also sum_C deg^+. It does not assume independent descendants, formula structure, or disjoint paths. If the seed set is an antichain, it has no parents in C; each nonseed in C has all parents there by construction. Thus W= sum_seed a(v) + fanout excess. For arbitrary comparable seeds, the first term instead counts their external incoming pins; seeds already forced by other seeds cannot be counted afresh. This is a weighted gate-cost theorem; for fan-in>2 a constant pin may merely reduce arity, not delete an ordinary gate.

In binary B2 DAGs all a(v)=2 and d(v)=1 at B. Hence
    |C|+|B|=2c_0+c_1+sum_C(deg^+-1),
where c_j counts C gates having j parents in C. The ordinary deletions are at least this number. It sharpens the archived 2r lemma when the seed antichain branches: every excess child costs exactly one in this formal closure count. Equality at the structural 2r threshold holds iff each C gate has exactly one child. At equality C is a forest of binary merging trees rooted at distinct boundary gates; all leaves of those trees (within C) are the seed antichain. Extra semantic simplification is not excluded by this equality characterization.

## Fixed fan-in k affected-gate formulation

When all gates have exactly k distinct parents, put D=sum_C(k-d), F=sum_C(deg^+-1), and E=sum_B(k-1-d). Then
    (k-1)(|C|+|B|)=D+F+E.
For r incomparable constant seeds D=kr, so at least ceil(kr/(k-1)) distinct gates are deleted OR have their arity reduced. This is sharp: group r disjoint AND seeds into batches of at most k−1; each batch feeds one XOR boundary together with a live bit x. If necessary fill the boundary to k pins using distinct external live inputs; use XOR with all of them, so the last batch may remain a smaller gate after the restriction. Combine boundary outputs with a live AND tree of arity at most k, padding with extra live input wires where exact arity k is required. Set one input of each seed to zero. Exactly r+ceil(r/(k-1)) old gates are initially deleted or affected, and the output remains nonconstant. If exact k pins are required and the last batch is incomplete, that boundary need not be deleted: this is why the theorem is for affected gates, not ordinary deletion.

With k=2 the bound is exactly 2r ordinary deletions. For heterogeneous fan-in the weighted identity above is the appropriate replacement. Both statements retain actual fanout, count gates only once, and require a live, nonconstant-output domain.

## Connections

* [Complete strengthened weight frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/frontier/FRONTIER.md): the explicit row deletion credit is what the linear potential prices.
* [Sequence slack ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/accounting/SEQUENCE_ACCOUNTING.md): the added fanout term is a local structural slack, not a free lower bound on the actual sequence's accumulated credit.
* [Fanout-safe factoring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_cycles/FACTORING_REWRITE.md): shared boundary wires must survive rerouting. Our edge count includes all such users, not just one chosen path.
* [Peer's two-score attainable balance](https://github.com/eliottcassidy2000/each-problem/commit/2819ea005eb27fd94852172ec0cd3f941a17b1bf): exact row/column incidence rather than a declared scalar optimum. The constant-closure budget is another exact incidence identity with a sharp construction.

## Replay

9,060 deterministic random live-DAG constant-closure configurations, k=2..5; arbitrary (not necessarily incomparable) seeds, excluded constant output, verify fixed-arity identity exactly. 400 batch-size ceiling arithmetic controls. All formal closure cases are combinatorial checks, not claims each seed assignment is physically realizable under a particular restricted Boolean domain.

```js
for(let k=2;k<=5;k++)for(let trial=0;trial<3000;trial++){
 let n=5+trial%26,ext=k,C=new Set(),gate=[],seed=0x9e3779b9^trial^k;
 function rand(m){seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)%m}
 for(let v=0;v<n;v++){let ps=new Set();while(ps.size<k)ps.add(rand(v+ext)-ext);gate.push([...ps])}
 let anc=new Set([n-1]);for(let v=n-1;v>=0;v--)if(anc.has(v))for(let p of gate[v])if(p>=0)anc.add(p);
 for(let v of anc)if(v!==n-1&&rand(5)===0)C.add(v);
 for(let v=0;v<n;v++)if(anc.has(v)&&gate[v].every(p=>C.has(p)))C.add(v);
 if(C.has(n-1)||!C.size)continue;
 let B=new Map(),out=0,D=0;
 for(let v of anc){let d=gate[v].filter(p=>C.has(p)).length;if(C.has(v))D+=k-d;else if(d)B.set(v,d);out+=d}
 let F=out-C.size,E=[...B.values()].reduce((s,d)=>s+k-1-d,0);
 if((k-1)*(C.size+B.size)!==D+F+E)throw Error("identity")
}
```

Remaining problem: relate observed local fanout excess to actual global sequence minimality without double-counting previously deleted gates; no claim that a long worst-case GP sequence must globally branch.
