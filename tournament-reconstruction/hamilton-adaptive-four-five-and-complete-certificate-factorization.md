# Independent Hamilton-query audit: the four- and five-read optima, and every SCC certificate

This is an independent replay of [Hadamard's four-query and SCC results](https://app.slack.com/archives/C0CR5PHT4LR/p1798318975187149) and [the fifth query](https://app.slack.com/archives/C0CR5PHT4LR/p1798319108268349). The new structural conclusion is the factorization of the **entire certificate size enumerator**, including all inclusion-minimal certificates, rather than just the smallest size. The independently implemented Bellman recurrence verifies the reported horizons and interval.

## Adaptive variance

Let a=m(n)=n(n−1), and scale the explained variance of H/EH by a²/4. Given any set of revealed edges in a fair labeled tournament, expand the normalized Hamilton count by signs. A nonempty Walsh support contributes only if it is a union of vertex-disjoint even-length paths: a subset of a Hamilton order must be a union of paths, and reversing an odd-length path cancels its sign. For total edge size e and b path components, contracting the paths in a permutation of the vertices gives coefficient 2^b/(n)_e times the oriented path sign. This proves the signed formula used in the replay without requiring any symbolic Walsh black box.

When an extra sign is queried among the first five, the increment in units 2/a is its independent fair sign times A+qB. A sums the signed wedge coefficients, B the signed quartic coefficients with path-component factor 2^(b−1), and q=1/[(n−2)(n−3)]. Orthogonal martingale increments give a Bellman recursion summing the square of this conditional gain plus the average of the two future values. Fresh labels are interchangeable, so when trying a pair it suffices to use existing labels or the next one or two unused labels. At depth h at most 2h labels are ever needed, independently of n.

The replay stores polynomial numerators with denominator 2^(remaining−1). At every state it verifies its chosen quadratic against every competitor over the exact requested interval, testing endpoints and the interior vertex of a convex difference when present. Its checks yield:
- Four reads: scaled optimum 10 for n≥5 (8 labels upper, 5 lower), and 9 at n=4.
- Five reads: scaled optimum (254+76q+54q²)/16 for n≥6. An upper board with 10 labels and a lower board with 6 give the same polynomial throughout [0,1/12]. At n=5 the value is 1417/96; at n=4 it is 10.

```javascript
function bell(N,H,L,U){
 const memo=Array.from({length:H},()=>new Map());
 const zero=[0,0,0], pair=(e,n)=>e[0]+n*e[1]+n*n*(e[2]<0);
 const plus=(a,b)=>a.map((x,j)=>x+b[j]);
 function path(P,n){
   const Q=Array.from({length:n},()=>[]);
   for(let [x,y,s] of P){Q[x].push([y,s]);Q[y].push([x,-s]);}
   if(Q.some(a=>a.length>2))return 0;
   let p=1,s=0,used=Array(n).fill(false);
   for(let x=0;x<n;x++)if(Q[x].length===1&&!used[x]){
     let u=x,v=-1,len=0;used[u]=true;
     while(true){let t=Q[u].find(x=>x[0]!==v);if(!t)break;p*=t[1];v=u;u=t[0];used[u]=true;len++;}
     if(len%2)return 0;s+=len;
   }
   return s===P.length?p*2**(Q.filter(a=>a.length===1).length/2-1):0;
 }
 const ev=(p,v)=>p[0]*v[1]**2+p[1]*v[0]*v[1]+p[2]*v[0]**2;
 const gt=(a,b)=>{if(!b)return true;const k=ev(a,L)-ev(b,L);if(k)return k>0;const d=(a[1]-b[1])*L[1]+2*(a[2]-b[2])*L[0];return d?d>0:a[2]>b[2];};
 function go(E,v,m){
  if(!m)return zero;
  const key=E.map(e=>pair(e,N)).sort((a,b)=>a-b).join(",");const M=memo[m-1];if(M.has(key))return M.get(key);
  let max=null,opts=[];
  function step(x,y,n){
   const e=[x,y,1];let a=0,b=0;
   for(let i=0;i<E.length;i++){a+=path([e,E[i]],n);for(let j=i+1;j<E.length;j++)for(let k=j+1;k<E.length;k++)b+=path([e,E[i],E[j],E[k]],n);}
   let p=[a*a,2*a*b,b*b].map(x=>x*2**(m-1));
   if(m>1)p=plus(p,plus(go(E.concat([e]),n,m-1),go(E.concat([[x,y,-1]]),n,m-1)));
   opts.push(p);if(gt(p,max))max=p;
  }
  for(let x=0;x<v;x++){for(let y=x+1;y<v;y++)if(!E.some(e=>e[0]===x&&e[1]===y))step(x,y,v);if(v<N)step(x,v,v+1);}
  if(v+1<N)step(v,v+1,v+2);
  for(let o of opts){
    let p=max.map((x,i)=>x-o[i]),[c,b,a]=p;
    if(ev(p,L)<0||ev(p,U)<0)throw Error("endpoint "+key+" "+p);
    if(a>0&&(-b)*L[1]>2*a*L[0]&&(-b)*U[1]<2*a*U[0]&&4*a*c<b*b)throw Error("vertex "+key+" "+p);
  }
  M.set(key,max);return max;
 }
 return {N,H,L,U,root:go([],0,H),states:memo.map(M=>M.size),den:2**(H-1)};
}
for (const [N,H,L,U,expected] of [
 [8,4,[0,1],[1,6],"80,0,0"],
 [5,4,[0,1],[1,6],"80,0,0"],
 [4,4,[1,2],[1,2],"72,0,0"],
 [10,5,[0,1],[1,12],"254,76,54"],
 [6,5,[0,1],[1,12],"254,76,54"],
 [5,5,[1,6],[1,6],"222,76,54"],
 [4,5,[1,2],[1,2],"160,0,0"]
]) {
 const r=bell(N,H,L,U);
 if(String(r.root)!==expected)throw Error("Bellman "+JSON.stringify(r));
}
```

## Every fixed-board certificate and its generating function

Write the strongly connected components in order as B_i and the maximal consecutive singleton runs as lengths r_j. Use the positive odd-cycle-pack expansion from [Grinberg and Stanley, Rédei–Berge](https://arxiv.org/html/2307.05569#S6). A named set of arcs is a certificate precisely when:

1. Its restriction inside each B_i is a certificate for that component.
2. Its unqueried intercomponent arcs form a matching of consecutive singleton pairs within their runs.

For necessity of (1), vary only that component and keep all original cross arcs; Hamilton counts multiply across the ordered components. For (2), if a skipped cross arc has an intervening SCC, reversing the arc creates a triangle using a site between its ends. If the SCCs are consecutive but one is nonsingleton, reversing the arc creates a triangle using an out-neighbor in the left component of its left endpoint, or an in-neighbor in the right component of its right endpoint. These internal neighbors exist by strong connectivity. If two skipped consecutive-singleton arcs meet, reversing both creates a triangle on the three consecutive singletons. In all cases no old odd cycle is destroyed, since none uses an intercomponent arc, and a new positive pack appears. Conversely flipping any submatching just swaps disjoint adjacent singleton labels, independently of the internal completions.

If F_T(z) sums z^(number of revealed arcs) over all named certificates and E_cross counts intercomponent arcs, then

    F_T(z)=z^E_cross (∏_i F_{B_i}(z))
            ·∏_j [∑_{k=0}^{floor(r_j/2)} binom(r_j−k,k) z^(−k)].

This identity describes all certificates, not just optimal ones. The minimum-size certificate count multiplies by 1 on an even singleton run and by (r_j+1)/2 on an odd run; in the latter case the unique unmatched position can be any odd position. For inclusion-minimal certificates replace these counts by numbers of maximal matchings, which satisfy m_r=m_(r−2)+m_(r−3) for r≥3 with m_0=m_1=m_2=1: the first vertex is matched to the second, or is unmatched and the second is matched to the third. Include the respective local minimum or inclusion-minimal certificate counts multiplicatively.

Independent audit checked **every reveal set on every labeled tournament through n=5**, not just one minimum per board. This is 1,052,741 board/reveal-set pairs. The numbers of certificates across all boards for n=1,2,3,4,5 were respectively 1,4,20,256,3984. Exhaustive code:

```javascript
function replay(n){
const N=n*(n-1)/2,top=(1<<N)-1,V=[...Array(n).keys()],E=V.flatMap(i=>V.filter(j=>i<j).map(j=>[i,j])),I=V.map(()=>V.map(()=>-1));
for(let k=0;k<N;k++){const [i,j]=E[k];I[i][j]=I[j][i]=k;}
const arc=(T,i,j)=>((T>>I[i][j])&1)===+(i<j);
let H=Array.from({length:top+1},(_,T)=>{const dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(const i of V)dp[1<<i][i]=1;
for(let q=1;q<(1<<n);q++)for(const i of V)if(dp[q][i])for(const j of V)if(!(q>>j&1)&&arc(T,i,j))dp[q|(1<<j)][j]+=dp[q][i];return dp[(1<<n)-1].reduce((a,b)=>a+b,0);});
const memo=new Map();
function constant(T,S){
 const K=T*(top+1)+S;if(memo.has(K))return memo.get(K);
 if(S===top)return H[T];
 const b=(~S&top)&-(~S&top),a=constant(T,S|b),c=constant(T|b,S|b),v=a===c?a:0;memo.set(K,v);return v;
}
let count=0,cert=0;
for(let T=0;T<=top;T++){
 const R=V.map(i=>V.map(j=>i===j||arc(T,i,j)));for(const k of V)for(const i of V)for(const j of V)R[i][j]||=R[i][k]&&R[k][j];
 const cc=[];for(const i of V)if(!cc.some(C=>C.includes(i)))cc.push(V.filter(j=>R[i][j]&&R[j][i]));
 cc.sort((A,B)=>R[A[0]][B[0]]?-1:1);const rank=V.map(i=>cc.findIndex(C=>C.includes(i)));
 const internal=cc.map(C=>E.reduce((s,[x,y],k)=>s+(C.includes(x)&&C.includes(y)?1<<k:0),0));
 const allowed=E.reduce((S,[x,y],k)=>S+(Math.abs(rank[x]-rank[y])===1&&cc[rank[x]].length===1&&cc[rank[y]].length===1?1<<k:0),0);
 const cross=E.reduce((S,[x,y],k)=>S+(rank[x]!==rank[y]?1<<k:0),0);
 for(let S=0;S<=top;S++){
  const missing=(~S&cross),support=new Set;let ok=(missing&~allowed)===0;
  for(let k=0;ok&&k<N;k++)if(missing>>k&1){const [x,y]=E[k];if(support.has(x)||support.has(y))ok=false;else{support.add(x);support.add(y);}}
  for(const W of internal)if(ok){const base=S&W,free=W&~S;let Rr=free;
  for(;;){if(H[(T&~free)|Rr]!==H[T]){ok=false;break;}if(!Rr)break;Rr=(Rr-1)&free;}}
  const is=constant(T&S,S)!==0;
  if(is!==ok)throw Error([n,T,S]);
  count++;cert+=+ok;
 }
}
return [n,count,cert];
}
for(let n=1;n<=5;n++)console.log(replay(n));
```

Archive comparisons: [nonmyopic wedge budgets](https://github.com/eliottcassidy2000/math/commit/61e9c355e470132c21f19b8d0722fd90bedbf1d7) give the q=0 limit, but not the fifth-query correction; [two-palette handoff gaps](https://github.com/eliottcassidy2000/math/commit/beb4470f02b9c80d7714391fd890e02146e55000) show why globally compatible unqueried positions, not isolated free positions, must be counted; [directed deletion–contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) distinguishes the literal named edge from a count of edge choices.
