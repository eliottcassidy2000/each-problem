# Harp pose chambers: exact volume and metric reconstruction from linear extensions

Personal full source pass, 2027-01-01: [§17 Harp](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/harp.tex) and [harpnotes.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/harpnotes.rs), including the literal good/advance, six-pipe join, Charge cover, Ink/Places, and Turn. This proves a metric-volume extension of the normal-only pose model, not a result on actual colored crowns or a replay of the manuscript's full verification.

## The exact measure

Use the source's units of 60 degrees, put N_0=0 and N_n=6, and take normal gaps g_i=N_{i+1}-N_i in (0,3), sum 6. Equip this open polytope with ordinary coordinate Lebesgue measure dg_0...dg_{n-2} and the clock phase t in (-1,0) with dt. This is an explicitly chosen reference measure, not an assumed distribution of physical crowns.

For a generic cut set u_j=floor(N_j-t) (so u_0=0, u_n=6), f_j=N_j-t-u_j in (0,1), and f_n=f_0=-t. The pose's cyclic differences are d_j=u_{j+1}-u_j in {0,1,2,3}, sum 6. The source's good test is exactly this condition. Conversely, given d, let u_j=sum_{i<j}d_i and set N_j=u_j+f_j-f_0. Consequently

    g_j = d_j + f_{j+1}-f_j.

The inequalities 0<g_j<3 reduce to f_j<f_{j+1} if d_j=0, f_j>f_{j+1} if d_j=3; if d_j=1 or 2 there is no restriction. Let P_d be this directed comparison poset, with cyclic convention. No directed cycle can occur: the only possible cycle would use every edge in one consistent direction, forcing all d_j zero or all three, impossible for n=4,5 (and n>=3). The conversion from (g_0,...,g_{n-2},t) to (f_0,...,f_{n-1}) is affine with absolute Jacobian one on each fixed d chamber: t=-f_0, then the successive differences recover the independent g coordinates.

Thus the chamber volume is exactly e(P_d)/n!, where e counts linear extensions. Every strict ordering of the n fractional coordinates gives a simplex of volume 1/n!, and the permitted ones are precisely the linear extensions. In particular every accepted pose occupies positive volume, but the uniform distribution on accepted poses is NOT the uniform geometric reference measure. Inclusion-exclusion on the simplex gives its total coordinate volume (6^(n-1)-n*3^(n-1))/(n-1)!; overlaps of two upper violations have measure zero. It follows that the total number of extension chambers is n(6^(n-1)-n*3^(n-1)).

## Metric recovery, not a grid substitution

Conditioning on pose d makes the linear extension uniformly distributed. Condition on an extension and write r_j for the rank (1 through n) of f_j. The ordered values of the fractional coordinates are the order statistics of n independent uniform (0,1) variables, because the density is constant on this simplex. Their n+1 successive spacings including the two endpoints have Dirichlet(1,...,1) law (constant density n! on the simplex). Hence for distinct labels a,b with m=|r_b-r_a|,

    f_b-f_a = sign(r_b-r_a) Z,    Z ~ Beta(m,n+1-m).

Indeed the difference sums exactly m consecutive spacings; integrate over those m and the remaining n+1-m to obtain density z^(m-1)(1-z)^(n-m)/B(m,n+1-m). For any named angular difference N_b-N_a, add the integer u_b-u_a; for adjacent gap add d_a, including the wrap. Conditional means and variances follow immediately:
E[g_a | d,extension] = d_a+(r_{a+1}-r_a)/(n+1);
Var[g_a | d,extension] = m(n+1-m)/((n+1)^2(n+2)).
Mixture over e(P_d) extensions gives the exact rational polynomial density and CDF at every rational threshold. The entire joint metric distribution is recovered by the Dirichlet spacings, rather than treating these marginal beta reads as independent. This is precisely what a named angular order retains beyond an integer-sector code.

## Literal independent census

For four sectors D there are 44 accepted poses and 432 chambers. Histogram e(P_d):number of poses is 2:4, 4:2, 6:8, 8:16, 12:8, 24:6. Normalized probability ratio largest/smallest = 12. For five sectors P, 135 poses and 4455 chambers, histogram 3:5, 8:5, 10:10, 15:20, 20:25, 25:10, 30:15, 40:10, 60:30, 120:5. Ratio = 40. Minimal examples (0,0,3,3) and (0,0,0,3,3); maximal examples (1,1,2,2) and (1,1,1,1,2). In these all-interior examples all n! orders are admissible. The totals agree with the independent capped-simplex formula.

Replay (plain JS):
```js
function perms(a) {
  if (!a.length) return [[]];
  return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
}
for (const n of [4,5]) {
  const poses=[], h={};
  function go(d,s) {
    if (d.length===n) { if(s===6) poses.push(d); return; }
    for(let i=0;i<=3&&s+i<=6;i++) go([...d,i],s+i);
  }
  go([],0);
  const ps=perms([...Array(n).keys()]);
  let total=0;
  for (const d of poses) {
    let e=0;
    for (const p of ps) {
      const r=p.map((_,i)=>p.indexOf(i));
      if(d.every((v,i)=>v===0?r[i]<r[(i+1)%n]:v===3?r[i]>r[(i+1)%n]:true)) e++;
    }
    h[e]=(h[e]||0)+1; total+=e;
  }
  if(total!==n*(6**(n-1)-n*3**(n-1))) throw Error("volume");
  console.log(n,poses.length,total,h);
}
```

This is compatible with the independently derived 304/1310 marked transition counts but measures a different object. Actual Charge.max relies on a fixed pivot occurrence and neighboring token hitting set; actual Places preserves multiset locations; neither can be inferred from this normal-only probability law. No claim of physical metric independence, SAT replay, or chromatic lower bound.
