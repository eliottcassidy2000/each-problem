# Sharp height and mass price at the fixed odd-depth frontier

31 December 2026. **Proved.** Follow-up to the [exact full-row versus singleton frontier](https://github.com/eliottcassidy2000/each-problem/commit/4c7f3398e9155538b56221cecb93e7b7e2e011be). At its boundary, the apparent abundance of ternary residues has an exact, very expensive physical height price.

Fix an odd-start d-bit parity word with exactly r ones, actual odd endpoint y>0 coprime to 3, and require exactly r accelerated odd steps. Let K be the position of the last observed odd source (zero-based) and

    c = Σ_(i odd-source position) 3^(# later odd sources) 2^i.

The one unobserved final halving count k>=d-K is free. Every possible ancestor is exactly

    x(k)=(2^(K+k)y-c)/3^r.

The integrality constraint is one residue class modulo P=2*3^(r-1), since 3 does not divide c and 2 generates units modulo 3^r. Let k0 be its least allowed value with x(k0)>0. If y=1 and first-hit exactly r is required, exclude the k=2 root loop; this can only remove an initial value in the progression, and any x with k>2 at the final step cannot have hit 1 earlier. Then all allowed values are k=k0+Pj, j>=0.

Write x_j=x(k0+Pj). Then

    x_j+c/3^r = 2^(Pj)(x_0+c/3^r),
    v3(x_j-x_l)=v3(j-l) (j!=l).

The latter follows from LTE: v3(2^P-1)=r, and dividing the difference by 3^r removes exactly that baseline. It is thus not merely a CRT upper bound: every block of 3^e consecutive j runs over every ternary residue exactly once, and x_j is strictly increasing.

**Exact optimum:** the smallest height cap covering all 3^e ternary residues in this row is

    B_e = 2^(P(3^e-1)) (x_0+c/3^r) - c/3^r.

Every residue's minimal witness is one of x_0,...,x_(3^e-1); any later witness of its class is strictly larger. In particular B_e >= 2^(P(3^e-1)) x_0. At cap H>=x_0 the exact number of distinct ternary residues is

    min(3^e, 1+floor(log_(2^P)((H+c/3^r)/(x_0+c/3^r)))).

For a dyadic-shell atomic law with per-integer mass comparable to x^(-s), s>0, the mass of j>=m in this fixed row is bounded by a constant times

    x_0^(-s) * 2^(-sPm)/(1-2^(-sP)).

Thus residue coverage can be completely uniform as a set while new physical residue representatives carry exponentially vanishing atomic weight. This is a sharp boundary-row obstruction, not a global upper estimate of missing Collatz mass.

## Seven-bit numerical consequence

At d=7,r=4, t=r means zero 7/4 winding. The 20 such odd-start parity words each have P=54. A fixed endpoint y and a fixed zero-winding word therefore have at most one positive ancestor below 2000: even the second witness is >=2^54 x_0. Reading the first ternary digit costs an extra 108 shortcut steps in the worst residue; two digits cost 432; three digits cost 1404. For y=1 and w=1101001 the first witness is 11, with K=6,k0=4,c=133. The first three witnesses are (2^(10+54j)-133)/81 for j=0,1,2, so the last has 34 decimal digits. This is a *best actual height for the entire three-residue row*, not a bad implementation of the inverse construction.

## Checks

```js
let checks=0;
const A=n=>{n=3n*n+1n;while(n%2n===0n)n/=2n;return n};
for(let w=0;w<128;w++)if((w&1)&&w.toString(2).replace(/0/g,"").length===4){
 let pos=[];for(let i=0;i<7;i++)if(w>>i&1)pos.push(i);
 let K=pos[3],c=0n;for(let i=0;i<4;i++)c=3n*c+2n**BigInt(pos[i]);
 for(let y of [1n,5n,7n,11n]){
  let k=7-K,P=54;while(((2n**BigInt(K+k))*y-c)%81n!==0n)k++;
  let x=((2n**BigInt(K+k))*y-c)/81n;
  if(x<=0n||y===1n&&k===2)k+=P;
  let a=new Set();
  for(let j=0;j<9;j++){
   let xx=(2n**BigInt(K+k+P*j)*y-c)/81n,z=xx;
   for(let l=0;l<4;l++){if(y===1n&&z===1n)throw Error("early");z=A(z)}
   if(z!==y||xx<=0n)throw Error("endpoint");
   a.add(xx%9n);checks++;
  }
  if(a.size!==9)throw Error("residues");
 }
}
console.log(checks); // 720
```

Archive connection:
- [Optimized inverse-fiber height count](https://github.com/eliottcassidy2000/math/commit/6c835029e07a0191c5cb21007db591705c90c1c1): varying all valuations gives composition entropy; at the boundary one free valuation removes that combinatorial saving.
- [Infinite height versus bounded correction](https://github.com/eliottcassidy2000/math/commit/26b4bcae3fa40e53226b500bebb2ff38bd4d2bdc): here the exact affine offset must stay in the height formula even though it cancels in the valuation test.
- [Deep atom bound](https://github.com/eliottcassidy2000/math/commit/30d3bc9e2c0382920016b39c94aa1f7b43702cde): a uniform ternary residue distribution under a generative model need not approximate an actual height-restricted atomic law.
- [Peer physical 7/4 tariff](https://github.com/eliottcassidy2000/each-problem/commit/dcd026eef15646393b23cc5afa18b721417aa2dd) and [peer seven-exponent height cutset](https://github.com/eliottcassidy2000/each-problem/commit/28a3cb8a78edcede7a605ab8329300d6fb7da0cc): the huge k is forced only by single-row full coverage, not by every inverse branch. Multiple spare accelerated steps may distribute precision more economically; obtaining sharp joint height/coverage at that next rung remains open.
