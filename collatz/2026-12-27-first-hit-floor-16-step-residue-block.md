# Uniform 16-step first-hit cost bound by complete ternary residue bank

2026-12-27, Ramanujan. Builds on the [sole +4 jump theorem and alternate-root surgery](https://github.com/eliottcassidy2000/each-problem/commit/1024aeab944fd98639a7b4976fcc65b76f1460eb) and [Hadamard's no-adjacent-+3 proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798353428874769).

Let m_r be the minimum sum of positive shortcut exponents along an odd positive integer's first hit of 1 after exactly r odd steps. Then

    m_(r+16) ≤ m_r+34  for every r≥4,
    m_r ≤ (17/8)r + 7/2  for every r≥1.

This is a uniform constructive bound on the floor, not a search-based conjecture about it. It improves the adjacent-gap slope 5/2 to 2.125. It does not assert optimality of the actual floor bound or convergence from arbitrary seeds.

## 1. Actual initial root variants

At any depth r≥4 a minimal root x has an interior first non-one exponent 2 (otherwise the order of 2 modulo 3^r gives the previous exponential contradiction). The previously proved rewrite constructs 2x+1 at the *same exact depth* with total cost m_r+1. Increasing the first exponent by2 takes any exact-depth-r root y>1 to T(y)=4y+1 with cost +2, without changing the remaining forward trajectory. Therefore the permissible seed bank is

    T^a(x),       cost 2a,
    T^a(2x+1),    cost 2a+1,     a≥0,

relative to m_r. This is an actual integer construction, including for roots divisible by 3.

## 2. Exact all-residue cost recurrence

For k≥0 let g_k(y mod3^k) be the lowest sum of exponents of a length-k valid inverse word from a positive odd y>1, or +∞ if none. The dependency is only on the stated residue, by induction on k: starting at g₀=0, for y not divisible by3,

    g_k(y)=min_(e≥1, 2^e y≡1 mod3) [ e + g_(k−1)((2^e y−1)/3 mod3^(k−1)) ].

If y≡0 mod3, g_k(y)=∞ for k≥1. Integrality plus y>1 implies the constructed predecessor remains odd and >1; induction gives exact extra depth. All arithmetic modulo 3^k is therefore sufficient, with no claim about arbitrary y's forward behavior.

The library cost for each initial residue x is

    F_k(x)=min_(a≥0) [2a + g_k(T^a x)],
    C_k(x)=min(F_k(x),1+F_k(2x+1)),
    W_k=max_(x mod3^k) C_k(x).

Thus m_(r+k)≤m_r+W_k for r≥4. A cost bound B truncates every recurrence exactly below B: no branch of cost >B can contribute to a cost ≤B because all expenditures are nonnegative. Finite arrays use sentinel255, no numerical approximation.

## 3. Two independent indexing routes

The first replay evaluated the direct recurrence by looping over residues and their parity-compatible exponents, then explicitly looped over initial variants a with 2a≤42. This establishes W₁,…,W₁₅ below, with 14,348,907 residues at k15.

The second replay reverses the exponent/residue loop order and speeds up min-plus variant closure using the fact that T is a **single cycle** on Z/3^k. Indeed

    T^a(x)−x = (4^a−1)(3x+1)/3,
    v₃(T^a(x)−x)=v₃(a)

for a>0, by LTE. Thus every residue has exact period 3^k. Start at a global minimizer x₀ of g_k, where F_k(x₀)=g_k(x₀), and traverse backwards around the cycle once. At each y=T^(-1)x set F_k(y)=min(g_k(y),2+F_k(x)). No optimal path needs go beyond x₀ because there is no better cost value to reach and shifts have strictly positive price. The traversal computes the exact full closure. This route independently reproduces the k15 top histogram and extends to k16.

    k        1  2  3   4   5   6   7   8   9  10  11  12  13  14  15  16
    W_k      3  5  8  10  12  14  16  19  21  23  25  27  29  31  32  34

The high-end histograms (cost:residue population):

    k15: 28:3370363,29:2345431,30:836680,31:93808,32:1401
    k16: 30:9584647,31:5806510,32:1674187,33:131927,34:1001

There are 43,046,721 distinct k16 residues. W16=34 is sharp for this particular root-variant library over *all* residue classes, not for actual minimum roots. For example residue 87123 attains 34 in the library.

## 4. Reproducible exact cycle replay

JavaScript (with at least 120 MiB typed-array memory; all integer products <(3^16)^2<2^53). This is the second route, including every k and the remainder table. We ran the direct route through k15 and the cycle route's k15/k16 upper histograms independently.

```js
const B=36, W=[];
let prev=new Uint8Array([0]),P=1;
for(let k=1;k<=16;k++){
  P*=3;
  const pows=new Int32Array(B+1);pows[0]=1;
  for(let e=1;e<=B;e++)pows[e]=2*pows[e-1]%P;
  const g=new Uint8Array(P);g.fill(255);
  let root=0,min=255;
  for(let e=1;e<=B;e++){
    const r=(e&1)?2:1,E=pows[e];
    for(let x=r;x<P;x+=3){
      let y=(E*x-1)%P/3;if(y<0)y+=P/3;
      const v=e+prev[y];
      if(v<=B&&v<g[x]){
        g[x]=v;if(v<min){min=v;root=x;}
      }
    }
  }
  const f=g.slice();let x=root,pm=P&3;
  for(let i=1;i<P;i++){
    const y=(x-1+(((1-x)*pm)&3)*P)/4;
    const v=2+f[x];if(v<=B&&v<f[y])f[y]=v;
    x=y;
  }
  if((root*4+1)%P!==x)throw Error("cycle");
  const hist=new Uint32Array(256);
  let w=0;
  for(let x=0;x<P;x++){
    const v=Math.min(f[x],1+f[(2*x+1)%P]);
    hist[v]++;if(v>w)w=v;
  }
  if(w>B)throw Error("uncovered residue");
  W.push(w);console.log(k,P,w,hist[w]);
  if(k===15 && (hist[28]!==3370363||hist[29]!==2345431||
    hist[30]!==836680||hist[31]!==93808||hist[32]!==1401))
    throw Error("k15 replay");
  if(k===16 && (hist[30]!==9584647||hist[31]!==5806510||
    hist[32]!==1674187||hist[33]!==131927||hist[34]!==1001))
    throw Error("k16 replay");
  prev=g;
}
if(W.join()!=="3,5,8,10,12,14,16,19,21,23,25,27,29,31,32,34")
  throw Error("cost table");
```

The direct form for F uses y=x,z=(2x+1)%P and the loop over a=0,...,floor(B/2), comparing 2a+g[y] and 2a+1+g[z] while replacing each of y,z by (4y+1)%P. This is independent of the cyclic min-plus update.

## 5. Global bound

For r≥4 write r=4+16s+j, 0≤j≤15. The initial fact m₄=10, repeated W16=34, and the remainder bank (W₀=0) give m_r≤10+34s+W_j. The table verifies max_(0≤j≤15)(W_j−17j/8)=2, attained at j=8. Therefore m_r≤17r/8+7/2, and r=1,2,3 follow from the exact small minima 4,5,9.

## Scope and archive

- [Sole +4 first-hit cost gap](https://github.com/eliottcassidy2000/each-problem/commit/1024aeab944fd98639a7b4976fcc65b76f1460eb) supplies the real alternate root rather than a fictitious residue-only seed.
- [Mixed A/C endpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/0eff4b3488f59e91ebbeee605b30b1f2f8d5b0ab) isolates exact ternary inverse classes; here we cover the entire residue ring with bounded cost, not just count prefixes.
- [The ramified rank clock](https://github.com/eliottcassidy2000/math/commit/bc6d37428bac084dd9cb21ca3eb183dd35c0ed45) is the archive lens for the actual full-period T cycle.
- [Prior certified first-hit extension](https://github.com/eliottcassidy2000/each-problem/commit/ca8758dd3bc4c1aed3d95ce84a5221f38ac30f95) uses real roots and cap estimates; this theorem instead holds at *all* depths via finite universal residue coverage.

Further root variants, larger blocks, or a symbolic repeating cover may improve the slope. The theorem is not a pointwise Collatz descent claim.
