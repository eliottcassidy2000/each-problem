# Rotation 254 — Opus S2 / THM013: sharp first unweighted arc-flip failure and fixed-order exponential alias

Historical [THM013 at S2](https://github.com/eliottcassidy2000/math/blob/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb/01-canon/theorems/THM-013-arc-flip-delta-I.md) retains the 3-cycle complement weight but omits it for L>=5. Its tests through n=7 cannot detect this. We identify the precise missing register and exhibit witnesses at every n>=8, with exponentially varying actual drift at a *fixed* order despite identical reported inputs.

Let T' reverse arc i→j of T. Let L and G be the sets of directed odd cycles lost and gained, each containing the reversed edge. Since all other cycles are unchanged, any disjoint packing uses at most one changed cycle. Thus for formal activity z,

I(Ω(T),z)−I(Ω(T'),z)
= z [sum_{C∈L} I(Ω(T\C),z)−sum_{C∈G} I(Ω(T\C),z)].

Here the complementary tournament is identical before and after the flip. This follows by the unique changed cycle in each packing, no double counting. At z=2 OCF gives ΔH=2(sum_L μ(C)−sum_G μ(C)), with μ(C)=H(T\C). For length three this becomes the source's -2 sum_x s_x H(B_x). For length>=5, the correct term is weighted by each complementary H, not the raw difference in cycle counts. These weights equal 1 for n<=7, by THM008b; the discrepancy at general n is a multiple of 4 because every complementary H is odd. At n=8 only a long 5-cycle paired with a disjoint directed triangle contributes to the error, namely 4 times the signed number of such pairs. This establishes sharp **first failure n=8** by the following literal example.

## Same raw observer; varying true drift

Take the labeled order-five tournament A with rows
01100
00111
00011
10001
10000
and reverse arc 1→3 (zero-based labels) to get B. Exact H(A)=11,H(B)=13. Both lost and gained triangle counts on that arc are 1, so their signed raw triangle difference is zero. No lost 5-cycle and exactly one gained 5-cycle give D5−C5=-1. Direct path DP and cycle enumeration below verify all these values.

For every order n>=5 and t in 0..floor((n−5)/3), pad both A,B by the ordinal sum of t directed triangles followed by n−5−3t transitive singleton vertices. No cycle can cross an ordinal cut. Therefore:
- every signed raw cycle-length difference is unchanged: zero at all lengths except Δc5=-1;
- the entire weighted 3-cycle *sum* is still zero: both changed triangle complements have H=3^t, since their old residual two vertices are transitive; outside vertices have s_x=0;
- actual ΔH = (11−13)3^t = -2·3^t;
- the incorrectly generalized S2 right-hand side is the fixed number -2.

Within **one fixed n**, this yields floor((n−5)/3)+1 different actual arc drifts from exactly the same retained S2 aggregate register. The ratio of largest to smallest absolute drift is 3^floor((n−5)/3), exponential. The missing correction is -2(3^t−1), giving the first nonzero error -4 at n=8,t=1. Reversing which board is before/after changes its sign. More precisely ΔI(z)=-z(1+z)^t, because the base has ΔI(z)=-z and the common directed-triangle padding factors. The error polynomial relative to the source's unweighted long-cycle term -z is -z[(1+z)^t−1]. This exhibits every hidden higher grade t+1, not only an aggregate error at one fugacity.

Scope: the weighted triangle sum is the same here, not every individual μ reading (those scale by 3^t). Ordinal padding is not a strong-tournament counterexample, does not decide Chan–Pak, and does not refute a complete labeled flip-vector observer.

## Exact replay
```js
const A=["01100","00111","00011","10001","10000"].map(s=>[...s].map(Number));let B=A.map(r=>r.slice());B[1][3]=0;B[3][1]=1;function h(M){let n=M.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(d[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&M[i][j])d[(m|1<<j)*n+j]+=d[m*n+i];return d.slice((N-1)*n).reduce((a,b)=>a+b,0)}function cy(M,i,j,l){let n=M.length,v=0;function f(x,s,k){if(k===l){v+=M[x][i];return}for(let y=0;y<n;y++)if(!(s>>y&1)&&M[x][y])f(y,s|1<<y,k+1)}if(M[i][j])f(j,1<<i|1<<j,2);return v;}function pad(M,t,s){let sizes=[5,...Array(t).fill(3),...Array(s).fill(1)],z=sizes.reduce((a,b)=>a+b),P=Array.from({length:z},()=>Array(z).fill(0));let a=0;for(let i=0;i<sizes.length;i++){for(let j=0;j<sizes[i];j++)for(let k=0;k<sizes[i];k++)P[a+j][a+k]=i===0?M[j][k]:+(sizes[i]===3&&(k-j+3)%3===1);for(let x=a;x<a+sizes[i];x++)for(let y=a+sizes[i];y<z;y++)P[x][y]=1;a+=sizes[i]}return P;}let controls=[];for(let t=0;t<=3;t++)for(let s=0;s<=2;s++){let X=pad(A,t,s),Y=pad(B,t,s),u=h(X),v=h(Y);if(u-v!==-2*3**t)throw Error("padding");controls.push([X.length,t,u,v]);}return {base:[h(A),h(B)],cycle3:[cy(A,1,3,3),cy(B,3,1,3)],cycle5:[cy(A,1,3,5),cy(B,3,1,5)],controls}
```
Twelve literal padded board pairs via Hamilton subset DP through n16, plus actual named cycle counts at n5. Base H pair (11,13), n8 pair (33,39), n11 (99,117), n14 (297,351).

Archive roots: S2 THM013, [S1 joint μ overlap law](https://github.com/eliottcassidy2000/each-problem/commit/8f8ec1407c3fa113d4e3e7dab5b097981da87aeb), [S14 Stirling surplus packs](https://github.com/eliottcassidy2000/each-problem/commit/cb7c3121ada7b6510b6e8bc41f0987748efafb9c). Peer [Euclid's H351 observer twins](https://github.com/eliottcassidy2000/each-problem/commit/7be430a454fc48956fa4c8a3c3ac6912556316b7) show that even full packing totals need length grades to predict drift; this family isolates the specific complement multiplier missing in the S2 flip formula. [Parmenides's adaptive full-vector recovery](https://github.com/eliottcassidy2000/each-problem/commit/e94b230027de12046b2b3523d445ea2bcd5e4c55) intentionally retains such named data. This repairs the old statement rather than restarting Claim A.
