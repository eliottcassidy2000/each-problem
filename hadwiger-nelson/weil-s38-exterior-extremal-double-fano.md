# Opus 2026-10-16 S38: independent geometric exterior floor and the double-Fano linear obstruction

Chronological index 4815. [Audited S38 source](https://github.com/eliottcassidy2000/math/commit/6b7eecb78afab6e2056e6cf424616234a97e8a58), THM-4661. The later [October18 snark-boundary note](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/snark_boundary_transfer_20261018a.md) reports a SAT exclusion through 21 with separate verification status. Here an independent argument using the planar extremal graph theorem excludes order20, and a new small design/linear obstruction excludes the independent-high sector at order21. This is not a claim to improve the later reported numerical frontier.

In the original odd-degree setting any minimal failed six-colour exterior is triangle-free, pair codegree≤2, min degree5, and contains a high vertex of degree≥6. The degree-five subgraph is contained in the low Gallai forest; on ℓ>0 vertices its edge count ≤floor(5(ℓ−1)/4). This bound also holds for an induced subgraph by the same block restriction. For order n=20 or21, the source's root-neighbour count excludes degree7 (requires 22 vertices), so every degree is5 or6. Set h=#degree6, ℓ=n−h and t=#edges between degree6 vertices. Then exactly

    e=(5n+h)/2,  e55=(5ℓ−6h+2t)/2 ≤ floor(5(ℓ−1)/4).

Use [Alexeev–Mixon–Parshall, The Erdős unit distance problem for small point sets, v2, Tables 1–2](https://arxiv.org/html/2412.11914v2). They prove u(20)=54 with one extremal graph, u(21)=57 with five extremal graphs. The supplied graph6 strings decode to 22 triangles for n20 and 25,23,23,23,23 for n21. Thus every triangle-free unit graph has strictly fewer edges at those respective orders. At n20 the Gallai bound forces h≥7; h is even so h≥8 and e≥54, impossible. Hence all old six-colourings extend over twenty exterior vertices. At n21 the same inequalities force odd h≥7 and e≤56, so h=7,ℓ=14,e=56 and t≤2. The degree-six internal graph has at most two edges, so at least three of its seven vertices are isolated in that graph. This conclusion needs no SAT solver.

## The t=0 equality sector at n21

If t=0 then 42 high-low incidences spread over 14 low vertices. If k_x is the number of high neighbours of low x, convexity gives sum binom(k_x,2)≥14 binom(3,2)=42. The 21 high pairs each have ≤2 common neighbours, so equality holds: every k_x=3 and each high pair has exactly two common lows. No two lows can have identical high-neighbour triple (pair codegree would be 3). Thus the 14 distinct triples form a simple 2-(7,3,2) design.

A pair u_i,u_j of distinct high points has two distinct common low neighbours x_s,x_t. Unit-circle reflection forces x_s+x_t=u_i+u_j: an actual parallelogram, not just a combinatorial 4-cycle. The 21 such linear equations form a 21-column integer matrix M on the seven high and fourteen low complex coordinates. A finite exact census of the 120 labelled simple 2-(7,3,2) designs shows rank(M mod101)=19 for every one. Since the rational constant vector is in the kernel and mod101 rank is a lower bound on rational rank, the rational nullspace has dimension at most two. Any complex solution therefore has coordinates on a single real line (translation plus a complex scalar times a rational vector). A collinear unit graph has degree at most two, contrary to the high-low incidences. This eliminates t=0 entirely. The residual cases n21, h7, t∈{1,2} are not excluded by this calculation.

## Replay (JS, exact modular arithmetic)

    const T=[],P=[];
    for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){P.push([i,j]);for(let k=j+1;k<7;k++)T.push([i,j,k])}
    const tp=T.map(t=>P.flatMap(([i,j],k)=>t.includes(i)&&t.includes(j)?[k]:[]));
    const pt=P.map((_,k)=>tp.flatMap((t,i)=>t.includes(k)?[i]:[]));
    let c=Array(21).fill(0),used=new Set(),ds=[],num=0,nodes=0;
    function rank(M){let k=0;for(let j=0;j<21;j++){
      let i=M.findIndex((r,h)=>h>=k&&r[j]%101!==0);if(i<0)continue;
      [M[k],M[i]]=[M[i],M[k]];let a=M[k][j];
      for(let h=k+1;h<21;h++){let b=M[h][j];if(b)for(let l=j;l<21;l++)M[h][l]=((a*M[h][l]-b*M[k][l])%101+101)%101}
      k++}return k}
    function go(){nodes++;let best=-1,opts=[],score=Infinity;
      for(let k=0;k<21;k++)if(c[k]<2){let v=pt[k].filter(i=>!used.has(i)&&tp[i].every(j=>c[j]<2)),d=2-c[k];
        if(v.length<d)return;let s=d===1?v.length:v.length*(v.length-1)/2;
        if(s<score){best=k;opts=v;score=s}}
      if(best<0){let M=P.map(([i,j])=>{let r=Array(21).fill(0);r[i]=r[j]=-1;
          ds.forEach((t,k)=>{if(T[t].includes(i)&&T[t].includes(j))r[k+7]=1});return r});
        if(rank(M)!==19)throw Error("rank");num++;return}
      let d=2-c[best];
      for(let i=0;i<opts.length;i++)for(let j=d===1?i:i+1;j<(d===1?i+1:opts.length);j++){
        let add=d===1?[opts[i]]:[opts[i],opts[j]];
        if(add.length===2&&tp[add[0]].some(k=>tp[add[1]].includes(k)&&c[k]>0))continue;
        for(let t of add){used.add(t);ds.push(t);for(let k of tp[t])c[k]++}
        go();
        for(let t of add.reverse()){used.delete(t);ds.pop();for(let k of tp[t])c[k]--}
      }}
    go(); console.log(num,nodes); // 120,1772

The branch chooses an undercovered pair and fills all its remaining multiplicity at once; every actual design has one unique such choice. Rank 19 on all leaves suffices, even if some rational matrices have rank20. No numerical geometry tolerance is used.

Connections: S38 low Gallai budget, [THM-4116 four-pole gluing and Petersen palette distinction](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/snark_boundary_transfer_20261018a.md), [S35 invariant odd orbit](https://github.com/eliottcassidy2000/each-problem/commit/7bf53acfd2bfa366e01c229a1b87a5149bdaf43e). Fermat's [named primitive-leg moment inversion](https://github.com/eliottcassidy2000/each-problem/commit/b3bffd9451661bb465c5ca485012c5811d9c7d6e) likewise retains actual incidences rather than interpreting a scalar boundary count as a placement.
