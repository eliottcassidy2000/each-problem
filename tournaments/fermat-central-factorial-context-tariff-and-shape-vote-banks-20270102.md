# Central factorial tariffs for unmarked tournament substitutions, and sharp named voting banks

2027-01-02. Actual [archive 7098/base2396](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_pentagon_run_factorial_20261208) README and verify.cjs read in full. This strengthens its excursion factorial and mod-four substitution obstruction. No proof of the full Chan–Pak conjecture.

## 1. Central factorial divisibility of run differences

For a tournament T with n>=2 vertices let c_j(T) count ordered covers by j nonempty directed paths, and let P_T(q) count q named slots allowing empty paths. Thus P_T(q)=sum_j binom(q,j)c_j(T), and H(T)=c_1(T)=P_T(1). Specializing the power sums in [Grinberg–Stanley Theorem 1.38](https://arxiv.org/html/2307.05569#Thmtheorem1.38) to q yields the odd-cycle packing expression: a packing of disjoint nontrivial odd cycles contributes 2 per cycle, q per cycle and q per unused vertex. It follows that P_T is an integer polynomial, monic of degree n, with all its exponents positive and congruent to n mod2, and all nonleading coefficients even.

Suppose T,T' have the same order parity, and c_j(T)=c_j(T') for all 1<=j<r (r>=2). Write D=P_T-P_T'. The first r-1 evaluations agree, and the common parity supplies matching negative roots. If n is odd then D is divisible in Z[q] by the monic central factorial
    F_r(q)=q * product_{j=1}^{r-1}(q²-j²).
For even n the extra root at zero gives qF_r(q). This divisibility holds over the INTEGERS, because these monic factors have disjoint roots except for the forced multiplicity at 0. If T,T' also have equal order, the leading monic terms cancel and all remaining coefficients are even, so the same statement holds for D/2.

The exact fixed divisor of F_r is (2r-1)!:
    F_r(q)=(2r-1)! binom(q+r-1,2r-1).
This is valid at all integer q, including negative q by polynomial evaluation. For qF_r the exact fixed divisor is r(2r-1)!:
    q binom(q+r-1,2r-1)
      = r [binom(q+r,2r)+binom(q+r-1,2r)].
Both divisors are attained at q=r. Taking integer forward differences at zero proves that every Delta c_j, not only Delta c_r, is divisible by the corresponding fixed divisor. Let
    K_r=(2r-1)! for odd order, r(2r-1)! for even order.
At equal order replace K_r by 2K_r.

For completeness, independent of equality of orders, the archive's mod-four condition still applies. At odd q every packing has q-power congruent to q^n mod4, and at even q each summand is a multiple of four: in the only possible exponent-one case it has a nontrivial odd cycle and factor 2. As H agrees and parity agrees, all D(q) are multiples of four. Thus the full uniform divisor established here is lcm(4,K_r), or lcm(4,2K_r) at equal order. The central-factorial part is sharp for unrestricted parity-correct integer polynomials with the stated roots (and even coefficients when required); actual tournaments may impose additional constraints.

## 2. Excursion multiplication

For any uniform one-hole exterior context C[-], use the exact source identity H(C[T])=sum a_j c_j(T). Its j-1 nonempty excursions can permute freely, so (j-1)! divides a_j. Consequently every such replacement preserving the first r-1 runs has

    Delta H(C) divisible by (r-1)! * lcm(4,K_r),

and at equal order by (r-1)! * lcm(4,2K_r).

This strictly strengthens the archive's 4(r-1)! tariff at r>=3 and usually already at r=2. At equal order the r=2 odd/even divisors are 12/24; r=3 they are 480/1440; r=4 they are 60,480/241,920. The source's triangular context with exactly r-1 possible disjoint excursions and a_r=(r-1)! reads the central first difference without higher runs. In particular the sharp context gap is not merely a formal polynomial value in the following literal examples.

A further degree consequence: at equal n the difference polynomial has degree at most n-2. If odd n<2r+1 or even n<2r+2, matching the first r-1 run counts forces D=0, hence identical ALL unmarked context counts.

## 3. Sharp actual tournament pairs

All row masks below use bit j for outgoing comparisons to vertex j. At r=2 there are equal-order pairs attaining the odd and even divisors, and at r=3 the even-order divisor is attained too:

- n5: [24,17,3,6,12] versus [16,9,3,5,14], c vectors (15,90,210,240,120) versus (15,78,198,240,120). H matched; Delta c2=12. The r=2 triangular reader gives 135 versus 123.
- n6: [34,8,3,5,15,30] versus [48,1,3,7,14,30], c vectors (23,226,900,1800,1800,720) versus (23,250,972,1848,1800,720). Delta c2=-24; reader 295 versus 319.
- n8: [128,129,27,51,99,71,15,124] versus [4,21,208,39,105,71,139,59], c vectors (345,4950,28620,92040,180000,213120,141120,40320) versus (345,4950,29340,94920,183600,214560,141120,40320). First two run reads tie exactly, Delta c3=-720, and the r=3 reader gives 109845 versus 111285, gap -1440.

The last pair was found in the complete 6880-row [order-eight atlas](https://github.com/eliottcassidy2000/math/blob/e42efb712986613af94481e9f57253f1f6bef4b7/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/n8_classes.csv). Every supplied H checked against literal subset DP. Exact labeled n<=6 checks and the atlas establish the finite witnesses, though their sharpness follows directly from the theorem and the displayed counts. No census at n>8 claimed.

## 4. HN §24 Shapes: exact cost of retaining every named posting

Full personal EOF read of [Shapes](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/shapes.tex). The paper's trim operation keeps precisely the Chords lying in some compatible assignment, retaining each posting identity. For an abstract trimmed path Poly, form a poset on the individual surviving Chords: e<f if e precedes f in layer order and a compatible directed segment connects their endpoints. Parallel named edges at the same layer are incomparable.

Every full assignment is a chain, so any bank voting all surviving Chords needs at least the width of this poset. Conversely each chain can extend to one full assignment by concatenating the connecting segments plus a prefix and suffix (each Chord is live). A chain cover of size width exists by Dilworth's theorem. Hence the **exact minimum full assignment vote bank size is the width**, computable by ordinary bipartite matching, with duplicate posting identities retained. This is a stronger compression than merely selecting one successful assignment per square, which the source appropriately warns against.

For a cycle an unrestricted integral circulation is NOT an adequate relaxation for one-turn votes. Here is an explicit three-layer abstract example with values 0,1,2 in each layer, arcs encoded by row bitmasks in order:
    A->B: [4,6,7]
    B->C: [1,3,6]
    C->A: [6,3,4].
All arcs are live. There are exactly seven one-turn assignments, shown as (A,B,C):
    (0,2,1),(1,1,0),(1,1,1),(1,2,1),(2,0,0),(2,1,0),(2,2,2).
Each has a private named Chord (respectively A0B2,C0A1,B1C1,A1B2,A2B0,A2B1,A2B2), so seven votes are necessary and sufficient.

Yet three directed TWO-turn loops cover every arc:
    A0 B2 C2 A2 B1 C1 A0
    A1 B1 C0 A2 B2 C1 A1
    A1 B2 C2 A2 B0 C0 A1.
They give an integral circulation with total winding six. Since A->B has six distinct arcs, winding at least six is necessary for any circulation; thus this relaxed optimum is six, strictly smaller than seven. To obtain a four-layer abstract Poly, subdivide every last-layer arc with its own unique intermediate value: neither the one-turn votes nor the winding cost changes. The difference is precisely that a relaxed cycle may return with a different cut value before eventually closing, whereas the source's forward/backward bit intersections enforce the SAME cut value at the first return. This is not a physical HN configuration or a counterexample to Shapes; it explains why the fixed cut mark must not be dropped in a purported minimum-vote compression.

## Replay on the explicit witnesses
```js
function check(b){if(!b)throw Error("check")}
function covers(R){let n=R.length,L=1<<n,h=new Float64Array(L),dp=new Float64Array(L*n);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<L;S++){for(let i=0;i<n;i++)if(S>>i&1){let u=S^(1<<i);for(let j=0;j<n;j++)if((u>>j&1)&&(R[j]>>i&1))dp[S*n+i]+=dp[u*n+j];h[S]+=dp[S*n+i]}}let c=Array.from({length:n+1},()=>new Float64Array(L));c[0][0]=1;for(let S=1;S<L;S++){let b=S&-S;for(let A=S;A;A=(A-1)&S)if(A&b){let B=S^A;for(let r=1;r<=n;r++)c[r][S]+=h[A]*c[r-1][B]}}let fac=1,ans=[0];for(let r=1;r<=n;r++){fac*=r;ans.push(c[r][L-1]*fac)}return ans;}
function reader(r){const K=r-1,Q=Array.from({length:2*K+1},(_,i)=>Array.from({length:2*K+1},(_,j)=>+(i<j)));for(let i=0;i<K;i++){Q[0][r+i]=0;Q[r+i][0]=1;for(let j=0;j<K;j++){Q[1+i][r+j]=+(i<=j);Q[r+j][1+i]=+(i>j);}}return Q;}
function substitute(Q,R){let v=R.map((_,j)=>[0,j]);for(let k=1;k<Q.length;k++)v.push([k,0]);return v.map(([a,i])=>v.reduce((w,[b,j],z)=>w+((a===b?(a===0?R[i]>>j&1:0):Q[a][b])<<z),0))}
function H(R){let n=R.length,L=1<<n,d=new Float64Array(L*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<L;S++)for(let i=0;i<n;i++)if(S>>i&1){let u=S^(1<<i);for(let j=0;j<n;j++)if((u>>j&1)&&(R[j]>>i&1))d[S*n+i]+=d[u*n+j]}return d.slice((L-1)*n).reduce((a,b)=>a+b,0)}
const pairs=[[2,[24,17,3,6,12],[16,9,3,5,14],12],[2,[34,8,3,5,15,30],[48,1,3,7,14,30],-24],[3,[128,129,27,51,99,71,15,124],[4,21,208,39,105,71,139,59],-1440]];
for(let [r,a,b,expected] of pairs){let A=covers(a),B=covers(b);check(A.slice(0,r).join(",")===B.slice(0,r).join(","));check(H(substitute(reader(r),a))-H(substitute(reader(r),b))===expected);console.log(A,B,expected)}
const e=[[4,6,7],[1,3,6],[6,3,4]],arcs=(l,i,j)=>!!(e[l][i]>>j&1),valid=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)if(arcs(0,a,b)&&arcs(1,b,c)&&arcs(2,c,a))valid.push([a,b,c]);
check(valid.length===7);
function edges(s){return s.map((v,i)=>[i%3,v,s[(i+1)%s.length]].join(":"))}
const count=new Map();for(let s of valid)for(let key of edges(s))count.set(key,(count.get(key)??0)+1);
check(valid.every(s=>edges(s).some(k=>count.get(k)===1)));
const all=new Set([...[0,1,2].flatMap(l=>[0,1,2].flatMap(i=>[0,1,2].filter(j=>arcs(l,i,j)).map(j=>[l,i,j].join(":"))))]);
const loops=[[0,2,2,2,1,1],[1,1,0,2,2,1],[1,2,2,2,0,0]];
const seen=new Set(loops.flatMap(edges));check(seen.size===all.size&&[...seen].every(k=>all.has(k)));console.log({valid,arcs:all.size,oneTurnVotes:7,multiTurnWinding:6});
```
