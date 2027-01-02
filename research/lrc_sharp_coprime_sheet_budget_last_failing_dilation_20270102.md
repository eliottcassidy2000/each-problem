# Exact coprime sheet safety budget and sharp final bad dilation (S91)

2027-01-02, Cauchy. Actual [S91 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820-L49839) and [pure dilation sheet scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_pure_dilation_sheet_count_codex_s91.py) read. The source bounds h coprime parked runners' unsafe sheet count by h(b/7+1). Here is the exact worst pointwise integer tariff and its attainedness, with general threshold.

Let q≥2, b≥1. Write t=(n+u)/b, n=0,...,b−1, 0≤u<1. A core bE has safe condition depending only on u. At threshold δ=1/(2q), each extra speed v coprime to b runs through an equally spaced b-grid, translated by vu/b, as the sheet label n varies. Its open dangerous arc length 1/q contains at most ceil(b/q) grid points (even if b/q is integral, endpoints are strict). Therefore for h such speeds every u has at least

S_min(b,q,h)=max(0,b−h ceil(b/q))

safe sheets, and the integrated safe mass is at least μ(G_E) S_min/b. If q|b, each single coprime outsider has exactly b/q bad sheets for almost all u, so the core and that one outsider have EXACT product marginal mass, not an asymptotic approximation. With several outsiders joint independence is not asserted. For noncoprime v, writing g=gcd(v,b) gives g repetitions of a b/g-grid and the single-runner bound g ceil(b/(qg)); sum those bounds for a mixed bank.

## Sharpness at any specified irrational core phase

For irrational u, choose each v≡1 mod b. Then v=1+bℓ, and the joint sheet danger sets are contiguous blocks of the same labeled cyclic grid, with centers shifted by ℓu modulo1. The latter shifts are dense even along arbitrarily large distinct indices. Each contiguous block of c=ceil(b/q) points has arc span (c−1)/b<1/q; hence an OPEN set of centers covers all c with positive slack. Assign h contiguous blocks consecutively around the grid, disjoint until they exhaust it; if h c≥b, subsequent blocks may wrap. Choose h distinct positive v from the common residue class to place those centers. The unsafe union then reaches min(b,hc) exactly, because the upper bound already proves it cannot exceed this. In particular one cannot improve the uniform pointwise count with only the coprime hypothesis, even if the specified u belongs to a core safe region. This does NOT construct one fixed bank attaining the integrated lower bound for all u.

A finite rational construction also works at u=1/M with M=4bq: center the i-th block at (2ic+c−1)/(2b). For v=1+bℓ, the dangerous center is −(1/b+ℓ)/M mod1. Round ℓ to the nearest grid-center choice, then add a distinct integer multiple of M as needed. Error≤1/(2M), smaller than the slack (1/q−(c−1)/b)/2≥1/(2bq). Thus exact saturation requires no irrational approximation in the finite model.

## Last failing dilation

For 1≤h<q, a universal positive pointwise count holds iff b−h ceil(b/q)>0. Write b=qm+r with 0≤r<q. When r=0 positivity holds automatically; when r>0 it is equivalent to (q−h)m+r>h. The largest failing b therefore is
b_last = q floor((h−1)/(q−h)) + 1 + ((h−1) mod (q−h)).
Indeed maximizing m subject to (q−h)m+r≤h and r≥1 gives the displayed m; then take the largest possible r. All b>b_last are certified positive, and at b_last there are actual coprime blockers at any specified irrational u. At q=7, h=1,...,6, exact last failures are 1,2,3,8,15,36 respectively, sharper than continuous rounding estimates.

## Replay

9500 exact constructed rational configurations at q=2..20,b≤50 and 1≤h<q; 1695750 individual sheet checks. Every lower bound attained. Last-failure formula independently checked by scanning integer b through the stated bound plus 2q. For q7 the sequence is 1,2,3,8,15,36.

Three archive lenses: [condition on finest comb](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23983-L23991) distinguishes exact finite rounding from correlation; [orientation parity sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42361-L42369) retains labels before marginalizing; [relative acyclicity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66901-L66909) contrasts local removal with global properties. [Sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) motivates the literal named sheet budget. The result is a finite-V conditional bridge, not an arbitrary no-gap theorem.

```js
console.log(Function("function gcd(a,b){while(b)[a,b]=[b,a%b];return a}let cases=0,checks=0,examples=[];for(let q=2;q<=20;q++)for(let b=1;b<=50;b++)for(let h=1;h<q;h++){let c=Math.ceil(b/q),M=4*b*q,V=[];for(let i=0;i<h;i++){let num=-(M*(2*i*c+c-1)+2),den=2*b,k=Math.floor((2*num+den)/(2*den));k=((k%M)+M)%M+i*M;let v=1+b*k;if(gcd(v,b)!==1)throw Error(\"gcd\");V.push(v)}if(new Set(V).size!==h)throw Error(\"duplicate\");let safe=0;for(let n=0;n<b;n++){let ok=true;for(let v of V){let a=(v*(n*M+1))%(b*M);if(2*q*Math.min(a,b*M-a)<b*M)ok=false;checks++}if(ok)safe++}if(safe!==Math.max(0,b-h*c))throw Error(JSON.stringify({q,b,h,c,safe,V}));cases++}\nlet thresholds=[];for(let q=2;q<=20;q++)for(let h=1;h<q;h++){let d=q-h,m=Math.floor((h-1)/d),s=(h-1)%d,last=q*m+s+1,test=0;for(let b=1;b<=last+2*q;b++)if(b-h*Math.ceil(b/q)<=0)test=b;if(test!==last)throw Error(\"last\");if(q===7)thresholds.push([q,h,last])}return{cases,checks,thresholds};")());
```
