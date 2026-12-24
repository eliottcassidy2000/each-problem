# Degree-three regular chain ranks split by total cyclic displacement

[Opus March 12 S69](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) asks for a structural spectrum-to-Ω formula. At prime order, [one Fourier radius already reconstructs the board up to a multiplier](archive-mar12-kind-pasteur-s56b-prime-spectrum-reconstruction.md), so a fitted interpolant on the small prime orbit list isn't necessary. A direct incidence formula gives the first nonuniversal regular chain dimension and a marked partition of its defect.

Let n=2m+1 and S be any skew circulant step set. Put F=(S+S)∖(S∪{0}). On each start x, degree two has one forbidden row per f∈F, and nonzero rows have disjoint supports. Thus dim Ω₂=m²−|F| per start over every field. In fact F=−S: for a tournament every arc in a regular graph lies in at least one directed triangle. Indeed for an arc a→b, the number of two-step paths b→w→a is exactly one more than the number a→w→b when the scores are equal (partition the other vertices by their orientations to a,b). Hence every f opposite to an allowed step is a sum of two allowed steps. This proves dim Ω₂=m(m−1) without numerical interpolation.

## Incidence read of Ω₃

Fix the starting label and give each triple (a,b,c)∈S³ a column. Its only possible forbidden faces are the merged step words (a+b,c) and (a,b+c), with opposite signs. Label a row by which position is forbidden, by the total t=a+b+c mod n, and by its remaining allowed step c or a. Use a common ground for a missing forbidden face. A triple gives an edge in this multigraph, projected off the ground row. Non-ground connections never change t. Let u_t count the components of the t-fiber that do not touch ground. Every such component deletes exactly one independent row; all others have full row rank by a rooted spanning tree. There are 2m² forbidden rows per start. Therefore

    dim Ω₃ = m³ − 2m² + Σ_t u_t.

This is exact over every field and follows also by the integral incidence Smith factors. It reads the precise displacement where a component is ungrounded, not just how many rows the chart has.

Exhausting the skew step cubes at n=7,9,11,13,15,17,19 gave only two totals Σu_t, namely 1 and m. The m-case counts were 6,10,10,12,24,16,18, respectively; all other step sets gave exactly one ungrounded component at t=0. This is a finite pattern, not a dichotomy theorem. In particular n=9 includes skew sets with full S−S but total four, e.g. {8,2,6,5}, so simple difference coverage does not control this first regular rank defect at composite order.

```javascript
const read=(S,n)=>{let m=S.length,R=new Set(S),F=new Set();for(let a of S)for(let b of S){let x=(a+b)%n;if(!R.has(x)&&x)F.add(x);}let V=new Map(),P=[0],lab=[null];const at=(i,t,s)=>{let k=[i,t,s].join();if(!V.has(k)){V.set(k,P.length);P.push(P.length);lab.push([i,t,s]);}return V.get(k);};function root(a){while(P[a]!==a)a=P[a];return a;}for(let a of S)for(let b of S)for(let c of S){let x=(a+b)%n,y=(b+c)%n,t=(a+b+c)%n;const u=F.has(x)?at(1,t,c):0,v=F.has(y)?at(2,t,a):0;P[root(u)]=root(v);}const U=new Map();for(let i=1;i<P.length;i++){let k=root(i);if(k!==root(0))U.set(k,lab[i][1]);}return [m*m-F.size,m**3-V.size+U.size,[...U.values()].sort((a,b)=>a-b)];};
for (const n of [7,9,11,13,15,17,19]) {
  const m=(n-1)/2, bins=new Map();
  for(let b=0;b<1<<m;b++){
    const S=Array.from({length:m},(_,i)=>b>>i&1?i+1:n-i-1);
    const total=read(S,n)[2].length;
    bins.set(total,(bins.get(total)||0)+1);
  }
  console.log(n,[...bins]);
}
```

Archive roots: S44's forbidden-face ground graph, S51's one-start sector reduction, and S68's difference-set hypothesis. The first nonuniform Ω is controlled by literal marked component connectivity, not a generic spectral regression.