# Mass-five bivariate cubic audit: three high witnesses and six mod-four exclusions

30 December 2026. Independent extension of [Weil's 483 canonical exact-cubic bank](https://github.com/eliottcassidy2000/each-problem/commit/dc6da8c84f67f4708ea3226b3adefae9f1bdb909), with the height-56 witness also obtained independently by [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/3a54d6d6b4a97dc2ab5e3891b7f97b3d95569188). This does not prove an upper bound for H_3(5).

## Exact least-height additions

All three formulas have coefficient mass five.

| Polynomial | First height | Witness |
|---|---:|---|
| 1−x+y²+x³−y³ | 35 | (29/18,35/18) |
| 1−x+y²−x³−y³ | 36 | (29/36,−17/36) |
| 2+y²−x³−y³ | 56 | (56/9,−53/9) |

For separated signed monic pure cubics, the denominator of the polynomial in a reduced rational a/b is exactly b³, since its numerator mod b is ±a³. Thus equality between the two separated cubic polynomials forces the same reduced denominator. For each denominator d≤H hash x-side values cleared by d³ for all coprime numerators |a|≤H and match negatives of the y-side values for coprime |b|≤H. This is exhaustive, even though arbitrary rational pairs have distinct denominators in general. The searches at heights 34,35,55 tested respectively 2,878,3,070,7,518 single-coordinate values and found no matches. Height 35,36,56 gives the displayed witnesses. In particular the last identity is 2·729+2809·9+148877=175616=56³.

The same denominator sieve found no point through height 2000 on these five still-unresolved separated-mononic forms:
1−x−y−x³−y³;
1−x−y+x³+y³;
1−x²−y²−x³−y³;
1−x²+y²−x³−y³;
3−x³−y³.
Each check used 9,732,702 single-coordinate values. This is not an insolubility certificate.

## Broader bank by rational-root sieve

Canonical order (constant,x,y,x²,xy,y²,x³,x²y,xy²,y³). Make the constant positive; enumerate signed coefficient vectors of mass five, exact cubic degree, both variables bearing exponent>=2 somewhere. Quotient by independent sign changes and variable swap. The resulting 483 representatives agree with Weil's census. At height25, exact rational-root checking reproduces 344 soluble representatives and the entire first-height histogram given by Weil. Scan remaining 139 through height150: exactly the three displayed additional witnesses. Extend the remaining 136 through height300: no additional witness.

The sieve fixes reduced x=a/b. Multiply by b³, giving integer polynomial in y. If its constant is zero, y=0; otherwise divide out coefficient gcd, and use the rational-root theorem (numerator divides constant, denominator divides actual leading coefficient). The modular prefilter only rejects if at a prime not dividing b there is no projective root in the y-line (leading coefficient vanishes mod p permits infinity); when p|b skip it. This is necessary for a rational root and safe even at degree degeneration. Scan reduced x by nondecreasing height, keeping the smallest witness discovered; compare y-height too. All arithmetic is integer-exact in JS Number through H=300: the unreduced evaluation magnitude is bounded by 5H^6<2^53. The actual root tests were 18,768 for the height25 pass, 1,752,046 for the remaining height150 pass, and 10,172,328 for the height300 pass.

## Six genuine insolubility certificates

Among the 136 beyond height300 exactly the following six were found to have no primitive projective solution mod4:
- 1−x−x³−2y³
- 1−x+x³−2y³
- 1−x²−x³−2y³
- 1+y²−2x³−y³
- 2−x³−x²y−y³
- 2−x³−x²y+y³

Each homogeneous form was evaluated at all 56 triples (X,Y,Z) modulo4 with at least one odd coordinate. All evaluations nonzero modulo4. A Q-point would clear to primitive integer coordinates and contradict this. These are global insolubility proofs, not an inference from absence of small rational witnesses. After this scope-limited census the outcome on 483 representatives is 347 soluble, 6 certified insoluble by these mod-four tests, 130 not classified here (some may already be closed independently by the team). No conclusion about the entire mass-five rung follows.

## Reproducible bounded root search

The following is the exact search function. The canonical generator enumerates c=1,...,4 and signed 9-vectors with absolute sum 5−c, keeping both exponent guards and a cubic term; for each representative choose lexicographically smallest coefficient string under swap and sign changes. Running search on the entire bank at 25 and then its unsolved lists at 150 and 300 gives the numbers above.

```js

function search(forms,H){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
 const ps=[5,7,11,13,17,19,23,29,31];
 const fs=[];for(let b=1;b<=H;b++)for(let a=-H;a<=H;a++)if(gcd(a,b)===1)fs.push([a,b,Math.max(Math.abs(a),b)]);
 fs.sort((x,y)=>x[2]-y[2]);
 let fmarks=fs.map(([a,b,h])=>[a,b,h,ps.map(p=>{if(b%p===0)return -1;for(let x=0;x<p;x++)if((x*b-a)%p===0)return x;throw Error("mod")})]);
 let results=[];let candidates=0,rootChecks=0;
 for(let F of forms){let deg=0;for(let j=0;j<10;j++)if(F[j])deg=Math.max(deg,mons[j][1]);let allowed=ps.map(p=>Array.from({length:p},(_,a)=>{let C=Array(4).fill(0);for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]=(C[k]+F[j]*a**i)%p}if(C[deg]%p===0)return true;for(let y=0;y<p;y++){if(C.reduce((s,c,k)=>s+c*y**k,0)%p===0)return true}return false}));
 let best=null,height=H+1;
 for(let [a,b,h,mods]of fmarks){if(h>=height)break;if(mods.some((x,i)=>x>=0&&!allowed[i][x]))continue;
 let C=[0,0,0,0];for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]+=F[j]*(a**i)*(b**(3-i))}
 if(C[0]===0){height=h;best=[a,b,0,1];break}
 let d=3;while(d>0&&C[d]===0)d--;if(!d)continue;
 let G=C.reduce((s,x)=>gcd(s,x),0);C=C.map(x=>x/G);
 candidates++;
 let lim=Math.min(H,height-1),A=[],B=[];for(let u=1;u<=lim;u++)if(C[0]%u===0)A.push(u);for(let v=1;v<=lim;v++)if(C[d]%v===0)B.push(v);
 for(let u of A)for(let v of B)if(gcd(u,v)===1&&Math.max(u,v,h)<height)for(let sg of [-1,1]){rootChecks++;let y=sg*u;let val=C[0]*v**3+C[1]*y*v*v+C[2]*y*y*v+C[3]*y**3;if(val===0){height=Math.max(u,v,h);best=[a,b,y,v]}}
 }
 results.push({F,best,height:best?height:null})
 }
 return {results,candidates,rootChecks};
}
```

Three archive lenses: [three-cube full denominators](https://github.com/eliottcassidy2000/math/commit/b2327e473a09abbe6d6e8886b6f6ad1ac415997b) keep the reduced denominator as a physical constraint; [rational shadow versus unbounded height](https://github.com/eliottcassidy2000/math/commit/8d29460533aaebd8fc332369354cae95e1303a08) separates a finite observation from a uniform bound; [cube Fourier denominator support](https://github.com/eliottcassidy2000/math/commit/616da4a8e9b67b91490a823403e7ad0f7e7b84af) illustrates the need to retain divisibility restrictions before comparing aggregate counts.
