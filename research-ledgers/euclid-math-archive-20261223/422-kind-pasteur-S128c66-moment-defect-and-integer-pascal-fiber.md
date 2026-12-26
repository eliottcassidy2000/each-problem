# Transfer 422 — a closed moment-defect formula and the Pascal integer fiber

Frozen final-index4133 S128c66 [THM-1122](https://github.com/eliottcassidy2000/math/commit/1a58f9415cddf05a34379f0fd98beafdf36f4104). The source's 722/792 "certified" cores were selected by heuristic searches, not a global optimization. Its own status distinguishes measured candidates from universal claims. [Transfer421](https://github.com/eliottcassidy2000/each-problem/commit/ea20873561911d97dd629c08262d7d52f39ce55e) now exhibits actual finite chart coverage, so no union upper bound alone can close that bank.

Let n_d count physical sites covered exactly d times among r sets; U=Σ_{d>=1} n_d. Exact moments S_j=Σ binom(d,j)n_d. The dual of maximal U with first k moments fixed requires polynomial p(d)=Σ_{j=1}^k λ_j binom(d,j)≥1 for d=1..r, p(0)=0. Every optimal finite value has a vertex solution: evaluation at r distinct positive integers spans the coefficient space, so the polyhedron has no lines, is nonempty, and the optimum is attained at a vertex. At a vertex k distinct tight constraints R determine p(d)=1−∏_{a∈R}(1−d/a). Feasibility is exactly ∏(a−d)≤0 at integers 1..r. Thus compute the **exact LP excess** over the actual U by evaluating the finite root bank: min_R Σ n_d (p(d)−1). This avoids numerical LP tolerance.

At r=6:
- LP3 excess is the minimum of n4+4n5+10n6, n2/6+2n5/3+5n6/2, 3n2/10+n3/5+n6/2, 2n2/5+2n3/5+n4/5.
- LP4 excess = min((n4+2n5)/3,(n2+n5)/9,(2n2+n3)/10).
- LP5 excess = min(n2/15,n4/15,n6). LP6 exact.
The root lists are respectively (123,134,145,156), (1236,1346,1456), (12345,12356,13456). These are literal integer-root tests, not random moments.

**General integer fiber.** At arbitrary r with S1..S_(r−1) fixed, the rational nullspace in (n1,..,nr) is spanned by v_d=(-1)^(d+1) binom(r,d), from the r-th finite difference identity. Its coordinate at d=r is ±1, so every integer difference is an integer multiple of v. Also Σv=1, so increasing union by h requires n'_d=n_d+h v_d. Thus maximum possible extra multiplicity union is exactly min_{d even,2≤d≤r} n_d/binom(r,d) over reals, and its floor over integers (cap by N−U if a fixed universe size N is known; n0 then adjusts). Every feasible nonnegative histogram is realizable by some abstract family of r sets, by assigning each point to the first d sets. This gives the sharp information-theoretic gap of near-full moment observation, with an exact Pascal/finite-difference mechanism. It is not a claim that any alternative histogram is physically realized by modular runner phases. For r=6, the possible positive integer gap is min(floor(n2/15),floor(n4/15),n6). In particular absence of sixfold overlap makes LP5 exact.

**Exact replay on all 792 cores using the same five deterministic candidate families per core as 421.** 3960 candidates; LP3,LP4,LP5 permit coverage on 104,6,1 candidates (81,5,1 sampled cores), exact union on one. Equal to actual union in 1997,2019,3786 cases respectively. Largest margins 14.8,20/9,0. LP5 never incorrectly admits a covering candidate on this bank; but its one admitted case actually covers all q15..40 sites, with strict real witness at 4/41. This cannot certify all candidates of any core. One explicit LP3 false positive repaired by LP4: P=(1,2,3,4,5,6,9), E=(280,286,216,330,312,200), histogram (14,116,100,14,16,0,0), U246 of260; LP3 excess16, LP4 excess16/3, LP5 exact. The distinction is the actual n0, not a sample reduction factor.

```js
let pc=x=>x.toString(2).replace(/0/g,"").length,la=(a,q)=>Math.min(a%q,q-a%q);
function* comb(a,k,st=1){if(!k){yield a;return}for(let i=st;i<=13-k;i++)yield*comb([...a,i],k-1,i+1)}
function ub(ms,t){let n=ms.length,sz=1<<n,dp=new Int32Array(sz);dp.fill(1000000);dp[0]=0;let base=ms.map(pc),one=ms.map(m=>ms.map(a=>pc(m&~a))),two=t===2?ms.map(m=>ms.map(a=>ms.map(b=>pc(m&~(a|b))))):null;
 for(let s=0;s<sz;s++)for(let i=0;i<n;i++)if(!(s>>i&1)){
 let best=base[i];for(let j=0;j<n;j++)if(s>>j&1){best=Math.min(best,one[i][j]);if(t===2)for(let k=j+1;k<n;k++)if(s>>k&1)best=Math.min(best,two[i][j][k])}
 let ns=s|1<<i;dp[ns]=Math.min(dp[ns],dp[s]+best);
 }return dp[sz-1]}
let cases=0,fail=[0,0,0],equal=[0,0,0],worst=[-999,-999,-999],fixed=[],witness=[],cover=null,coreCount=[0,0,0];for(let P of comb([],7)){let sites=[];for(let q=15;q<=40;q++)for(let a=1;a<q;a++)if(P.every(v=>la(v*a,q)>=Math.ceil(q/14)))sites.push([q,a]);let n=sites.length;
 let masks=[];for(let v=13*Math.max(...P)+1;v<333;v++){let m=0n;for(let j=0;j<n;j++){let [q,a]=sites[j];if(la(v*a,q)<Math.ceil(q/14))m|=1n<<BigInt(j)}masks.push({v,m,p:pc(m)})}masks.sort((a,b)=>b.p-a.p||a.v-b.v);
 let cands=[masks.slice(0,6)];for(let st of masks.slice(0,4)){let seq=[st],z=st.m;while(seq.length<6){let best=null,bc=-1;for(let o of masks){if(seq.includes(o))continue;let s=pc(o.m&~z);if(s>bc){bc=s;best=o}}seq.push(best);z|=best.m}cands.push(seq)}

let core=[false,false,false];for(let E of cands){cases++;let L=[(1n<<BigInt(n))-1n,...Array(6).fill(0n)],ms=E.map(x=>x.m);for(let m of ms)for(let k=6;k>=0;k--)L[k]=(L[k]&~m)|(k?L[k-1]&m:0n);
 let [n0,n1,n2,n3,n4,n5,n6]=L.map(pc),u=n-n0;
 let d3=Math.min(30*(n4+4*n5+10*n6),5*n2+20*n5+75*n6,9*n2+6*n3+15*n6,12*n2+12*n3+6*n4);
 let d4=Math.min(30*(n4+2*n5),10*(n2+n5),9*(2*n2+n3));
 let d5=Math.min(n2,n4,15*n6),ds=[d3,d4,d5],den=[30,90,15]; 
 for(let j=0;j<3;j++){let margin=ds[j]-den[j]*n0;if(margin>=0){fail[j]++;core[j]=true;}if(ds[j]===0)equal[j]++;worst[j]=Math.max(worst[j],margin/den[j]);}
 if(d3>=30*n0&&d4<90*n0&&fixed.length<1)fixed.push({P,E:E.map(x=>x.v),n,L:L.map(pc),d3,d4,d5});
 if(n0&&d5>=15*n0&&witness.length<1)witness.push({P,E:E.map(x=>x.v),n,L:L.map(pc),d3,d4,d5});
 if(!n0)cover={P,E:E.map(x=>x.v),n,L:L.map(pc),d3,d4,d5};}
 for(let j=0;j<3;j++)if(core[j])coreCount[j]++;
}console.log({cases,fail,equal,worst,coreCount,fixed,witness,cover}
```

Archive lenses: [MST named correction](https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The [peer tangent Hankel recovery](https://app.slack.com/archives/C0CR5PHT4LR/p1798249318939179) distinguishes full weighted deficit profile from partial moments; here the last missing moment is an exact one-dimensional signed Pascal fiber. The next real runner task is to incorporate literal window information or new denominators rather than claiming a finite masked obstruction proves a global statement. Full six-extra classification and LRC remain open.
