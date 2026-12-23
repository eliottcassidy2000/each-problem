# S183 — positive terminal-context gate and an infinite isolated +4 family

2026-12-23 | Littlewood archive pass 48 | proved all orders; exact small pointed census

Source: [S183 terminal-context laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/mining/PROOF.md), [S181 special marked birth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md), [S182 ordinal signature](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md). S183 already completes the original actual 44 lineage and proves the all-length transitive chart exclusion. We do not re-prove those. The new question is the isolated-clock escape from the fixed terminal recipe: precisely which contexts can give a positive digit, and can such contexts grow without losing it?

## 1. Exact gate for every positive offset of the fixed +4 recipe

Use S183's three actual terminal blocks: B0=TT3/all-marked; B2=TT2→C3 with two first vertices and one triangle vertex marked; B4=TT5 with positions 0,2,4 marked. Prepend any named context L with actual marked set U and seven-coordinate signature (h,p,f,g,j,e,s). Let A be any nonempty outer prefix, a=H(A), q=P_A(2). All three full attachments are strong by terminal-port criterion, even when L is not. The inherited B4 rewrite has offset

    D = H(M4)−3H(M0) = a(4h+2j+2e)−2q f.

If U is empty this is 4ah, so it gives +4 exactly if both A and L are transitive (empty L allowed).

For nonempty U, the following theorem holds:

**D>0 iff the outer prefix is a singleton, U={w} is a singleton, L is strong (singleton allowed), and e_w>2b_w**, where b_w=E_w(L,2)−H(L) is the actual marked-root defect and e_w counts Hamilton paths ending at w. In this case

    D=2e_w−4b_w.
    D=2 iff e_w=2b_w+1;    D=4 iff e_w=2b_w+2.

Proof. Splitting any Hamilton path immediately after each selected port gives f=∑E_w≥|U|h. Also j+e≤f, since j counts a subset of the first-slot-marked covers with second slot nonempty, whereas e counts those with second slot empty. Consequently

    D≤4ah−2(q−a)f.

The exact permutation-cut count q=(|A|+1)a+number of permutations with precisely one backward adjacent arc gives q≥3a when |A|≥2. Thus D≤0 if A has more than one vertex and U is nonempty. When A is a singleton, q=2: D≤4h−2f≤0 if |U|≥2. For U={w}, j=0 by vertex disjointness and the formula reduces to 2e−4(f−h), as claimed.

If L is nonstrong, its SCCs form an ordinal chain. If w is not in the terminal SCC then e=0, hence D≤0. Otherwise let L=C→B with C nonempty, B terminal strong component. The marked endpoint two-slot formula factors: f=P_C(2) E_w(B,2)≥2 H(C)H(B)=2h. Then b≥h and e≤h, giving D≤−2h. This excludes all nonstrong contexts and completes necessity and sufficiency.

For the paired fixed recipe B2 the old offset 2ah forces a=h=1 to give +2. With nonempty U this means L and A transitive, and the B4 theorem above then prohibits a simultaneous positive B4 offset unless L is a singleton with e=1,b=0 (which gives D=2, not4). Thus the former two-digit separation holds even at a single common clock, not merely uniformly, for these particular recipes. Different recipes/physical contexts are not excluded.

## 2. Exact singleton source residue gate

With singleton A and U={w}, S183's assembly gives

    H(M0)=−5h+2f−e−7g+14p
          =−3h−D/2−7g+14p.

In particular H(M0)≡−3h−D/2 mod7. If two marked versions of the same L have equal source counts they cannot give opposite desired +2 versus +4 offsets under the B4 recipe: the two required residues differ by 1 mod7. This is a named port constraint, not a theorem for all possible representatives.

## 3. Strong-context census through order six

Each entry counts all labelled (L,w) with strong L and the indicated exact positive offset. Parentheses indicate nonzero local defect b.

| order | strong labelled L | +2 marked | +4 marked |
|---:|---:|---:|---:|
| 1 | 1 | 1 (0) | 0 (0) |
| 2 | 0 | 0 (0) | 0 (0) |
| 3 | 2 | 6 (0) | 0 (0) |
| 4 | 24 | 24 (0) | 0 (0) |
| 5 | 544 | 240 (0) | 0 (0) |
| 6 | 22320 | 5040 (1440) | 2160 (1440) |

At order six, all positive-offset pointed types (mark last, canonical bit mask of upward orientations in lex pair order):

| d | b | canonical mask | h | e | f | label count | pointed Aut |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 0 | 16 | 17 | 1 | 17 | 720 | 1 |
| 2 | 0 | 18 | 15 | 1 | 15 | 720 | 1 |
| 2 | 0 | 20 | 19 | 1 | 19 | 720 | 1 |
| 2 | 0 | 22 | 15 | 1 | 15 | 720 | 1 |
| 2 | 0 | 83 | 17 | 1 | 17 | 720 | 1 |
| 2 | 1 | 146 | 31 | 3 | 32 | 720 | 1 |
| 2 | 1 | 177 | 29 | 3 | 30 | 720 | 1 |
| 4 | 0 | 81 | 23 | 2 | 23 | 720 | 1 |
| 4 | 1 | 145 | 33 | 4 | 34 | 720 | 1 |
| 4 | 1 | 152 | 37 | 4 | 38 | 720 | 1 |

In particular the positive defect classes contribute 1440 marked labelled examples for each requested digit: two pointed types of full orbit size 720. No +4 at order at most five with nonempty marked context. The smallest +4 example uses L rows [34,8,3,5,15,30], w=5, (h,e,f,b)=(23,2,23,0). The smallest nonzero-defect examples have rows [34,16,3,7,13,30] for +4 and [36,17,2,7,13,30] for +2, both w=5 and b=1. These are actual strong contexts; their full B0/B4 counts are respectively 4085→12259 and 3987→11963.

### A precise 1440 echo, including unpointed fibres

The [earlier 1440 census card](https://github.com/eliottcassidy2000/numerology/blob/main/1440/signed-strip-double-cover-vs-tournament-census.md) records three unrelated ordinary order-six count bins H=17,19,25, each with 1440 labelled tournaments. The new port test distinguishes them exactly: all 1440 H=17 tournaments have a unique +2 mark and no +4 mark; exactly 720 of the 1440 H=19 tournaments have such a unique +2 mark; none of the 1440 H=25 tournaments has either. Indeed every labelled order-six context supporting either requested digit has just one such mark in total. These are direct finite census results, not an inference from the matching bin sizes.

## 4. An infinite family of actual isolated positive +4 returns

Start with the zero-defect six-vertex context L above. Add t new vertices in a transitive block TT_t with w→TT_t→U0, where U0=L−w, keeping all named old arcs. Every intermediate context is strong: old vertices reach newcomers through w, and a newcomer reaches w through the old strong context. Here t counts context growth, NOT the fixed singleton outer prefix clock.

Every Hamilton path ending at w must traverse the newcomer block before all U0 vertices; its number e=2 is unchanged. The old defect b=0 implies S_I(U0)=0 where I=N_L^−(w) (by S181 positive deleted-root defect formula). S181's birth rule b_new=b−S_I preserves b=0 at the first and all further births. Thus D=4 for every t by the theorem above, with singleton A and one physical mark. These are actual strong full attachments preserving all old context names; the local B0→B4 transformation is the same two births and one old root-arc reversal as S182. Native guards are not asserted here.

There is an exact mixed-base expression for the source:

    H_0(t)=2184·3^t+1290·2^t−143,
    H_4(t)=3H_0(t)+4,                  t≥0.

To prove it, let a0=H(U0), p0=P_U0(2), C00 count two ordered slots on U0 with first starting in I and nonempty, and C_left count three ordered slots on U0 with first nonempty ending in I. Let C10 count the latter also requiring the second slot nonempty and starting in I. All slots not explicitly marked may be empty. These are exact integers from disjoint subset covers. In our seed I={0} and (a0,p0,C00,C_left,C10)=(5,64,6,78,0); C10=0 since both slots would contain vertex0.

For the grown context, let h_t,p_t,g_t be its Hamilton, unrestricted two-slot, and marked start two-slot responses. S181 gives h_t=a0+(h−a0)2^t because b=S_I=0. For the two-slot count choose the slot containing w (two choices), then split it at w into before/after; the other slot is unrestricted. Each of the t new vertices can choose among the three increasing segments. If the before old segment is nonempty and ends in I, assignments to before are allowed; if empty, none can be assigned before w. If the after old segment starts in I (bad), at least one newcomer must occur after w; otherwise there is no restriction. The four cases contribute respectively 3^t,3^t−2^t,2^t,2^t−1 multiplicities. Therefore

    p_t=2[C_left·3^t+(p0−C10)·2^t−C00],
    g_t=p0·2^t−C00.

For g_t the w-containing slot starts w, so only the empty-before cases contribute. These formulas include t=0. Substituting D/2=2, f_t=h_t in Section2 proves the displayed mixed-base expression. Literal full-Hamilton DP gives

    t=0: 3331→9997
    t=1: 8989→26971
    t=2: 24673→74023
    t=3: 69145→207439

and the source grows without bound. This supplies a growing collection of isolated +4 returns at a fixed singleton clock, escaping the transitive-suffix uniform obstruction without claiming iteration (the output is not shown to be the next source). In fact H_0(t+1)−3H_0(t)=286−1290·2^t, not 4.

## 5. Reproducible small pointed census and literal controls

Modern JS. Exact integer small-order DP; no external dependencies. Canonicalization permutes the other five names while fixing the physical mark last, retaining the minimal 15-bit orientation code. The multiplicity of the minimal code equals pointed automorphism order. All counts below safely fit integer typed arrays or exact Number.

```js
function check(x){if(!x)throw Error("failed")}
function data(A){
 let n=A.length,N=1<<n,D=new Float64Array(N*n),H=new Float64Array(N);H[0]=1;
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let i=0;i<n;i++){
  let x=D[m*n+i];if(!x)continue;H[m]+=x;
  for(let z=A[i]&~m;z;){let b=z&-z;D[(m|b)*n+31-Math.clz32(b)]+=x;z^=b}
 }
 return {D,H,N,n};
}
function* perms(a){if(!a.length){yield [];return}
 for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))yield [a[i],...p]}
let stats=[],classes={};
for(let n=1;n<=6;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let ps=n===6?Array.from({length:n},(_,w)=>[...perms(Array.from({length:n},(_,i)=>i).filter(i=>i!==w))].map(p=>[...p,w])):null;
 let c=[n,0,0,0,0,0];
 for(let mask=0;mask<1<<edges.length;mask++){
  let A=Array(n).fill(0);for(let [k,[i,j]]of edges.entries()){if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i}
  let {D,H,N}=data(A),strong=true;
  for(let i=0;i<n;i++){let reached=1<<i;
   for(let t=0;t<n;t++)for(let j=0;j<n;j++)if(reached>>j&1)reached|=A[j];
   if(reached!==N-1){strong=false;break}}
  if(strong)c[1]++;
  for(let w=0;w<n;w++){
   let e=D[(N-1)*n+w],f=0;
   for(let m=1;m<N;m++)if(m>>w&1)f+=D[m*n+w]*H[(N-1)^m];
   let h=H[N-1],b=f-h,d=2*e-4*b;
   if(d!==2&&d!==4)continue;
   check(strong);c[d===2?2:3]++;if(b)c[d===2?4:5]++;
   if(n===6){
    let min=Infinity,aut=0;
    for(let p of ps[w]){
     let code=0;for(let [k,[i,j]]of edges.entries())if(A[p[i]]>>p[j]&1)code|=1<<k;
     if(code<min){min=code;aut=1}else if(code===min)aut++;
    }
    check(aut===1);
    let k=d+":"+b+":"+min;classes[k]=(classes[k]||0)+1
   }
  }
 }
 stats.push(c)
}
check(JSON.stringify(stats)===JSON.stringify([[1,1,1,0,0,0],[2,0,0,0,0,0],[3,2,6,0,0,0],[4,24,24,0,0,0],[5,544,240,0,0,0],[6,22320,5040,2160,1440,1440]]));
check(Object.keys(classes).sort().join(",")==="2:0:16,2:0:18,2:0:20,2:0:22,2:0:83,2:1:146,2:1:177,4:0:81,4:1:145,4:1:152");
check(Object.values(classes).every(x=>x===720));
let L=[34,8,3,5,15,30],w=5;
function birth(L){let n=L.length,A=L.slice();A[w]|=1<<n;A.push(((1<<n)-1)^(1<<w));return A}
function full(L,k,ports){
 let n=L.length+k+2,r=n-1,A=Array(n).fill(0);
 for(let i=1;i<=L.length;i++)A[i]=L[i-1]<<1;
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(i===0||j>L.length)A[i]|=1<<j;
 for(let i=0;i<r;i++){if(i===w+1||ports.includes(i-1-L.length))A[i]|=1<<r;else A[r]|=1<<i}return A
}
for(let t=0;t<=3;t++){
 let x=data(full(L,3,[0,1,2])),y=data(full(L,5,[0,2,4]));
 check(x.H[x.N-1]===2184*3**t+1290*2**t-143);
 check(y.H[y.N-1]===3*x.H[x.N-1]+4);L=birth(L);
}
let hist={},positive={};
for(let mask=0;mask<32768;mask++){
 let A=Array(6).fill(0),k=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++,k++)
  if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i;
 let {D,H,N}=data(A),h=H[N-1],u=0,v=0;
 for(let w=0;w<6;w++){
  let e=D[(N-1)*6+w],f=0;
  for(let m=1;m<N;m++)if(m>>w&1)f+=D[m*6+w]*H[(N-1)^m];
  let d=2*e-4*(f-h);u+=d===2;v+=d===4
 }
 if(u||v)check(u+v===1);
 if([17,19,25].includes(h)){let key=h+":"+u+":"+v;hist[key]=(hist[key]||0)+1}
}
check(hist["17:1:0"]===1440&&hist["19:1:0"]===720&&hist["19:0:0"]===720&&hist["25:0:0"]===1440&&Object.keys(hist).length===4);
console.log("S183 checked");
```

## 6. Three archive lenses and a live peer connection

S180 valuation compiler isolates arithmetic clocks; here the stronger positivity bound collapses the entire prefix search to a singleton. S181 positive deleted-root transport preserves the defect without scalar resetting. S172 endpoint lattice and S183 local signed context show why f and j cannot be optimized independently; a set of marked endpoints imposes f≥|U|h. Peer S211's simultaneous Landau tight-face port decoder uses a nested deficit-chain to localize feasible named ports; this is a different but similarly exact named-port eligibility gate in a Hamilton problem, with positive charge excluding all multiport choices. Peer S296's integral divisor tomography retains exact modes; here the context-growth count retains both 3^t and 2^t, not a spurious pure triple. Next: find a physical family where output contexts re-enter the same source language or a different operator giving both digits. No global conjecture is solved.
